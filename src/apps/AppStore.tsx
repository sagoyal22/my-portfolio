import { useState } from 'react'
import { Package } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import { webAddress } from '../data/bookmarks'
import '../styles/dock-apps.css'

const productIds = ['viralist', 'agent-communication', 'duedilly', 'portfolio']
const featuredIds = ['viralist', 'agent-communication']
const products = productIds.flatMap((id) => projects.find((project) => project.id === id) ?? [])
const categories = Array.from(new Set(products.flatMap(({ categories }) => categories))).sort()

export default function AppStore({ onOpenProject }: { onOpenProject: (project: Project) => void }) {
  const [category, setCategory] = useState('All categories')
  const filtered = products.filter((project) => category === 'All categories' || project.categories.some((item) => item === category))

  return (
    <div className="dock-app app-store">
      <header className="dock-app-hero">
        <h2>Discover</h2>
        <label>Category <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option>All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}
        </select></label>
      </header>
      <div className="dock-app-body">
        <ul className="media-grid">
          {filtered.map((project) => {
            const website = project.liveUrl && webAddress(project.liveUrl)
            const featured = featuredIds.includes(project.id)
            return (
              <li className="media-card" data-featured={featured} key={project.id}>
                <Package size={26} aria-hidden="true" />
                {featured && <p className="product-featured">Featured</p>}
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <p>{[project.status, project.categories.join(', ')].filter(Boolean).join(' · ')}</p>
                <div className="dock-app-actions">
                  <button type="button" onClick={() => onOpenProject(project)}>View details</button>
                  {website && <a href={website.href} target="_blank" rel="noopener noreferrer">Website</a>}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
