import type { DesktopPosition } from '../store/useDesktopLayout'
import { goals } from '../data/goals'
import { useDesktopDrag } from './useDesktopDrag'
import '../styles/sticky-note.css'

interface StickyNoteProps {
  position?: DesktopPosition
  onMove: (position: DesktopPosition) => void
}

export default function StickyNote({ position, onMove }: StickyNoteProps) {
  const { style, dragging, handlers } = useDesktopDrag(position, onMove)

  return (
    <aside className="sticky-note" aria-labelledby="sticky-note-title" style={style} data-dragging={dragging} {...handlers}>
      <h2 id="sticky-note-title">To do:</h2>
      <ul>
        {goals.map(({ id, text, done }) => (
          <li key={id}>{done ? <s>{text}</s> : text}</li>
        ))}
      </ul>
    </aside>
  )
}

