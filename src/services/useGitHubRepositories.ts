import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { githubUsername, isRepositoryExcluded } from '../data/githubRepositories'
import { cachedRepositories, fetchPublicRepositories } from './github'

export function useGitHubRepositories(active: boolean) {
  const [snapshot, setSnapshot] = useState(() => cachedRepositories(githubUsername))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const request = useRef<AbortController | null>(null)

  const refresh = useCallback((force = true) => {
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    setError('')
    setLoading(true)
    void fetchPublicRepositories(githubUsername, { signal: controller.signal, force })
      .then((result) => { if (!controller.signal.aborted) setSnapshot(result) })
      .catch((failure: unknown) => {
        if (!controller.signal.aborted) {
          setError(failure instanceof Error ? failure.message : 'GitHub could not be reached.')
        }
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
  }, [])

  useEffect(() => {
    if (!active) return
    let cancelled = false
    queueMicrotask(() => { if (!cancelled) refresh(false) })
    return () => {
      cancelled = true
      request.current?.abort()
    }
  }, [active, refresh])

  const repositories = useMemo(() => snapshot?.repositories.filter((item) => !isRepositoryExcluded(item.fullName)) ?? [], [snapshot])
  return { repositories, loading, error, refresh, fetchedAt: snapshot?.fetchedAt }
}
