import { useState } from 'react'
import type { RefObject } from 'react'
import { Search, X } from 'lucide-react'
import AppIcon from '../components/AppIcon'
import { appRegistry, type Application, type AppId } from '../data/apps'
import { searchable } from '../data/search'
import '../styles/launchpad.css'

interface LaunchpadProps {
  dialogRef: RefObject<HTMLDialogElement | null>
  onOpenApp: (id: AppId) => void
}

export default function Launchpad({ dialogRef, onOpenApp }: LaunchpadProps) {
  const [query, setQuery] = useState('')
  const term = searchable(query.trim())
  const matches = appRegistry.filter((app) =>
    app.id !== 'launchpad' && [app.name, app.description].some((text) => searchable(text).includes(term)),
  )
  const available = matches.filter((app) => app.availability === 'available')
  const planned = matches.filter((app) => app.availability === 'coming-soon')

  function openApp(id: AppId) {
    dialogRef.current?.close()
    onOpenApp(id)
  }

  function renderApps(apps: readonly Application[]) {
    return (
      <ul className="launchpad-grid">
        {apps.map((app) => {
          const iconAndLabel = <><AppIcon app={app} /><span>{app.name}</span></>

          return (
            <li key={app.id}>
              {app.availability === 'available' ? (
                <button type="button" className="launchpad-app" onClick={() => openApp(app.id)}>
                  {iconAndLabel}
                </button>
              ) : (
                <div className="launchpad-app launchpad-unavailable">{iconAndLabel}</div>
              )}
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <dialog
      className="launchpad"
      aria-label="Launchpad"
      ref={dialogRef}
      onClose={() => setQuery('')}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || event.nativeEvent.isComposing) return
        event.preventDefault()
        event.currentTarget.close()
      }}
    >
      <div className="launchpad-toolbar">
        <label className="launchpad-search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search applications"
            placeholder="Search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if (event.key === 'Enter' && term && available[0]) {
                event.preventDefault()
                openApp(available[0].id)
              }
              if (event.key === 'ArrowDown' && available.length) {
                event.preventDefault()
                dialogRef.current?.querySelector<HTMLButtonElement>('.launchpad-app')?.focus()
              }
            }}
          />
        </label>
        <button type="button" className="launchpad-close" aria-label="Close Launchpad" onClick={() => dialogRef.current?.close()}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="launchpad-content">
        {available.length > 0 && (
          <section aria-labelledby="launchpad-available">
            <h2 id="launchpad-available">Applications</h2>
            {renderApps(available)}
          </section>
        )}
        {planned.length > 0 && (
          <section aria-labelledby="launchpad-planned">
            <h2 id="launchpad-planned">Coming soon</h2>
            {renderApps(planned)}
          </section>
        )}
        {matches.length === 0 && <p className="launchpad-empty" role="status">No applications found.</p>}
      </div>
    </dialog>
  )
}
