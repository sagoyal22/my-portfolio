import { useRef, useState } from 'react'
import MediaArtwork from '../components/MediaArtwork'
import { webAddress } from '../data/bookmarks'
import { music } from '../data/music'
import '../styles/dock-apps.css'

function spotifyEmbed(value?: string) {
  const url = value && webAddress(value)
  if (url && url.origin === 'https://open.spotify.com' && /^\/embed\/(album|playlist)\/[a-z\d]+\/?$/i.test(url.pathname)) return url.href
}

export default function MusicLibrary({ service }: { service: 'music' | 'spotify' }) {
  const [kind, setKind] = useState('All releases')
  const [openEmbed, setOpenEmbed] = useState<string>()
  const closePlayer = useRef<HTMLButtonElement>(null)
  const playerTrigger = useRef<HTMLButtonElement>(null)
  const spotify = service === 'spotify'
  const serviceName = spotify ? 'Spotify' : 'Apple Music'
  const entries = music.flatMap((release) => {
    const address = spotify ? release.spotifyUrl : release.appleMusicUrl
    const url = address ? webAddress(address)?.href : undefined
    const embed = spotify ? spotifyEmbed(release.spotifyEmbedUrl) : undefined
    return url || embed ? [{ ...release, url, embed }] : []
  })
  const visible = entries.filter((item) => kind === 'All releases' || item.kind === kind)
  const player = visible.find((item) => item.id === openEmbed && item.embed)

  return (
    <div className={`dock-app ${spotify ? 'spotify-app' : 'music-app'}`}>
      <header className="dock-app-hero">
        <h2>{spotify ? 'Spotify library' : 'Listen'}</h2>
        <label>Collection <select value={kind} onChange={(event) => { setKind(event.target.value); setOpenEmbed(undefined) }}>
          <option>All releases</option><option value="Album">Albums</option><option value="Playlist">Playlists</option>
        </select></label>
      </header>
      <div className="dock-app-body">
        {player?.embed && <div className="music-player">
          <button type="button" ref={closePlayer} onClick={() => {
            setOpenEmbed(undefined)
            playerTrigger.current?.focus()
          }}>Close Spotify player</button>
          <iframe
            src={player.embed}
            title={`Spotify player for ${player.title}`}
            height={352}
            allow="encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>}
        {visible.length ? <ul className="media-grid">
          {visible.map((item) => (
            <li key={item.id} className="media-card">
              <MediaArtwork file={item.artwork} />
              <h3>{item.title}</h3>
              <p>{item.artist} · {item.kind}</p>
              {item.description && <p>{item.description}</p>}
              {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer">Open in {serviceName}</a>}
              {item.embed && (
                <button type="button" onClick={(event) => {
                  playerTrigger.current = event.currentTarget
                  setOpenEmbed(item.id)
                  requestAnimationFrame(() => closePlayer.current?.focus())
                }}>Load Spotify player</button>
              )}
            </li>
          ))}
        </ul> : <p className="dock-app-empty">No {kind === 'All releases' ? 'albums or playlists' : `${kind.toLowerCase()}s`} have been added to {serviceName} yet.</p>}
      </div>
    </div>
  )
}
