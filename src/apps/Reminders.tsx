import { useEffect, useState } from 'react'
import { goalCategories, goals } from '../data/goals'
import '../styles/dock-apps.css'

const storageKey = 'portfolio.reminder-progress.v1'

function readOverrides(): Record<string, boolean> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      return Object.fromEntries(goals.flatMap(({ id }) => {
        const value: unknown = Object.hasOwn(saved, id) ? (saved as Record<string, unknown>)[id] : undefined
        return typeof value === 'boolean' ? [[id, value]] : []
      }))
    }
  } catch {
    // Use the original goals when storage is unavailable.
  }
  return {}
}

export default function Reminders() {
  const [overrides, setOverrides] = useState(readOverrides)
  const [category, setCategory] = useState('All goals')
  const [filter, setFilter] = useState('All statuses')
  const resolved = goals.map((goal) => ({ ...goal, checked: overrides[goal.id] ?? goal.done }))
  const scoped = resolved.filter((goal) => category === 'All goals' || goal.category === category)
  const visible = scoped.filter(({ checked }) => filter === 'All statuses' || checked === (filter === 'Completed'))
  const completed = scoped.filter(({ checked }) => checked).length

  useEffect(() => {
    try {
      if (Object.keys(overrides).length) localStorage.setItem(storageKey, JSON.stringify(overrides))
      else localStorage.removeItem(storageKey)
    } catch {
      // Keep visitor progress usable for this session.
    }
  }, [overrides])

  function toggle(id: string, checked: boolean, original: boolean) {
    setOverrides((current) => {
      const next = { ...current }
      if (checked === original) delete next[id]
      else next[id] = checked
      return next
    })
  }

  return (
    <div className="dock-app reminders-app">
      <header className="dock-app-hero">
        <h2>Goals</h2>
        <p>Checkmarks are saved in this browser.</p>
      </header>
      <div className="dock-app-body">
        <div className="dock-app-actions">
          <label>Category <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All goals</option>{goalCategories.map((item) => <option key={item}>{item}</option>)}
          </select></label>
          <label>Status <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option>All statuses</option><option>Incomplete</option><option>Completed</option>
          </select></label>
          <button type="button" onClick={() => setOverrides({})}>Reset to original goals</button>
        </div>
        <label className="reminders-progress">{completed} of {scoped.length} complete
          <progress value={completed} max={scoped.length || 1} />
        </label>
        {visible.length ? <ul className="reminders-list">
          {visible.map(({ id, text, category, checked, done }) => (
            <li key={id}>
              <label>
                <input type="checkbox" checked={checked} onChange={(event) => toggle(id, event.target.checked, done)} />
                <span>{text}<small>{category}</small></span>
              </label>
            </li>
          ))}
        </ul> : <p role="status">No goals match these filters.</p>}
      </div>
    </div>
  )
}
