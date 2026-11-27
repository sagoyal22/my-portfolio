export const albums = ['College', 'Travel', 'Building Things', 'Life'] as const
export type Album = (typeof albums)[number]

export interface PortfolioPhoto {
  id: string
  album: Album
  /** Filename relative to public/photos, including any subdirectory. */
  file: string
  alt: string
  caption?: string
}

export const photos: readonly PortfolioPhoto[] = []
