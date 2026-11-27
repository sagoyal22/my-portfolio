import { useRef, useState } from 'react'
import MediaArtwork from '../components/MediaArtwork'
import { webAddress } from '../data/bookmarks'
import { publicAsset } from '../data/mediaAssets'
import { videoCategories, videos, type PortfolioVideo } from '../data/videos'
import '../styles/dock-apps.css'

function DemoCard({ demo, onSelect }: { demo: PortfolioVideo; onSelect: () => void }) {
  const url = demo.url && webAddress(demo.url)

  return (
    <li className="media-card">
      <MediaArtwork file={demo.poster} />
      <h3>{demo.title}</h3>
      <p>{demo.description}</p>
      {demo.file && <button type="button" onClick={onSelect}>View player</button>}
      {url && <a href={url.href} target="_blank" rel="noopener noreferrer">Watch on the web</a>}
    </li>
  )
}

export default function AppleTV() {
  const [category, setCategory] = useState('All videos')
  const [selected, setSelected] = useState<PortfolioVideo>()
  const player = useRef<HTMLVideoElement>(null)
  const shown = videos.filter((demo) => category === 'All videos' || demo.category === category)
  const featured = shown.find((demo) => demo.featured) ?? shown[0]
  const current = selected ?? featured
  const external = current?.url && webAddress(current.url)

  return (
    <div className="dock-app tv-app">
      <header className="dock-app-hero">
        <h2>Project demonstrations</h2>
        <label>Category <select value={category} onChange={(event) => { setCategory(event.target.value); setSelected(undefined) }}>
          <option>All videos</option>{videoCategories.map((name) => <option key={name}>{name}</option>)}
        </select></label>
      </header>
      <div className="dock-app-body">
        <section className="tv-featured" aria-label="Featured video">
          <h3>{current?.title ?? 'Featured video'}</h3>
          {current?.file ? (
            <video
              ref={player}
              key={current.id}
              aria-label={current.title}
              controls
              playsInline
              preload="metadata"
              src={publicAsset(current.file)}
              poster={current.poster ? publicAsset(current.poster) : undefined}
            >
              {current.captions && <track kind="captions" src={publicAsset(current.captions)} srcLang="en" label="English" />}
            </video>
          ) : current?.poster && <MediaArtwork file={current.poster} />}
          <p>{current?.description ?? 'Project videos will appear here when demonstrations are available.'}</p>
          {external && <a href={external.href} target="_blank" rel="noopener noreferrer">Watch on the web</a>}
        </section>
        <h3>Project videos</h3>
        {shown.length ? <ul className="media-grid">
          {shown.map((demo) => <DemoCard key={demo.id} demo={demo} onSelect={() => {
            setSelected(demo)
            requestAnimationFrame(() => player.current?.scrollIntoView({ block: 'nearest' }))
          }} />)}
        </ul> : <p className="dock-app-empty">No videos in this category yet.</p>}
      </div>
    </div>
  )
}
