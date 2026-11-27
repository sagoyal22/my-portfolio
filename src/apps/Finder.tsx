import { useState } from 'react'
import { ChevronLeft, ChevronRight, Grid2X2, List, Search } from 'lucide-react'
import FolderIcon from '../components/FolderIcon'
import { projectCategories, projects, type Project } from '../data/projects'
import '../styles/finder.css'

const categories = ['All Projects', 'Featured', ...projectCategories] as const
type Category = (typeof categories)[number]
type View = 'grid' | 'list'

export default function Finder({ onOpenProject }: { onOpenProject: (project: Project) => void }) {
  const [navigation, setNavigation] = useState<{ history: Category[]; index: number }>({
    history: ['All Projects'],
    index: 0,
  })
  const [search, setSearch] = useState('')
  const [view, setView] = useState<View>('grid')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const category = navigation.history[navigation.index]
  const query = search.trim().toLowerCase()
  const visibleProjects = projects.filter((project) => {
    if (category === 'Featured' && !project.featured) return false
    if (category !== 'Featured' && category !== 'All Projects' && !project.categories.includes(category)) {
      return false
    }

    return [
      project.name, project.description, project.overview,
      ...project.categories, ...project.technologies,
    ].some((value) => value.toLowerCase().includes(query))
  })

  function navigate(nextCategory: Category) {
    if (nextCategory === category) return

    setNavigation(({ history, index }) => ({
      history: [...history.slice(0, index + 1), nextCategory],
      index: index + 1,
    }))
    setSelectedId(null)
  }

  function moveInHistory(offset: number) {
    setNavigation(({ history, index }) => ({
      history,
      index: Math.max(0, Math.min(history.length - 1, index + offset)),
    }))
    setSelectedId(null)
  }

  return (
    <div className="finder">
      <div className="finder-toolbar">
        <div className="finder-controls" role="group" aria-label="Category history">
          <button type="button" aria-label="Back" disabled={navigation.index === 0} onClick={() => moveInHistory(-1)}>
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Forward" disabled={navigation.index === navigation.history.length - 1} onClick={() => moveInHistory(1)}>
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
        <h2>{category}</h2>
        <div className="finder-controls finder-view" role="group" aria-label="Project view">
          <button type="button" aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>
            <Grid2X2 size={15} aria-hidden="true" />
          </button>
          <button type="button" aria-label="List view" aria-pressed={view === 'list'} onClick={() => setView('list')}>
            <List size={17} aria-hidden="true" />
          </button>
        </div>
        <label className="finder-search">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setSelectedId(null)
            }}
          />
        </label>
      </div>

      <div className="finder-body">
        <nav className="finder-sidebar" aria-label="Project categories">
          {categories.map((item) => (
            <button key={item} type="button" aria-current={category === item ? 'true' : undefined} onClick={() => navigate(item)}>
              {item}
            </button>
          ))}
        </nav>
        <div className="finder-main">
          {visibleProjects.length ? (
            <ul className={`finder-projects finder-projects--${view}`} aria-label="Projects">
              {visibleProjects.map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    className="finder-project"
                    aria-pressed={selectedId === project.id}
                    onClick={(event) => {
                      setSelectedId(project.id)
                      if (event.detail === 0) onOpenProject(project)
                    }}
                    onDoubleClick={() => onOpenProject(project)}
                  >
                    <FolderIcon />
                    <span>{project.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="finder-empty">
              <p>No projects found</p>
              <span>{query ? 'Try a different search or choose another category.' : 'Choose another category to browse projects.'}</span>
            </div>
          )}
        </div>
      </div>

      <footer className="finder-footer" role="status">
        {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
      </footer>
    </div>
  )
}