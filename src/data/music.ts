export interface MusicRelease {
  id: string
  title: string
  artist: string
  kind: 'Album' | 'Playlist'
  description?: string
  /** Artwork path relative to public/. */
  artwork?: string
  appleMusicUrl?: string
  spotifyUrl?: string
  spotifyEmbedUrl?: string
}

export const music: readonly MusicRelease[] = []
