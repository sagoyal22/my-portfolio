import { useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import type { DesktopPosition } from '../store/useDesktopLayout'

interface Gesture {
  pointerId: number
  x: number
  y: number
  offsetX: number
  offsetY: number
  position?: DesktopPosition
}

const dragThreshold = 6

function fraction(value: number, available: number) {
  return available > 0 ? Math.max(0, Math.min(1, value / available)) : 0
}

export function useDesktopDrag(position: DesktopPosition | undefined, onMove: (position: DesktopPosition) => void) {
  const gesture = useRef<Gesture | null>(null)
  const suppressClick = useRef(false)
  const [preview, setPreview] = useState<DesktopPosition>()
  const displayed = preview ?? position

  const style = displayed ? {
    left: `${displayed.x * 100}%`,
    top: `${displayed.y * 100}%`,
    transform: `translate(${-displayed.x * 100}%, ${-displayed.y * 100}%)`,
  } satisfies CSSProperties : undefined

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0) return

    const { left, top } = event.currentTarget.getBoundingClientRect()
    event.currentTarget.setPointerCapture(event.pointerId)
    gesture.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      offsetX: event.clientX - left,
      offsetY: event.clientY - top,
    }
    suppressClick.current = false
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const start = gesture.current
    if (start?.pointerId !== event.pointerId) return
    if ((event.buttons & 1) === 0) {
      cancelGesture(event)
      return
    }

    const element = event.currentTarget
    const area = element.parentElement
    if (!area) return
    if (!start.position) {
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) < dragThreshold) return
      suppressClick.current = true
    }

    const bounds = area.getBoundingClientRect()
    start.position = {
      x: fraction(event.clientX - bounds.left - start.offsetX, bounds.width - element.offsetWidth),
      y: fraction(event.clientY - bounds.top - start.offsetY, bounds.height - element.offsetHeight),
    }
    setPreview(start.position)
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    const start = gesture.current
    if (start?.pointerId !== event.pointerId) return

    if (start.position) onMove(start.position)
    cancelGesture(event)
  }

  function cancelGesture(event: PointerEvent<HTMLElement>) {
    if (gesture.current?.pointerId !== event.pointerId) return

    gesture.current = null
    setPreview(undefined)
  }

  return {
    style,
    dragging: preview !== undefined,
    suppressClick,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: cancelGesture,
      onLostPointerCapture: cancelGesture,
    },
  }
}

