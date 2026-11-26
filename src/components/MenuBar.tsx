import { useState, useEffect } from 'react'
import { Command, BatteryFull, Wifi, Search } from 'lucide-react'
import '../styles/menubar.css'

function MenuBar() {
  const [time, setTime] = useState(new Date())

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
        <span className="menu-title">
          Saniya's Portfolio
        </span>
        <button>Contact</button>
        <button>Resume</button>
      </div>

      <div className="menu-right">
        <BatteryFull size={19} />
        <Wifi size={16} />
        <Search size={15} />

        <span className="menu-clock">
          {formattedDate} {formattedTime}
        </span>
      </div>
    </header>
  )
}

export default MenuBar