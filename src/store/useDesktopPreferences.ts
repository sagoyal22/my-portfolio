import { useEffect, useState } from 'react'

export const wallpapers = {
  graph: 'Graph paper',
  linen: 'Linen',
  slate: 'Slate blue',
  dots: 'Dot grid',
  diagonal: 'Diagonal lines',
} as const

export const dockSizes = ['Small', 'Default', 'Large'] as const

export interface DesktopPreferences {
  wallpaper: keyof typeof wallpapers
  appearance: 'light' | 'dark'
  magnification: boolean
  dockSize: (typeof dockSizes)[number]
}

export const defaultDesktopPreferences: DesktopPreferences = {
  wallpaper: 'graph',
  appearance: 'light',
  magnification: true,
  dockSize: 'Default',
}

const storageKey = 'portfolio.desktop-preferences.v1'

function readPreferences(): DesktopPreferences {
  const defaults = defaultDesktopPreferences

  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return defaults

    return {
      wallpaper: 'wallpaper' in saved && typeof saved.wallpaper === 'string' && Object.hasOwn(wallpapers, saved.wallpaper)
        ? saved.wallpaper as DesktopPreferences['wallpaper']
        : defaults.wallpaper,
      appearance: 'appearance' in saved && (saved.appearance === 'light' || saved.appearance === 'dark')
        ? saved.appearance
        : defaults.appearance,
      magnification: 'magnification' in saved && typeof saved.magnification === 'boolean'
        ? saved.magnification
        : defaults.magnification,
      dockSize: 'dockSize' in saved ? dockSizes.find((size) => size === saved.dockSize) ?? defaults.dockSize : defaults.dockSize,
    }
  } catch {
    return defaults
  }
}

export function useDesktopPreferences() {
  const [preferences, setPreferences] = useState(readPreferences)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(preferences))
    } catch {
      // Preferences remain available in the current session.
    }
  }, [preferences])

  function updatePreferences(update: Partial<DesktopPreferences>) {
    setPreferences((current) => ({ ...current, ...update }))
  }

  return { preferences, updatePreferences, restoreDefaults: () => setPreferences(defaultDesktopPreferences) }
}
