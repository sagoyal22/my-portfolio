import '../styles/desktop-icon.css'

interface DesktopIconProps {
  label: string
  x: number
  y: number
  onOpen?: () => void
}

function DesktopIcon({
  label,
  x,
  y,
  onOpen,
}: DesktopIconProps) {
  return (
    <button
      type="button"
      className="desktop-icon"
      style={{
        left: `${x}%`,
        top: `${y}%`,
      }}
      onDoubleClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen?.()
        }
      }}
    >
      <div className="folder-icon">
        <div className="folder-back" />
        <div className="folder-front" />
      </div>

      <span className="desktop-icon-label">
        {label}
      </span>
    </button>
  )
}

export default DesktopIcon