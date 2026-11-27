import type { PointerEvent, ReactNode } from 'react'
import { useRef } from 'react'
import { useWindowStore } from '../store/windowStore'
import '../styles/window.css'

interface WindowProps {
  id: string
  children: ReactNode
}

function Window({ id, children }: WindowProps) {
  const currentWindow = useWindowStore((state) => state.windows[id])
  const closeWindow = useWindowStore((state) => state.closeWindow)
  const minimizeWindow = useWindowStore((state) => state.minimizeWindow)
  const maximizeWindow = useWindowStore((state) => state.maximizeWindow)
  const focusWindow = useWindowStore((state) => state.focusWindow)
  const moveWindow = useWindowStore((state) => state.moveWindow)
  const dragStart = useRef<{
    pointerId: number
    pointerX: number
    pointerY: number
    windowX: number
    windowY: number
  } | null>(null)

  if (!currentWindow || !currentWindow.isOpen || currentWindow.isMinimized) {
    return null
  }

  const windowState = currentWindow
  const width = Math.min(windowState.width, Math.max(1, globalThis.innerWidth - 16))
  const height = windowState.isMaximized
    ? Math.max(1, globalThis.innerHeight - 120)
    : Math.min(windowState.height, Math.max(1, globalThis.innerHeight - 120))
  const maxX = Math.max(8, globalThis.innerWidth - width - 8)
  const maxY = Math.max(32, globalThis.innerHeight - height - 88)
  const left = windowState.isMaximized
    ? 0
    : Math.min(Math.max(8, windowState.x), maxX)
  const top = windowState.isMaximized
    ? 32
    : Math.min(Math.max(32, windowState.y), maxY)

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    if (
      windowState.isMaximized ||
      (event.target instanceof Element && event.target.closest('button'))
    ) {
      return
    }

    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    dragStart.current = {
      pointerId: event.pointerId,
      pointerX: event.clientX,
      pointerY: event.clientY,
      windowX: left,
      windowY: top,
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const start = dragStart.current
    if (!start || start.pointerId !== event.pointerId) return

    const desktop = event.currentTarget.closest('.desktop')
    if (!(desktop instanceof HTMLElement)) return

    const windowElement = event.currentTarget.closest('.app-window')
    if (!(windowElement instanceof HTMLElement)) return

    const maxLeft = Math.max(8, desktop.clientWidth - windowElement.offsetWidth - 8)
    const maxTop = Math.max(
      32,
      desktop.clientHeight - windowElement.offsetHeight - 88,
    )
    const nextX = Math.min(
      Math.max(8, start.windowX + event.clientX - start.pointerX),
      maxLeft,
    )
    const nextY = Math.min(
      Math.max(32, start.windowY + event.clientY - start.pointerY),
      maxTop,
    )

    moveWindow(id, nextX, nextY)
  }

  function handlePointerEnd(event: PointerEvent<HTMLElement>) {
    if (dragStart.current?.pointerId !== event.pointerId) return

    dragStart.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <section
      className={`app-window ${windowState.isMaximized ? 'maximized' : ''}`}
      style={{
        left,
        top,
        width: windowState.isMaximized ? '100%' : width,
        height,
        zIndex: windowState.zIndex,
      }}
      onPointerDown={() => focusWindow(id)}
      aria-label={windowState.title}
    >
      <header
        className="window-titlebar"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        <div className="window-controls">
          <button
            type="button"
            className="window-control close"
            aria-label="Close window"
            onClick={() => closeWindow(id)}
          >
            ×
          </button>

          <button
            type="button"
            className="window-control minimize"
            aria-label="Minimize window"
            onClick={() => minimizeWindow(id)}
          >
            −
          </button>

          <button
            type="button"
            className="window-control maximize"
            aria-label="Toggle maximize window"
            onClick={() => maximizeWindow(id)}
          >
            +
          </button>

        </div>
        <span className="window-title">{windowState.title}</span>
      </header>

      <div className="window-content">
        {children}
      </div>

    </section>
  )
}

export default Window