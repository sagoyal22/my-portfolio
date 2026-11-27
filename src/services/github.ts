const api = 'https://api.github.com'
const freshFor = 15 * 60_000
const keepFor = 24 * 60 * 60_000
const previewBytes = 48_000
const pageSize = 100

export interface GitHubRepository {
  id: number
  name: string
  fullName: string
  description: string | null
  language: string | null
  topics: readonly string[]
  url: string
  homepage: string | null
  createdAt: string
  updatedAt: string
  stars: number
  forks: number
  archived: boolean
  fork: boolean
}

interface Snapshot {
  fetchedAt: number
  repositories: readonly GitHubRepository[]
}

export interface ReadmePreview {
  markdown: string
  url: string
  truncated: boolean
}

const repositoryCache = new Map<string, Snapshot>()
const readmeCache = new Map<string, { fetchedAt: number; preview: ReadmePreview | null }>()
let rateLimitedUntil = 0

function record(value: unknown): Record<string, unknown> | undefined {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : undefined
}

function isTextOrNull(value: unknown): value is string | null {
  return value === null || typeof value === 'string'
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

function isDate(value: unknown): value is string {
  return typeof value === 'string' && Number.isFinite(Date.parse(value))
}

export function safeWebUrl(value: string, base?: string) {
  try {
    const url = new URL(value, base)
    if ((url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password) return url
  } catch {
    return undefined
  }
}

function repositoryFromApi(value: unknown, username: string): GitHubRepository | undefined {
  const item = record(value)
  if (!item || item.private !== false || !isCount(item.id) || !isCount(item.forks_count) || !isCount(item.stargazers_count) ||
      typeof item.name !== 'string' || typeof item.full_name !== 'string' ||
      item.full_name.toLowerCase() !== `${username}/${item.name}`.toLowerCase() ||
      !isTextOrNull(item.description) || !isTextOrNull(item.language) ||
      !isDate(item.created_at) || !isDate(item.updated_at) ||
      typeof item.archived !== 'boolean' || typeof item.fork !== 'boolean' ||
      typeof item.html_url !== 'string') return undefined

  const url = safeWebUrl(item.html_url)
  if (url?.origin !== 'https://github.com' || url.pathname.toLowerCase() !== `/${item.full_name}`.toLowerCase()) return undefined

  return {
    id: item.id, name: item.name, fullName: item.full_name,
    description: item.description, language: item.language,
    topics: Array.isArray(item.topics) ? item.topics.filter((topic): topic is string => typeof topic === 'string') : [],
    url: url.href, homepage: typeof item.homepage === 'string' ? safeWebUrl(item.homepage)?.href ?? null : null,
    createdAt: item.created_at, updatedAt: item.updated_at, stars: item.stargazers_count,
    forks: item.forks_count, archived: item.archived, fork: item.fork,
  }
}

function cacheKey(username: string) {
  return `portfolio.github.repositories.v1.${username.toLowerCase()}`
}

export function cachedRepositories(username: string): Snapshot | undefined {
  const key = cacheKey(username)
  const inMemory = repositoryCache.get(key)
  if (inMemory && Date.now() - inMemory.fetchedAt < keepFor) return inMemory

  try {
    const stored = record(JSON.parse(sessionStorage.getItem(key) ?? 'null'))
    if (!stored || typeof stored.fetchedAt !== 'number' || stored.fetchedAt > Date.now() ||
        Date.now() - stored.fetchedAt >= keepFor || !Array.isArray(stored.items)) return undefined

    const snapshot = {
      fetchedAt: stored.fetchedAt,
      repositories: stored.items.flatMap((item) => repositoryFromApi(item, username) ?? []),
    }
    repositoryCache.set(key, snapshot)
    return snapshot
  } catch {
    return undefined
  }
}

function rateLimitError() {
  const time = new Intl.DateTimeFormat([], { hour: 'numeric', minute: '2-digit' }).format(rateLimitedUntil)
  return new Error(`GitHub’s request limit was reached. Try again after ${time}.`)
}

async function request(path: string, signal: AbortSignal, allowMissing = false) {
  signal.throwIfAborted()
  if (Date.now() < rateLimitedUntil) throw rateLimitError()

  const response = await fetch(api + path, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(15_000)]),
    cache: 'no-cache',
    credentials: 'omit',
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (response.ok || (allowMissing && response.status === 404)) return response

  const retryAfter = response.headers.get('Retry-After')
  const remaining = response.headers.get('X-RateLimit-Remaining')
  const detail = response.status === 403 ? record(await response.json().catch(() => null))?.message : null
  if (response.status === 429 || (response.status === 403 &&
      (remaining === '0' || retryAfter || (typeof detail === 'string' && /rate limit/i.test(detail))))) {
    const retryTime = retryAfter ? (/^\d+$/.test(retryAfter) ? Date.now() + Number(retryAfter) * 1000 : Date.parse(retryAfter)) : 0
    const resetTime = remaining === '0' ? Number(response.headers.get('X-RateLimit-Reset')) * 1000 : 0
    rateLimitedUntil = Math.max(Date.now() + 1000, retryTime || resetTime || Date.now() + 60_000)
    throw rateLimitError()
  }

  throw new Error(`GitHub returned HTTP ${response.status}.`)
}

export async function fetchPublicRepositories(username: string, { signal, force = false }: {
  signal: AbortSignal
  force?: boolean
}): Promise<Snapshot> {
  signal.throwIfAborted()
  const cached = cachedRepositories(username)
  if (cached && !force && Date.now() - cached.fetchedAt < freshFor) return cached

  const unique = new Map<number, GitHubRepository>()
  const rawItems: unknown[] = []
  for (let page = 1; ; page++) {
    const response = await request(`/users/${encodeURIComponent(username)}/repos?type=owner&sort=full_name&per_page=${pageSize}&page=${page}`, signal)
    const payload: unknown = await response.json()
    if (!Array.isArray(payload)) throw new Error('GitHub returned an invalid repository collection.')

    const previousSize = unique.size
    for (const item of payload) {
      const repository = repositoryFromApi(item, username)
      if (!repository || unique.has(repository.id)) continue
      unique.set(repository.id, repository)
      rawItems.push(item)
    }

    if (payload.length < pageSize) break
    if (unique.size === previousSize) throw new Error('GitHub returned a repeated or invalid repository page.')
  }

  signal.throwIfAborted()
  const snapshot = { fetchedAt: Date.now(), repositories: Array.from(unique.values()) }
  repositoryCache.set(cacheKey(username), snapshot)
  try {
    sessionStorage.setItem(cacheKey(username), JSON.stringify({ fetchedAt: snapshot.fetchedAt, items: rawItems }))
  } catch {
    // The in-memory cache still serves this session.
  }
  return snapshot
}

export async function fetchReadme(repository: GitHubRepository, signal: AbortSignal): Promise<ReadmePreview | null> {
  signal.throwIfAborted()
  const key = `${repository.id}:${repository.updatedAt}`
  const cached = readmeCache.get(key)
  if (cached && Date.now() - cached.fetchedAt < freshFor) return cached.preview

  const path = repository.fullName.split('/').map(encodeURIComponent).join('/')
  const response = await request(`/repos/${path}/readme`, signal, true)
  let preview = null

  if (response.status !== 404) {
    const item = record(await response.json())
    if (typeof item?.content !== 'string' || item.encoding !== 'base64') {
      throw new Error('This README cannot be previewed. Open the repository to read it on GitHub.')
    }
    const encoded = item.content.replace(/\s/g, '')
    const maxEncoded = Math.ceil(previewBytes / 3) * 4
    const decoded = atob(encoded.slice(0, maxEncoded))
    const url = typeof item.html_url === 'string' ? safeWebUrl(item.html_url) : undefined
    preview = {
      markdown: new TextDecoder().decode(Uint8Array.from(decoded, (character) => character.charCodeAt(0))),
      url: url?.origin === 'https://github.com' ? url.href : repository.url + '/',
      truncated: encoded.length > maxEncoded,
    }
  }

  signal.throwIfAborted()
  if (readmeCache.size >= 30) {
    const oldest = readmeCache.keys().next().value
    if (oldest) readmeCache.delete(oldest)
  }
  readmeCache.set(key, { fetchedAt: Date.now(), preview })
  return preview
}
