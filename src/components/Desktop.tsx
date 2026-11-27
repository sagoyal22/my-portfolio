import MenuBar from './MenuBar'
import DesktopIcon from './DesktopIcon'
import '../styles/desktop.css'
import Dock from './Dock'
import Window from './Window'
import { useWindowStore } from '../store/windowStore'

const desktopWindows = [
  {
    id: 'viralist',
    title: 'Project 01 (Viralist)',
    placeholder: 'Viralist project details will appear here.',
  },
  {
    id: 'duedilly',
    title: 'Project 02 (DueDilly)',
    placeholder: 'DueDilly project details will appear here.',
  },
  {
    id: 'dell',
    title: 'Project 03 (Dell AI)',
    placeholder: 'Dell AI project details will appear here.',
  },
  {
    id: 'data-engineering',
    title: 'Project 04 (Data Engineering)',
    placeholder: 'Data Engineering project details will appear here.',
  },
  {
    id: 'projects',
    title: 'All Projects',
    placeholder: 'Project portfolio details will appear here.',
  },
  {
    id: 'about',
    title: 'About Me',
    placeholder: 'Personal portfolio details will appear here.',
  },
]

function Desktop() {
  const openWindow = useWindowStore((state) => state.openWindow)

  return (
    <main className="desktop">
      <MenuBar />

      <div className="desktop-welcome">
        <p>Welcome to my</p>
        <h1>portfolio.</h1>
      </div>

      <DesktopIcon
        label="Project 01 (Viralist)"
        x={90}
        y={16}
        onOpen={() => openWindow('viralist', 'Project 01 (Viralist)')}
      />

      <DesktopIcon
        label="Project 02 (DueDilly)"
        x={78}
        y={28}
        onOpen={() => openWindow('duedilly', 'Project 02 (DueDilly)')}
      />

      <DesktopIcon
        label="Project 03 (Dell AI)"
        x={90}
        y={46}
        onOpen={() => openWindow('dell', 'Project 03 (Dell AI)')}
      />

      <DesktopIcon
        label="Project 04 (Data Engineering)"
        x={78}
        y={66}
        onOpen={() =>
          openWindow('data-engineering', 'Project 04 (Data Engineering)')
        }
      />

      <DesktopIcon
        label="All Projects"
        x={14}
        y={42}
        onOpen={() => openWindow('projects', 'All Projects')}
      />

      <DesktopIcon
        label="About Me"
        x={14}
        y={68}
        onOpen={() => openWindow('about', 'About Me')}
      />

      {desktopWindows.map((desktopWindow) => (
        <Window key={desktopWindow.id} id={desktopWindow.id}>
          <div className="window-placeholder">
            <h2>{desktopWindow.title}</h2>
            <p>{desktopWindow.placeholder}</p>
          </div>
        </Window>
      ))}

      <Dock />
    </main>
  )
}

export default Desktop