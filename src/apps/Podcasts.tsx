import { useState } from 'react'
import MediaArtwork from '../components/MediaArtwork'
import { podcasts } from '../data/podcasts'
import { webAddress } from '../data/bookmarks'
import { searchable } from '../data/search'
import '../styles/dock-apps.css'

const categories = Array.from(new Set(podcasts.map((item) => item.category))).sort()

export default function Podcasts() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All categories')
  const term = searchable(query.trim())
  const matches = podcasts.flatMap((item) => {
    const url = webAddress(item.url)
    const inCategory = category === 'All categories' || category === item.category
    const matchesQuery = [item.title, item.description, item.category].some((text) => searchable(text).includes(term))
    return url && inCategory && matchesQuery ? [{ ...item, url: url.href }] : []
  })

  return (
    <div className="dock-app podcasts-app">
      <header className="dock-app-hero">
        <h2>Podcasts</h2>
        <div className="dock-app-actions">
          <input type="search" aria-label="Search podcasts" placeholder="Search podcasts" value={query} onChange={(event) => setQuery(event.target.value)} />
          <label>Category <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}
          </select></label>
        </div>
      </header>
      <div className="dock-app-body">
        {matches.length ? <ul className="media-grid">
          {matches.map((item) => (
            <li key={item.id} className="media-card">
              <MediaArtwork file={item.artwork} />
              <h3>{item.title}</h3>
              <p>{item.category}</p>
              <p>{item.description}</p>
              <a href={item.url} target="_blank" rel="noopener noreferrer">Listen on the web</a>
            </li>
          ))}
        </ul> : <p className="dock-app-empty" role="status">
          {podcasts.length ? 'No podcasts match your search.' : 'No podcasts or learning resources have been added yet.'}
        </p>}
      </div>
    </div>
  )
}
