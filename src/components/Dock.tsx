import { useState } from 'react'
import { appRegistry, appIconUrl, type AppId } from '../data/apps'
import '../styles/dock.css'

const dockApps = appRegistry.flatMap((app) =>
  app.dock && app.iconPath ? [{ ...app, src: appIconUrl(app.iconPath) }] : [],
)

function Dock({ onOpenApp, magnification }: { onOpenApp: (id: AppId) => void; magnification: boolean }) {
  const [hoveredIndex, setHoveredIndex] = useState(-1)

  function getScale(index: number) {
    if (!magnification || hoveredIndex === -1) return 1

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
      {dockApps.map((app, index) => {
        const available = app.availability === 'available'

        return (
          <div className="dock-entry" key={app.id}>
            {app.dock === 'separator' && <div className="dock-separator" />}

            <button
              className="dock-item"
              aria-label={available ? app.name : `${app.name}, coming soon`}
              aria-disabled={!available || undefined}
              aria-haspopup={app.id === 'launchpad' ? 'dialog' : undefined}
              tabIndex={available ? undefined : -1}
              type="button"
              onClick={available ? () => onOpenApp(app.id) : undefined}
              onMouseEnter={() => setHoveredIndex(index)}
              style={{
                transform: `scale(${getScale(index)})`,
                zIndex: hoveredIndex === index ? 10 : 1,
              }}
            >
              <span className="dock-tooltip">{app.name}</span>
              <img src={app.src} alt="" draggable={false} />
            </button>
          </div>
        )
      })}
    </nav>
  )
}

export default Dock
