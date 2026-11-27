import { useState } from 'react'
import { Search } from 'lucide-react'
import { noteCategories, notes } from '../data/notes'
import { searchable } from '../data/search'
import '../styles/notes.css'

export default function Notes() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<(typeof noteCategories)[number] | 'All notes'>('All notes')
  const [selectedId, setSelectedId] = useState<string>()
  const term = searchable(query.trim())
  const matches = notes.filter((note) => {
    if (category !== 'All notes' && note.category !== category) return false
    const content = note.sections.flatMap(({ heading, text, items }) => [heading, text ?? '', ...(items ?? [])])
    return [note.title, note.category, ...content].some((value) => searchable(value).includes(term))
  })
  const selected = matches.find(({ id }) => id === selectedId) ?? matches[0]

  return (
    <div className="notes-app">
      <aside className="notes-sidebar" aria-label="Note list">
        <label className="notes-search">
          <Search size={15} aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search notes" placeholder="Search notes" />
        </label>
        <label className="notes-category">Category
          <select value={category} onChange={(event) => setCategory(noteCategories.find((item) => item === event.target.value) ?? 'All notes')}>
            <option>All notes</option>
            {noteCategories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <ul>
          {matches.map((note) => (
            <li key={note.id}>
              <button type="button" aria-pressed={selected?.id === note.id} onClick={() => setSelectedId(note.id)}>{note.title}</button>
            </li>
          ))}
        </ul>
        {matches.length === 0 && <p role="status">No matching notes.</p>}
      </aside>

      {selected ? (
        <article className="notes-paper">
          <p className="notes-label">{selected.category}</p>
          <h2>{selected.title}</h2>
          {selected.placeholder && <p className="notes-placeholder">Placeholder · Personal notes will be added here.</p>}
          {selected.sections.map(({ heading, text, items }) => (
            <section key={heading}>
              <h3>{heading}</h3>
              {text && <p>{text}</p>}
              {items && <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
        </article>
      ) : <p className="notes-paper">Try another search or category.</p>}
    </div>
  )
}
