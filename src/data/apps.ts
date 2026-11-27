import { profile } from './profile'

interface AppDetails {
  name: string
  iconPath: string | null
  description: string
  dock?: true | 'separator'
}

type AppDefinition = AppDetails & (
  | { availability: 'available'; windowId: string; windowTitle: string }
  | { availability: 'available'; windowId: null }
  | { availability: 'coming-soon'; windowId: null }
)

function planned(name: string, icon: string, description: string, dock: AppDetails['dock'] = true) {
  return { name, iconPath: `icons/${icon}.png`, description, dock, availability: 'coming-soon', windowId: null } as const
}

export const apps = {
  finder: {
    name: 'Finder', iconPath: 'icons/finder.png', description: 'Browse all portfolio projects.',
    availability: 'available', windowId: 'projects', windowTitle: 'All Projects', dock: true,
  },
  launchpad: {
    name: 'Launchpad', iconPath: 'icons/launchpad.png', description: 'Browse portfolio applications.',
    availability: 'available', windowId: null, dock: true,
  },
  safari: planned('Safari', 'safari', 'Web browser'),
  messages: planned('Messages', 'messages', 'Messaging'),
  mail: planned('Mail', 'mail', 'Email'),
  maps: planned('Maps', 'maps', 'Maps and places'),
  photos: planned('Photos', 'photos', 'Photo library'),
  facetime: planned('FaceTime', 'facetime', 'Video calling'),
  calendar: planned('Calendar', 'calendar', 'Calendar and events'),
  contacts: planned('Contacts', 'contacts', 'Address book'),
  reminders: planned('Reminders', 'reminders', 'Tasks and reminders'),
  notes: planned('Notes', 'notes', 'Notes and ideas'),
  tv: planned('Apple TV', 'tv', 'TV and film'),
  music: planned('Music', 'music', 'Music library'),
  podcasts: planned('Podcasts', 'podcasts', 'Podcast library'),
  appstore: planned('App Store', 'appstore', 'Application catalog'),
  settings: planned('Settings', 'settings', 'Desktop preferences'),
  spotify: planned('Spotify', 'spotify', 'Music streaming', 'separator'),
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
