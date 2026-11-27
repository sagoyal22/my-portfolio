import { useState } from 'react'
import { MapPin, Minus, Plus } from 'lucide-react'
import { journeyLocations, type JourneyLocation } from '../data/locations'
import '../styles/maps.css'

const mapWidth = 720
const mapHeight = 360
const zoomLevels = [1, 2, 3, 4]

function coordinates(location: JourneyLocation) {
  return { x: (location.longitude + 180) * 2, y: (90 - location.latitude) * 2 }
}

export default function Maps() {
  const [selectedId, setSelectedId] = useState<string>()
  const [zoomIndex, setZoomIndex] = useState(0)
  const selected = journeyLocations.find(({ id }) => id === selectedId)
  const zoom = zoomLevels[zoomIndex]
  const viewWidth = mapWidth / zoom
  const viewHeight = mapHeight / zoom
  const center = selected ? coordinates(selected) : { x: mapWidth / 2, y: mapHeight / 2 }
  const left = Math.max(0, Math.min(mapWidth - viewWidth, center.x - viewWidth / 2))
  const top = Math.max(0, Math.min(mapHeight - viewHeight, center.y - viewHeight / 2))

  return (
    <div className="maps-app">
      <aside className="maps-sidebar" aria-label="Journey locations">
        <h2>My journey</h2>
        <ul>
          {journeyLocations.map((location) => (
            <li key={location.id}>
              <button type="button" aria-pressed={selectedId === location.id} onClick={() => setSelectedId(location.id)}>
                <MapPin size={17} aria-hidden="true" />
                <span><strong>{location.city}</strong><small>{location.region}</small></span>
              </button>
            </li>
          ))}
        </ul>
        {selected?.detail && <p className="maps-detail">{selected.detail}</p>}
      </aside>

      <div className="maps-main">
        <div className="maps-toolbar" role="group" aria-label="Map controls">
          <button type="button" onClick={() => { setSelectedId(undefined); setZoomIndex(0) }}>Show all</button>
          <button type="button" aria-label="Zoom out" disabled={zoomIndex === 0} onClick={() => setZoomIndex((index) => Math.max(0, index - 1))}><Minus size={16} aria-hidden="true" /></button>
          <button type="button" aria-label="Zoom in" disabled={zoomIndex === zoomLevels.length - 1} onClick={() => {
            setSelectedId((id) => id ?? journeyLocations[0]?.id)
            setZoomIndex((index) => Math.min(zoomLevels.length - 1, index + 1))
          }}><Plus size={16} aria-hidden="true" /></button>
        </div>
        <div className="maps-canvas" role="group" aria-label="World map">
          <svg viewBox={`${left} ${top} ${viewWidth} ${viewHeight}`} aria-hidden="true">
            <image href={`${import.meta.env.BASE_URL}maps/world-land.svg`} width={mapWidth} height={mapHeight} />
          </svg>
          {journeyLocations.map((location) => {
            const { x, y } = coordinates(location)
            const horizontal = (x - left) / viewWidth
            const vertical = (y - top) / viewHeight
            if (horizontal < 0 || horizontal > 1 || vertical < 0 || vertical > 1) return null

            return (
              <button
                key={location.id}
                className="maps-pin"
                type="button"
                aria-label={`${location.city}, ${location.region}`}
                aria-pressed={selectedId === location.id}
                style={{ left: `${horizontal * 100}%`, top: `${vertical * 100}%` }}
                onClick={() => setSelectedId(location.id)}
              >
                <MapPin size={24} aria-hidden="true" />
                <span aria-hidden="true">{location.city}</span>
              </button>
            )
          })}
        </div>
        <p className="maps-attribution"><a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a> · Public domain map data</p>
      </div>
    </div>
  )
}
