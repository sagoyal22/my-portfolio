export interface PortfolioPodcast {
  id: string
  title: string
  category: string
  description: string
  url: string
  /** Artwork path relative to public/. */
  artwork?: string
}

export const podcasts: readonly PortfolioPodcast[] = []
