import { profile } from './profile'
import { projects } from './projects'

export const bookmarkCategories = [
  'My professional profiles',
  "Things I've built",
  'Project repositories',
  'Other interests',
] as const

export type BookmarkCategory = (typeof bookmarkCategories)[number]

export interface Bookmark {
  label: string
  url: string
  category: BookmarkCategory
  favorite?: boolean
}

export function webAddress(value: string): URL | undefined {
  try {
    const url = new URL(value)
    if (['http:', 'https:'].includes(url.protocol) && url.hostname && !url.username && !url.password) return url
  } catch {
    return undefined
  }
}

const otherInterests: readonly Bookmark[] = []

export const bookmarks: readonly Bookmark[] = [
  ...profile.links.map(({ label, url }): Bookmark => ({ label, url, category: 'My professional profiles', favorite: true })),
  ...projects.flatMap((project): Bookmark[] => {
    const links: Bookmark[] = []
    if (project.liveUrl) links.push({ label: project.name, url: project.liveUrl, category: "Things I've built", favorite: project.featured })
    if (project.githubUrl) links.push({ label: project.name, url: project.githubUrl, category: 'Project repositories' })
    return links
  }),
  ...otherInterests,
].filter((bookmark) => webAddress(bookmark.url))
