import { useEffect, useRef, useState } from 'react'
import MenuBar from './MenuBar'
import DesktopIcon from './DesktopIcon'
import Dock from './Dock'
import StickyNote from './StickyNote'
import Spotlight from './Spotlight'
import Window from './Window'
import About from '../apps/About'
import AppleTV from '../apps/AppleTV'
import AppStore from '../apps/AppStore'
import Calendar from '../apps/Calendar'
import Contacts from '../apps/Contacts'
import FaceTime from '../apps/FaceTime'
import Finder from '../apps/Finder'
import Mail from '../apps/Mail'
import Maps from '../apps/Maps'
import Messages from '../apps/Messages'
import Music from '../apps/Music'
import Notes from '../apps/Notes'
import Photos from '../apps/Photos'
import Podcasts from '../apps/Podcasts'
import ProjectDetails from '../apps/ProjectDetails'
import RepositoryDetails from '../apps/RepositoryDetails'
import Reminders from '../apps/Reminders'
import Resume from '../apps/Resume'
import Safari from '../apps/Safari'
import Settings from '../apps/Settings'
import Spotify from '../apps/Spotify'
import Trash from '../apps/Trash'
import Launchpad from '../apps/Launchpad'
import { apps, appIconUrl, type AppId } from '../data/apps'
import { projects, type Project } from '../data/projects'
import { repositoryWindowId } from '../data/githubRepositories'
import type { GitHubRepository } from '../services/github'
import { useGitHubRepositories } from '../services/useGitHubRepositories'
import { useDesktopLayout, type DesktopPosition } from '../store/useDesktopLayout'
import { useDesktopPreferences } from '../store/useDesktopPreferences'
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
  const finderOpen = useWindowStore((state) => state.windows[apps.finder.windowId]?.isOpen ?? false)
  const catalog = useGitHubRepositories(finderOpen)
  const [openedRepositories, setOpenedRepositories] = useState<ReadonlyMap<number, GitHubRepository>>(() => new Map())
  const { positions, moveItem, resetLayout } = useDesktopLayout()
  const { preferences, updatePreferences, restoreDefaults } = useDesktopPreferences()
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
      openWindow(app.windowId, app.windowTitle, 'defaultSize' in app ? app.defaultSize : undefined)
      focusOpenedWindow(app.windowId)
    }
  }

  function openProject(project: Project) {
    openWindow(project.id, project.name, { width: 900, height: 620 })
  }

  function openProjectAndFocus(project: Project) {
    openProject(project)
    focusOpenedWindow(project.id)
  }

  function openRepository(repository: GitHubRepository) {
    const id = repositoryWindowId(repository.id)
    setOpenedRepositories((current) => current.get(repository.id) === repository
      ? current
      : new Map(current).set(repository.id, repository))
    openWindow(id, repository.name, { width: 780, height: 550 })
    focusOpenedWindow(id)
  }

  function placement(id: string) {
    return {
      position: positions.get(id),
      onMove: (position: DesktopPosition) => moveItem(id, position),
    }
  }

  return (
    <main
      className="desktop wallpaper-surface"
      data-wallpaper={preferences.wallpaper}
      data-appearance={preferences.appearance}
      data-dock-size={preferences.dockSize}
    >
      <MenuBar
        onOpenAbout={() => openApp('about')}
        onOpenContact={() => openApp('mail')}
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
        <Finder {...catalog} onOpenRepository={openRepository} />
      </Window>

      <Window id={apps.messages.windowId}>
        <Messages onOpenContact={() => openApp('mail')} />
      </Window>

      <Window id={apps.safari.windowId}>
        <Safari />
      </Window>

      <Window id={apps.mail.windowId}>
        <Mail />
      </Window>

      <Window id={apps.calendar.windowId}>
        <Calendar onOpenProject={openProjectAndFocus} />
      </Window>

      <Window id={apps.settings.windowId}>
        <Settings
          preferences={preferences}
          onChange={updatePreferences}
          onResetLayout={resetLayout}
          onRestoreDefaults={restoreDefaults}
        />
      </Window>

      <Window id={apps.maps.windowId}><Maps /></Window>
      <Window id={apps.photos.windowId}><Photos /></Window>
      <Window id={apps.notes.windowId}><Notes /></Window>
      <Window id={apps.contacts.windowId}>
        <Contacts onOpenMail={() => openApp('mail')} onOpenResume={() => openApp('resume')} />
      </Window>
      <Window id={apps.facetime.windowId}><FaceTime onOpenMail={() => openApp('mail')} /></Window>
      <Window id={apps.reminders.windowId}><Reminders /></Window>
      <Window id={apps.tv.windowId}><AppleTV /></Window>
      <Window id={apps.music.windowId}><Music /></Window>
      <Window id={apps.spotify.windowId}><Spotify /></Window>
      <Window id={apps.podcasts.windowId}><Podcasts /></Window>
      <Window id={apps.appstore.windowId}><AppStore onOpenProject={openProjectAndFocus} /></Window>

      {projects.map((project) => (
        <Window key={project.id} id={project.id}>
          <ProjectDetails project={project} />
        </Window>
      ))}

      {Array.from(openedRepositories.values(), (repository) => (
        <Window key={repository.id} id={repositoryWindowId(repository.id)}>
          <RepositoryDetails repository={catalog.repositories.find(({ id }) => id === repository.id) ?? repository} />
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

      <Dock onOpenApp={openApp} magnification={preferences.magnification} />
      <Launchpad dialogRef={launchpad} onOpenApp={openApp} />
      <Spotlight
        dialogRef={spotlight}
        onOpenApp={openApp}
        onOpenProject={openProjectAndFocus}
        repositories={catalog.repositories}
        onOpenRepository={openRepository}
      />
    </main>
  )
}

export default Desktop
