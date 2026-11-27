import { useState } from 'react'
import { ChevronLeft, ChevronRight, Grid2X2, List, RefreshCw, Search } from 'lucide-react'
import FolderIcon from '../components/FolderIcon'
import { searchable } from '../data/search'
import type { useGitHubRepositories } from '../services/useGitHubRepositories'
import type { GitHubRepository } from '../services/github'
import '../styles/finder.css'

const categories = ['All Repositories', 'Recently Updated', 'Original Repositories', 'Forked Repositories', 'Archived Repositories'] as const
type Category = { name: (typeof categories)[number] } | { name: 'Language'; language: string }
type Sort = 'name' | 'updated' | 'created' | 'stars'

interface FinderProps extends ReturnType<typeof useGitHubRepositories> {
  onOpenRepository: (repository: GitHubRepository) => void
}

const compare = {
  name: (a: GitHubRepository, b: GitHubRepository) => a.name.localeCompare(b.name),
  updated: (a: GitHubRepository, b: GitHubRepository) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
  created: (a: GitHubRepository, b: GitHubRepository) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
  stars: (a: GitHubRepository, b: GitHubRepository) => b.stars - a.stars,
} satisfies Record<Sort, (a: GitHubRepository, b: GitHubRepository) => number>

function categoryItems(repositories: readonly GitHubRepository[], category: Category) {
  switch (category.name) {
    case 'All Repositories': return repositories
    case 'Recently Updated': return [...repositories].sort(compare.updated).slice(0, 10)
    case 'Original Repositories': return repositories.filter(({ fork }) => !fork)
    case 'Forked Repositories': return repositories.filter(({ fork }) => fork)
    case 'Archived Repositories': return repositories.filter(({ archived }) => archived)
    case 'Language': return repositories.filter(({ language }) => language === category.language)
  }
}

export default function Finder({ repositories, loading, error, refresh, fetchedAt, onOpenRepository }: FinderProps) {
  const [{ history, index }, setNavigation] = useState<{ history: Category[]; index: number }>({
    history: [{ name: 'All Repositories' }],
    index: 0,
  })
  const [search, setSearch] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [sort, setSort] = useState<Sort>()
  const [selectedId, setSelectedId] = useState<number>()
  const category = history[index]
  const title = category.name === 'Language' ? category.language : category.name
  const languageFilter = category.name === 'Language' ? category.language : ''
  const languages = Array.from(new Set(repositories.flatMap(({ language }) => language ? [language] : []))).sort()
  if (languageFilter && !languages.includes(languageFilter)) languages.push(languageFilter)

  const term = searchable(search.trim())
  const sortBy = sort ?? (category.name === 'Recently Updated' ? 'updated' : 'name')
  const visible = categoryItems(repositories, category).filter((repo) =>
    [repo.name, repo.description ?? '', repo.language ?? '', ...repo.topics].some((value) => searchable(value).includes(term)),
  ).sort((a, b) => compare[sortBy](a, b) || compare.name(a, b))

  function navigate(next: Category) {
    if (next.name === category.name && (next.name !== 'Language' || next.language === languageFilter)) return
    setNavigation(({ history, index }) => ({ history: [...history.slice(0, index + 1), next], index: index + 1 }))
    setSelectedId(undefined)
  }

  function move(offset: number) {
    setNavigation(({ history, index }) => ({ history, index: Math.max(0, Math.min(history.length - 1, index + offset)) }))
    setSelectedId(undefined)
  }

  const emptyMessage = loading || (!fetchedAt && !error)
    ? 'Loading GitHub repositories…'
    : error && !fetchedAt ? 'Repositories are unavailable.'
      : search ? 'No repositories match your search.'
        : 'No repositories in this view.'

  return (
    <div className="finder">
      <div className="finder-toolbar">
        <div className="finder-controls" role="group" aria-label="Category history">
          <button type="button" aria-label="Back" disabled={index === 0} onClick={() => move(-1)}><ChevronLeft size={16} aria-hidden="true" /></button>
          <button type="button" aria-label="Forward" disabled={index === history.length - 1} onClick={() => move(1)}><ChevronRight size={16} aria-hidden="true" /></button>
        </div>
        <h2>{title}</h2>
        <div className="finder-controls finder-view" role="group" aria-label="Repository view">
          <button type="button" aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><Grid2X2 size={15} aria-hidden="true" /></button>
          <button type="button" aria-label="List view" aria-pressed={view === 'list'} onClick={() => setView('list')}><List size={17} aria-hidden="true" /></button>
          <button type="button" aria-label="Refresh repositories" title="Refresh repositories" disabled={loading} onClick={() => refresh()}><RefreshCw size={15} aria-hidden="true" /></button>
        </div>
        <select className="finder-select" aria-label="Sort repositories" value={sortBy} onChange={(event) => setSort(event.target.value as Sort)}>
          <option value="name">Name</option><option value="updated">Last updated</option><option value="created">Date created</option><option value="stars">Stars</option>
        </select>
        <label className="finder-search">
          <Search size={15} aria-hidden="true" />
          <input type="search" aria-label="Search repositories" placeholder="Search" value={search} onChange={(event) => { setSearch(event.target.value); setSelectedId(undefined) }} />
        </label>
      </div>

      <div className="finder-body">
        <nav className="finder-sidebar" aria-label="Repository categories">
          {categories.map((name) => (
            <button key={name} type="button" aria-current={category.name === name ? 'true' : undefined} onClick={() => navigate({ name })}>{name}</button>
          ))}
          <select className="finder-select" aria-label="Programming Languages" value={languageFilter} onChange={(event) => {
            const language = event.target.value
            navigate(language ? { name: 'Language', language } : { name: 'All Repositories' })
          }}>
            <option value="">Programming Languages</option>
            {languages.map((language) => <option key={language}>{language}</option>)}
          </select>
        </nav>
        <div className="finder-main" aria-busy={loading}>
          {error && <div className="finder-error" role="status">{error} {fetchedAt && 'Showing the last loaded repositories.'}</div>}
          {visible.length ? (
            <ul className={`finder-projects finder-projects--${view}`} aria-label="Repositories">
              {visible.map((repo) => (
                <li key={repo.id}>
                  <button
                    type="button" className="finder-project" aria-pressed={selectedId === repo.id}
                    onClick={(event) => {
                      setSelectedId(repo.id)
                      if (event.detail === 0) onOpenRepository(repo)
                    }}
                    onDoubleClick={() => onOpenRepository(repo)}
                  >
                    <FolderIcon />
                    <span className="finder-repo-label">
                      <span>{repo.name}</span>
                      <small>{[repo.language, repo.fork && 'Fork', repo.archived && 'Archived'].filter(Boolean).join(' · ')}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : <div className="finder-empty" role="status"><p>{emptyMessage}</p></div>}
        </div>
      </div>

      <footer className="finder-footer" role="status">
        {loading ? 'Syncing with GitHub…' : `${visible.length} ${visible.length === 1 ? 'repository' : 'repositories'}${visible.length === repositories.length ? '' : ` of ${repositories.length}`}`}
      </footer>
    </div>
  )
}
