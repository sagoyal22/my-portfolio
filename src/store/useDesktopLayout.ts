import { useState } from 'react'

export interface DesktopPosition {
  x: number
  y: number
}

const storageKey = 'portfolio.desktop-layout.v1'
type Layout = ReadonlyMap<string, DesktopPosition>

function isPosition(value: unknown): value is DesktopPosition {
  return typeof value === 'object' && value !== null &&
    'x' in value && typeof value.x === 'number' && value.x >= 0 && value.x <= 1 &&
    'y' in value && typeof value.y === 'number' && value.y >= 0 && value.y <= 1
}

function readLayout(): Layout {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      return new Map(Object.entries(saved).filter(
        (entry): entry is [string, DesktopPosition] => isPosition(entry[1]),
      ))
    }
  } catch {
    // Layout remains usable when storage is unavailable.
  }

  return new Map()
}

export function useDesktopLayout() {
  const [positions, setPositions] = useState(readLayout)

  function moveItem(id: string, position: DesktopPosition) {
    const next = new Map(positions).set(id, position)
    setPositions(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(next)))
    } catch {
      // Keep the new position for this session.
    }
  }

  function resetLayout() {
    setPositions(new Map())
    try {
      localStorage.removeItem(storageKey)
    } catch {
      // Reset the current session even when storage is unavailable.
    }
  }

  return { positions, moveItem, resetLayout }
}

