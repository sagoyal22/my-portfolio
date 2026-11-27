import MenuBar from './MenuBar'
import DesktopIcon from './DesktopIcon'
import Dock from './Dock'
import Window from './Window'
import Finder from '../apps/Finder'
import ProjectDetails from '../apps/ProjectDetails'
import { projects, type Project } from '../data/projects'
import { useWindowStore } from '../store/windowStore'
import '../styles/desktop.css'

const finderWindow = { id: 'projects', title: 'All Projects' }
const featuredProjects = projects.filter((project) => project.featured)
const featuredPositions = [
  { x: 90, y: 16 },
  { x: 78, y: 28 },
  { x: 90, y: 46 },
  { x: 78, y: 66 },
]

function Desktop() {
  const openWindow = useWindowStore((state) => state.openWindow)

  function openFinder() {
    openWindow(finderWindow.id, finderWindow.title)
  }

  function openProject(project: Project) {
    openWindow(project.id, project.name)
  }

  return (
    <main className="desktop">
      <MenuBar />

      <div className="desktop-welcome">
        <p>Welcome to my</p>
        <h1>portfolio.</h1>
      </div>

      {featuredPositions.map((position, index) => {
        const project = featuredProjects[index]
        if (!project) return null

        return (
          <DesktopIcon
            key={project.id}
            label={`Project 0${index + 1} (${project.name})`}
            {...position}
            onOpen={() => openProject(project)}
          />
        )
      })}

      <DesktopIcon label={finderWindow.title} x={14} y={42} onOpen={openFinder} />
      <DesktopIcon label="About Me" x={14} y={68} onOpen={() => openWindow('about', 'About Me')} />

      <Window id={finderWindow.id}>
        <Finder onOpenProject={openProject} />
      </Window>

      {projects.map((project) => (
        <Window key={project.id} id={project.id}>
          <ProjectDetails project={project} />
        </Window>
      ))}

      <Window id="about">
        <div className="window-placeholder">
          <h2>About Me</h2>
          <p>Personal portfolio details will appear here.</p>
        </div>
      </Window>

      <Dock onOpenFinder={openFinder} />
    </main>
  )
}

export default Desktop
