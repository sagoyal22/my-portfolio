import { useCallback, useRef, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Images } from 'lucide-react'
import { albums, photos, type Album, type PortfolioPhoto } from '../data/photos'
import '../styles/photos.css'

function photoUrl(photo: PortfolioPhoto) {
  const file = photo.file.split('/').map(encodeURIComponent).join('/')
  return `${import.meta.env.BASE_URL}photos/${file}`
}

export default function Photos() {
  const [album, setAlbum] = useState<Album | 'All Photos'>('All Photos')
  const [selectedId, setSelectedId] = useState<string>()
  const gallery = useRef<HTMLDivElement>(null)
  const items = album === 'All Photos' ? photos : photos.filter((photo) => photo.album === album)
  const selectedIndex = items.findIndex(({ id }) => id === selectedId)
  const selected = items[selectedIndex]
  const focusViewer = useCallback((button: HTMLButtonElement | null) => {
    button?.focus({ preventScroll: true })
  }, [])

  function movePhoto(offset: number) {
    const next = items[selectedIndex + offset]
    if (next) setSelectedId(next.id)
  }

  function closePhoto() {
    setSelectedId(undefined)
    requestAnimationFrame(() => {
      const thumbnails = gallery.current?.querySelectorAll<HTMLButtonElement>('.photos-grid button')
      thumbnails?.[selectedIndex]?.focus()
    })
  }

  return (
    <div
      className="photos-app"
      ref={gallery}
      onKeyDown={(event) => {
        if (!selected) return
        if (event.key === 'Escape') closePhoto()
        else if (event.key === 'ArrowLeft') movePhoto(-1)
        else if (event.key === 'ArrowRight') movePhoto(1)
        else return
        event.preventDefault()
      }}
    >
      {selected ? (
        <>
          <div className="photos-toolbar">
            <button type="button" ref={focusViewer} onClick={closePhoto}>
              <ArrowLeft size={16} aria-hidden="true" /> Back to album
            </button>
            <div className="photos-navigation" role="group" aria-label="Photo navigation">
              <button type="button" aria-label="Previous photo" aria-disabled={selectedIndex === 0} onClick={() => movePhoto(-1)}><ChevronLeft size={17} aria-hidden="true" /></button>
              <span role="status">{selectedIndex + 1} of {items.length}</span>
              <button type="button" aria-label="Next photo" aria-disabled={selectedIndex === items.length - 1} onClick={() => movePhoto(1)}><ChevronRight size={17} aria-hidden="true" /></button>
            </div>
          </div>
          <figure className="photos-viewer">
            <img src={photoUrl(selected)} alt={selected.alt} />
            {selected.caption && <figcaption>{selected.caption}</figcaption>}
          </figure>
        </>
      ) : (
        <>
          <div className="photos-toolbar">
            <h2>{album}</h2>
            <label>Album
              <select value={album} onChange={(event) => setAlbum(albums.find((item) => item === event.target.value) ?? 'All Photos')}>
                <option>All Photos</option>
                {albums.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>
          {items.length ? (
            <ul className="photos-grid">
              {items.map((photo) => (
                <li key={photo.id}>
                  <button type="button" onClick={() => setSelectedId(photo.id)}>
                    <img src={photoUrl(photo)} alt={photo.alt} loading="lazy" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="photos-empty">
              <Images size={36} strokeWidth={1.4} aria-hidden="true" />
              <h3>{album === 'All Photos' ? 'No photos yet' : `The ${album} album is empty`}</h3>
              <p>Photos will appear here when they’re added to the portfolio.</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
