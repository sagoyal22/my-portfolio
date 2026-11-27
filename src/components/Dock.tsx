import '../styles/dock.css'
import { useState } from 'react'

const apps = [
  { name: 'Finder', icon: 'finder.png' },
  { name: 'Launchpad', icon: 'launchpad.png' },
  { name: 'Safari', icon: 'safari.png' },
  { name: 'Messages', icon: 'messages.png' },
  { name: 'Mail', icon: 'mail.png' },
  { name: 'Maps', icon: 'maps.png' },
  { name: 'Photos', icon: 'photos.png' },
  { name: 'FaceTime', icon: 'facetime.png' },
  { name: 'Calendar', icon: 'calendar.png' },
  { name: 'Contacts', icon: 'contacts.png' },
  { name: 'Reminders', icon: 'reminders.png' },
  { name: 'Notes', icon: 'notes.png' },
  { name: 'Apple TV', icon: 'tv.png' },
  { name: 'Music', icon: 'music.png' },
  { name: 'Podcasts', icon: 'podcasts.png' },
  { name: 'App Store', icon: 'appstore.png' },
  { name: 'Settings', icon: 'settings.png' },
  { name: 'Spotify', icon: 'spotify.png', separator: true },
  { name: 'Trash', icon: 'trash.png', separator: true },
]

function Dock({ onOpenFinder }: { onOpenFinder: () => void }) {
  const [hoveredIndex, setHoveredIndex] = useState(-1)

  function getScale(index: number) {
    if (hoveredIndex === -1) return 1

    const distance = Math.abs(index - hoveredIndex)

    if (distance === 0) return 1.65
    if (distance === 1) return 1.35
    if (distance === 2) return 1.15

    return 1
  }

  return (
    <nav
      className="dock"
      aria-label="Application dock"
      onMouseLeave={() => setHoveredIndex(-1)}
    >
      {apps.map((app, index) => (
        <div className="dock-entry" key={app.name}>
          {app.separator && (
            <div className="dock-separator" />
          )}

          <button
            className="dock-item"
            aria-label={app.name}
            type="button"
            onClick={app.name === 'Finder' ? onOpenFinder : undefined}
            onMouseEnter={() => setHoveredIndex(index)}
            style={{
              transform: `scale(${getScale(index)})`,
              zIndex: hoveredIndex === index ? 10 : 1,
            }}
          >
            <span className="dock-tooltip">
              {app.name}
            </span>

            <img
              src={`/icons/${app.icon}`}
              alt={app.name}
              draggable={false}
            />
          </button>
        </div>
      ))}
    </nav>
  )
}

export default Dock
