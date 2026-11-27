import { useState, useEffect, useRef } from 'react'
import { Command, BatteryFull, Wifi, Search } from 'lucide-react'
import { profile } from '../data/profile'
import '../styles/menubar.css'

interface MenuBarProps {
  onOpenAbout: () => void
  onOpenContact: () => void
  onOpenResume: () => void
  onOpenSpotlight: () => void
  onResetLayout: () => void
}

function MenuBar({ onOpenAbout, onOpenContact, onOpenResume, onOpenSpotlight, onResetLayout }: MenuBarProps) {
  const [time, setTime] = useState(new Date())
  const layoutMenu = useRef<HTMLDetailsElement>(null)
  const layoutTrigger = useRef<HTMLElement>(null)

  function closeLayoutMenu() {
    if (layoutMenu.current) layoutMenu.current.open = false
    layoutTrigger.current?.focus()
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formattedDate = time.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

  const formattedTime = time.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <header className="menu-bar">
      <div className="menu-left">
        <Command size={16} />
        <button type="button" className="menu-title" onClick={onOpenAbout}>
          {profile.name.split(' ')[0]}'s Portfolio
        </button>
        <button type="button" onClick={onOpenContact}>Contact</button>
        <button type="button" onClick={onOpenResume}>Resume</button>
        <details
          className="menu-layout"
          ref={layoutMenu}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') closeLayoutMenu()
          }}
        >
          <summary ref={layoutTrigger}>Layout</summary>
          <button type="button" onClick={() => {
            onResetLayout()
            closeLayoutMenu()
          }}>
            Reset Desktop Layout
          </button>
        </details>
      </div>

      <div className="menu-right">
        <BatteryFull size={19} />
        <Wifi size={16} />
        <button
          type="button"
          className="menu-spotlight"
          aria-label="Open Spotlight Search"
          aria-haspopup="dialog"
          aria-keyshortcuts="Control+K Meta+K"
          onClick={onOpenSpotlight}
        >
          <Search size={15} aria-hidden="true" />
        </button>

        <span className="menu-clock">
          {formattedDate} {formattedTime}
        </span>
      </div>
    </header>
  )
}

export default MenuBar
