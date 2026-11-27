import type { DesktopPosition } from '../store/useDesktopLayout'
import { useDesktopDrag } from './useDesktopDrag'
import '../styles/sticky-note.css'

const tasks = [
  { text: 'Move across the world', done: true },
  { text: 'Build my first startup', done: true },
  { text: 'Graduate college' },
  { text: 'Build something that matters' },
  { text: 'Stop opening 47 browser tabs' },
  { text: 'Travel somewhere new every year' },
  { text: 'World domination' },
]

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
        {tasks.map(({ text, done }) => (
          <li key={text}>{done ? <s>{text}</s> : text}</li>
        ))}
      </ul>
    </aside>
  )
}

