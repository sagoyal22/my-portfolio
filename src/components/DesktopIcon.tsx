import { useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import type { DesktopPosition } from '../store/useDesktopLayout'
import FolderIcon from './FolderIcon'
import { useDesktopDrag } from './useDesktopDrag'

interface DesktopIconProps {
  label: string
  x: number
  y: number
  position?: DesktopPosition
  icon?: ReactNode
  onMove: (position: DesktopPosition) => void
  onOpen: () => void
}

function DesktopIcon({ label, x, y, position, icon, onMove, onOpen }: DesktopIconProps) {
  const { style, dragging, suppressClick, handlers } = useDesktopDrag(position, onMove)
  const clickCount = useRef(0)
  const previousTap = useRef<{ time: number; x: number; y: number } | null>(null)

  return (
    <button
      type="button"
      className="desktop-icon"
      style={{ '--default-x': `${x}%`, '--default-y': `${y}dvh`, ...style } as CSSProperties}
      data-dragging={dragging}
      {...handlers}
      onPointerUp={(event) => {
        handlers.onPointerUp(event)
        if (suppressClick.current) {
          clickCount.current = 0
          previousTap.current = null
          return
        }

        if (event.isPrimary && event.button === 0 && (event.pointerType === 'touch' || event.pointerType === 'pen')) {
          const previous = previousTap.current
          const tap = { time: event.timeStamp, x: event.clientX, y: event.clientY }
          if (previous && tap.time - previous.time <= 500 && Math.hypot(tap.x - previous.x, tap.y - previous.y) <= 24) {
            previousTap.current = null
            onOpen()
          } else {
            previousTap.current = tap
          }
        }
      }}
      onClick={(event) => {
        if (event.detail === 0) {
          onOpen()
          return
        }

        if (suppressClick.current) {
          clickCount.current = 0
          previousTap.current = null
          return
        }

        const pointer = event.nativeEvent
        if (pointer instanceof PointerEvent && (pointer.pointerType === 'touch' || pointer.pointerType === 'pen')) {
          clickCount.current = 0
          return
        }

        clickCount.current = event.detail === 1 ? 1 : clickCount.current + 1
      }}
      onDoubleClick={() => {
        if (!suppressClick.current && clickCount.current >= 2) onOpen()
        clickCount.current = 0
      }}
    >
      {icon ?? <FolderIcon />}
      <span className="desktop-icon-label">{label}</span>
    </button>
  )
}

export default DesktopIcon
