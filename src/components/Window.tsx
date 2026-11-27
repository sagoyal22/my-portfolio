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

  if (!currentWindow || !currentWindow.isOpen) {
    return null
  }

  const windowState = currentWindow
  const width = `min(${windowState.width}px, max(1px, calc(100dvw - 16px)))`
  const availableHeight = 'max(1px, calc(100dvh - 120px))'
  const height = windowState.isMaximized
    ? availableHeight
    : `min(${windowState.height}px, ${availableHeight})`
  const left = windowState.isMaximized
    ? 0
    : `clamp(8px, ${windowState.x}px, calc(100dvw - ${width} - 8px))`
  const top = windowState.isMaximized
    ? 32
    : `clamp(32px, ${windowState.y}px, calc(100dvh - ${height} - 88px))`

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    if (
      windowState.isMaximized ||
      (event.target instanceof Element && event.target.closest('button'))
    ) {
      return
    }

    const windowElement = event.currentTarget.parentElement
    if (!windowElement) return

    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    dragStart.current = {
      pointerId: event.pointerId,
      pointerX: event.clientX,
      pointerY: event.clientY,
      windowX: windowElement.offsetLeft,
      windowY: windowElement.offsetTop,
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
      id={`window-${id}`}
      tabIndex={-1}
      className={`app-window ${windowState.isMaximized ? 'maximized' : ''}`}
      style={{
        display: windowState.isMinimized ? 'none' : undefined,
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
