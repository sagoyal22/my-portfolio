import { create } from 'zustand'

export interface WindowState {
  id: string
  title: string
  isOpen: boolean
  isMinimized: boolean
  isMaximized: boolean
  x: number
  y: number
  width: number
  height: number
  zIndex: number
}

interface WindowStore {
  windows: Partial<Record<string, WindowState>>
  highestZIndex: number

  openWindow: (id: string, title: string, defaultSize?: Pick<WindowState, 'width' | 'height'>) => void
  closeWindow: (id: string) => void
  minimizeWindow: (id: string) => void
  maximizeWindow: (id: string) => void
  focusWindow: (id: string) => void
  moveWindow: (id: string, x: number, y: number) => void
}

export const useWindowStore = create<WindowStore>((set) => ({
  windows: {},
  highestZIndex: 10,

  openWindow: (id, title, defaultSize) =>
    set((state) => {
      const existing = state.windows[id]
      const visibleWindows = Object.values(state.windows)
        .filter((item): item is WindowState =>
          Boolean(item && item.isOpen && !item.isMinimized && item.id !== id),
        )
        .sort((first, second) => first.zIndex - second.zIndex)
      const windows = { ...state.windows }

      visibleWindows.forEach((item, index) => {
        windows[item.id] = { ...item, zIndex: index + 1 }
      })

      const newZIndex = visibleWindows.length + 1
      const stagger = Object.keys(state.windows).length * 28

      return {
        highestZIndex: newZIndex,
        windows: {
          ...windows,
          [id]: {
            id,
            title,
            x: 150 + stagger,
            y: 100 + stagger,
            width: defaultSize?.width ?? 700,
            height: defaultSize?.height ?? 450,
            isMaximized: false,
            ...existing,
            isOpen: true,
            isMinimized: false,
            zIndex: newZIndex,
          },
        },
      }
    }),

  closeWindow: (id) =>
    set((state) => {
      if (!state.windows[id]) return state

      return {
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
            isOpen: false,
            isMinimized: false,
            isMaximized: false,
          },
        },
      }
    }),

  minimizeWindow: (id) =>
    set((state) => {
      if (!state.windows[id]) return state

      return {
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
            isMinimized: true,
          },
        },
      }
    }),

  maximizeWindow: (id) =>
    set((state) => {
      if (!state.windows[id]) return state

      return {
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
            isMaximized: !state.windows[id].isMaximized,
          },
        },
      }
    }),

  focusWindow: (id) =>
    set((state) => {
      const focusedWindow = state.windows[id]
      if (!focusedWindow) return state

      const visibleWindows = Object.values(state.windows)
        .filter((item): item is WindowState =>
          Boolean(item && item.isOpen && !item.isMinimized && item.id !== id),
        )
        .sort((first, second) => first.zIndex - second.zIndex)
      const windows = { ...state.windows }

      visibleWindows.forEach((item, index) => {
        windows[item.id] = { ...item, zIndex: index + 1 }
      })

      const newZIndex = visibleWindows.length + 1

      return {
        highestZIndex: newZIndex,
        windows: {
          ...windows,
          [id]: {
            ...focusedWindow,
            zIndex: newZIndex,
          },
        },
      }
    }),

  moveWindow: (id, x, y) =>
    set((state) => {
      if (!state.windows[id]) return state

      return {
        windows: {
          ...state.windows,
          [id]: {
            ...state.windows[id],
            x,
            y,
          },
        },
      }
    }),
}))
