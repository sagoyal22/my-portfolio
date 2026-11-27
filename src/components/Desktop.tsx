import { useEffect, useRef } from 'react'
import MenuBar from './MenuBar'
import DesktopIcon from './DesktopIcon'
import Dock from './Dock'
import StickyNote from './StickyNote'
import Spotlight from './Spotlight'
import Window from './Window'
import About from '../apps/About'
import Finder from '../apps/Finder'
import ProjectDetails from '../apps/ProjectDetails'
import Resume from '../apps/Resume'
import Trash from '../apps/Trash'
import Launchpad from '../apps/Launchpad'
import { apps, appIconUrl, type AppId } from '../data/apps'
import { projects, type Project } from '../data/projects'
import { useDesktopLayout, type DesktopPosition } from '../store/useDesktopLayout'
import { useWindowStore } from '../store/windowStore'
import '../styles/desktop.css'

const featuredProjects = projects.filter((project) => project.featured)
const featuredPositions = [
  { x: 90, y: 16 },
  { x: 78, y: 28 },
  { x: 90, y: 46 },
  { x: 78, y: 66 },
]

function showOverlay(dialog: HTMLDialogElement | null, other: HTMLDialogElement | null) {
  if (!dialog || dialog.open) return
  if (other?.open) other.close()
  dialog.showModal()
}

function focusOpenedWindow(id: string) {
  requestAnimationFrame(() => document.getElementById(`window-${id}`)?.focus({ preventScroll: true }))
}

function Desktop() {
  const openWindow = useWindowStore((state) => state.openWindow)
  const { positions, moveItem, resetLayout } = useDesktopLayout()
  const launchpad = useRef<HTMLDialogElement>(null)
  const spotlight = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    function onShortcut(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k') return
      event.preventDefault()
      if (!event.repeat) showOverlay(spotlight.current, launchpad.current)
    }

    window.addEventListener('keydown', onShortcut)
    return () => window.removeEventListener('keydown', onShortcut)
  }, [])

  function openApp(id: AppId) {
    const app = apps[id]
    if (app.availability !== 'available') return

    if (app.windowId === null) {
      showOverlay(launchpad.current, spotlight.current)
    } else {
      openWindow(app.windowId, app.windowTitle)
      focusOpenedWindow(app.windowId)
    }
  }

  function openProject(project: Project) {
    openWindow(project.id, project.name)
  }

  function placement(id: string) {
    return {
      position: positions.get(id),
      onMove: (position: DesktopPosition) => moveItem(id, position),
    }
  }

  return (
    <main className="desktop">
      <MenuBar
        onOpenAbout={() => openApp('about')}
        onOpenResume={() => openApp('resume')}
        onOpenSpotlight={() => showOverlay(spotlight.current, launchpad.current)}
        onResetLayout={resetLayout}
      />

      <div className="desktop-welcome">
        <p>Welcome to my</p>
        <h1>portfolio.</h1>
      </div>

      <div className="desktop-items">
        <StickyNote {...placement('sticky-note')} />
        {featuredPositions.map((position, index) => {
          const project = featuredProjects[index]
          if (!project) return null

          return (
            <DesktopIcon
              key={project.id}
              label={`Project 0${index + 1} (${project.name})`}
              {...position}
              {...placement(project.id)}
              onOpen={() => openProject(project)}
            />
          )
        })}

        <DesktopIcon label={apps.finder.windowTitle} x={14} y={42} {...placement(apps.finder.windowId)} onOpen={() => openApp('finder')} />
        <DesktopIcon label={apps.about.windowTitle} x={14} y={68} {...placement(apps.about.windowId)} onOpen={() => openApp('about')} />
        <DesktopIcon
          label={apps.resume.windowTitle}
          x={24}
          y={17}
          icon={<span className="desktop-pdf-icon" aria-hidden="true"><span>PDF</span></span>}
          {...placement(apps.resume.windowId)}
          onOpen={() => openApp('resume')}
        />
        <DesktopIcon
          label={apps.trash.windowTitle}
          x={93}
          y={80}
          icon={<img className="desktop-trash-icon" src={appIconUrl(apps.trash.iconPath)} alt="" draggable={false} />}
          {...placement(apps.trash.windowId)}
          onOpen={() => openApp('trash')}
        />
      </div>

      <Window id={apps.finder.windowId}>
        <Finder onOpenProject={openProject} />
      </Window>

      {projects.map((project) => (
        <Window key={project.id} id={project.id}>
          <ProjectDetails project={project} />
        </Window>
      ))}

      <Window id={apps.about.windowId}>
        <About />
      </Window>

      <Window id={apps.resume.windowId}>
        <Resume />
      </Window>

      <Window id={apps.trash.windowId}>
        <Trash />
      </Window>

      <Dock onOpenApp={openApp} />
      <Launchpad dialogRef={launchpad} onOpenApp={openApp} />
      <Spotlight
        dialogRef={spotlight}
        onOpenApp={openApp}
        onOpenProject={(project) => {
          openProject(project)
          focusOpenedWindow(project.id)
        }}
      />
    </main>
  )
}

export default Desktop
