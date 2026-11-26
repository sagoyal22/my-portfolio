import MenuBar from './MenuBar'
import DesktopIcon from './DesktopIcon'
import '../styles/desktop.css'
import Dock from './Dock'

function Desktop() {
  return (
    <main className="desktop">
      <MenuBar />

      <div className="desktop-welcome">
        <p>Welcome to my</p>
        <h1>portfolio.</h1>
      </div>

      <DesktopIcon
        label="Projects"
        x={88}
        y={16}
      />

      <DesktopIcon
        label="Experience"
        x={78}
        y={30}
      />

      <DesktopIcon
        label="Currently Building"
        x={88}
        y={56}
      />

      <DesktopIcon
        label="About Me"
        x={18}
        y={68}
      />
      <Dock />
    </main>
  )
}

export default Desktop