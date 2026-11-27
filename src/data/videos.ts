export const videoCategories = ['Project demos', 'Walkthroughs'] as const

export interface PortfolioVideo {
  id: string
  title: string
  description: string
  category: (typeof videoCategories)[number]
  featured?: boolean
  poster?: string
  file?: string
  captions?: string
  url?: string
}

/** Local asset paths are relative to public/. */
export const videos: readonly PortfolioVideo[] = []
