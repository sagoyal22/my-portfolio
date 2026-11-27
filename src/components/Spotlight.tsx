import { useEffect, useState } from 'react'
import type { KeyboardEvent, RefObject } from 'react'
import { Search } from 'lucide-react'
import { appRegistry, type Application, type AppId } from '../data/apps'
import { projects, type Project } from '../data/projects'
import { searchable } from '../data/search'
import { repositoryWindowId } from '../data/githubRepositories'
import type { GitHubRepository } from '../services/github'
import AppIcon from './AppIcon'
import FolderIcon from './FolderIcon'
import '../styles/spotlight.css'

interface SpotlightProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  onOpenApp: (id: AppId) => void
  onOpenProject: (project: Project) => void
  repositories: readonly GitHubRepository[]
  onOpenRepository: (repository: GitHubRepository) => void
}

type Result =
  | { id: string; title: string; description: string; aliases: readonly string[]; app: Application }
  | { id: string; title: string; description: string; aliases: readonly string[]; project: Project }
  | { id: string; title: string; description: string; aliases: readonly string[]; repository: GitHubRepository }

const groups: readonly { label: string; items: readonly Result[] }[] = [
  {
    label: 'Applications',
    items: appRegistry.filter((app) => app.availability === 'available').map((app) => ({
      id: `app-${app.id}`, title: app.name, description: app.description,
      aliases: 'windowTitle' in app ? [app.windowTitle] : [], app,
    })),
  },
  {
    label: 'Projects',
    items: projects.map((project) => ({
      id: `project-${project.id}`, title: project.name, description: project.description,
      aliases: [...project.categories, ...(project.technologies ?? []), ...(project.caseStudy?.subtitle ? [project.caseStudy.subtitle] : [])], project,
    })),
  },
]

function matchingText(text: string, term: string) {
  if (!term) return text

  const start = searchable(text).indexOf(term)
  if (start === -1) return text

  const end = start + term.length
  return <>{text.slice(0, start)}<mark>{text.slice(start, end)}</mark>{text.slice(end)}</>
}

export default function Spotlight({ dialogRef, onOpenApp, onOpenProject, repositories, onOpenRepository }: SpotlightProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const term = searchable(query.trim())
  const repositoryResults = repositories.map((repository) => ({
    id: `spotlight-${repositoryWindowId(repository.id)}`, title: repository.name,
    description: repository.description ?? '',
    aliases: [repository.fullName, ...(repository.language ? [repository.language] : []), ...repository.topics],
    repository,
  }))
  const matches = [...groups, { label: 'GitHub Repositories', items: repositoryResults }].map(({ label, items }) => ({
    label,
    items: items.filter(({ title, description, aliases }) =>
      [title, description, ...aliases].some((text) => searchable(text).includes(term)),
    ),
  }))
  const results = matches.flatMap(({ items }) => items)
  const active = results[activeIndex % results.length]

  useEffect(() => {
    if (!dialogRef.current?.open || !active) return
    document.getElementById(active.id)?.scrollIntoView({ block: 'nearest' })
  }, [dialogRef, active])

  function openResult(result: Result) {
    dialogRef.current?.close()
    if ('app' in result) onOpenApp(result.app.id)
    else if ('project' in result) onOpenProject(result.project)
    else onOpenRepository(result.repository)
  }

  function onSearchKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || results.length === 0) return

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const offset = event.key === 'ArrowDown' ? 1 : -1
      setActiveIndex((index) => (index + offset + results.length) % results.length)
    } else if (event.key === 'Enter' && active) {
      event.preventDefault()
      openResult(active)
    }
  }

  return (
    <dialog
      className="spotlight-overlay"
      aria-label="Spotlight Search"
      ref={dialogRef}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      onClose={() => {
        setQuery('')
        setActiveIndex(0)
      }}
    >
      <div className="spotlight-panel">
        <label className="spotlight-search">
          <Search size={22} aria-hidden="true" />
          <input
            type="text"
            role="combobox"
            aria-label="Spotlight Search"
            aria-autocomplete="list"
            aria-expanded={results.length > 0}
            aria-controls={results.length > 0 ? 'spotlight-results' : undefined}
            aria-activedescendant={active?.id}
            placeholder="Spotlight Search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={onSearchKey}
          />
        </label>
        {results.length === 0 ? <p className="spotlight-empty" role="status">No matching applications, projects or repositories.</p> : (
          <div id="spotlight-results" className="spotlight-results" role="listbox" aria-label="Search results">
            {matches.map(({ label, items }) => items.length > 0 && (
              <div key={label} role="group" aria-label={label}>
                <div className="spotlight-category" aria-hidden="true">{label}</div>
                {items.map((result) => {
                  const matchingAlias = result.aliases.find((text) => searchable(text).includes(term))
                  const description = term && matchingAlias &&
                    !searchable(result.title).includes(term) && !searchable(result.description).includes(term)
                    ? matchingAlias
                    : result.description

                  return (
                    <div
                      id={result.id}
                      key={result.id}
                      className="spotlight-result"
                      role="option"
                      aria-selected={active === result}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => openResult(result)}
                    >
                      <span className="spotlight-icon">
                        {'app' in result ? <AppIcon app={result.app} /> : <FolderIcon />}
                      </span>
                      <span className="spotlight-result-text">
                        <strong>{matchingText(result.title, term)}</strong>
                        <span>{matchingText(description, term)}</span>
                      </span>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </dialog>
  )
}
