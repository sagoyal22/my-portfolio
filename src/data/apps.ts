import { profile } from './profile'

interface AppDetails {
  name: string
  iconPath: string | null
  description: string
  dock?: true | 'separator'
  defaultSize?: { width: number; height: number }
}

type AppDefinition = AppDetails & (
  | { availability: 'available'; windowId: string; windowTitle: string }
  | { availability: 'available'; windowId: null }
  | { availability: 'coming-soon'; windowId: null }
)

export const apps = {
  finder: {
    name: 'Finder', iconPath: 'icons/finder.png', description: 'Browse public GitHub repositories.',
    availability: 'available', windowId: 'projects', windowTitle: 'All Projects', dock: true,
  },
  launchpad: {
    name: 'Launchpad', iconPath: 'icons/launchpad.png', description: 'Browse portfolio applications.',
    availability: 'available', windowId: null, dock: true,
  },
  safari: {
    name: 'Safari', iconPath: 'icons/safari.png', description: 'Browse verified bookmarks and project websites.',
    availability: 'available', windowId: 'safari', windowTitle: 'Safari', dock: true,
    defaultSize: { width: 780, height: 500 },
  },
  messages: {
    name: 'Messages', iconPath: 'icons/messages.png', description: 'Ask Saniya a question in an interactive FAQ.',
    availability: 'available', windowId: 'messages', windowTitle: 'Messages', dock: true,
  },
  mail: {
    name: 'Mail', iconPath: 'icons/mail.png', description: 'Compose a contact email or copy a draft.',
    availability: 'available', windowId: 'mail', windowTitle: 'Mail', dock: true,
    defaultSize: { width: 660, height: 470 },
  },
  maps: {
    name: 'Maps', iconPath: 'icons/maps.png', description: 'Explore Mumbai and Madison on a journey map.',
    availability: 'available', windowId: 'maps', windowTitle: 'Maps', dock: true,
    defaultSize: { width: 780, height: 460 },
  },
  photos: {
    name: 'Photos', iconPath: 'icons/photos.png', description: 'Browse portfolio photo albums.',
    availability: 'available', windowId: 'photos', windowTitle: 'Photos', dock: true,
  },
  facetime: {
    name: 'FaceTime', iconPath: 'icons/facetime.png', description: 'Plan a networking, collaboration or startup conversation.',
    availability: 'available', windowId: 'facetime', windowTitle: 'FaceTime', dock: true,
  },
  calendar: {
    name: 'Calendar', iconPath: 'icons/calendar.png', description: 'Explore career milestones by month or timeline.',
    availability: 'available', windowId: 'calendar', windowTitle: 'Calendar', dock: true,
    defaultSize: { width: 780, height: 530 },
  },
  contacts: {
    name: 'Contacts', iconPath: 'icons/contacts.png', description: 'Find and copy professional contact information.',
    availability: 'available', windowId: 'contacts', windowTitle: 'Contacts', dock: true,
  },
  reminders: {
    name: 'Reminders', iconPath: 'icons/reminders.png', description: 'Browse goals and track your progress.',
    availability: 'available', windowId: 'reminders', windowTitle: 'Reminders', dock: true,
  },
  notes: {
    name: 'Notes', iconPath: 'icons/notes.png', description: 'Browse and search notes and ideas.',
    availability: 'available', windowId: 'notes', windowTitle: 'Notes', dock: true,
  },
  tv: {
    name: 'Apple TV', iconPath: 'icons/tv.png', description: 'Browse project demonstrations and videos.',
    availability: 'available', windowId: 'tv', windowTitle: 'Apple TV', dock: true,
  },
  music: {
    name: 'Music', iconPath: 'icons/music.png', description: 'Explore Apple Music albums and playlists.',
    availability: 'available', windowId: 'music', windowTitle: 'Music', dock: true,
  },
  podcasts: {
    name: 'Podcasts', iconPath: 'icons/podcasts.png', description: 'Find podcasts and learning resources.',
    availability: 'available', windowId: 'podcasts', windowTitle: 'Podcasts', dock: true,
  },
  appstore: {
    name: 'App Store', iconPath: 'icons/appstore.png', description: 'Explore products built by Saniya.',
    availability: 'available', windowId: 'appstore', windowTitle: 'App Store', dock: true,
  },
  settings: {
    name: 'Settings', iconPath: 'icons/settings.png', description: 'Customize wallpaper, appearance, and the dock.',
    availability: 'available', windowId: 'settings', windowTitle: 'Settings', dock: true,
    defaultSize: { width: 590, height: 430 },
  },
  spotify: {
    name: 'Spotify', iconPath: 'icons/spotify.png', description: 'Explore Spotify albums and playlists.',
    availability: 'available', windowId: 'spotify', windowTitle: 'Spotify', dock: 'separator',
  },
  trash: {
    name: 'Trash', iconPath: 'icons/trash.png', description: 'A collection of fictional discarded ideas.',
    availability: 'available', windowId: 'trash', windowTitle: "Don't Look", dock: 'separator',
  },
  about: {
    name: 'About Me', iconPath: null, description: `Meet ${profile.name} and explore her education and interests.`,
    availability: 'available', windowId: 'about', windowTitle: 'About Me',
  },
  resume: {
    name: 'Résumé', iconPath: null, description: 'View or download the portfolio résumé.',
    availability: 'available', windowId: 'resume', windowTitle: 'Resume.pdf',
  },
} as const satisfies Record<string, AppDefinition>

export type AppId = keyof typeof apps
export type Application = AppDefinition & { id: AppId }

export const appRegistry: readonly Application[] = (Object.keys(apps) as AppId[]).map(
  (id) => ({ id, ...apps[id] }),
)

export function appIconUrl(iconPath: string) {
  return `${import.meta.env.BASE_URL}${iconPath}`
}
