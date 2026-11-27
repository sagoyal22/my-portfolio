import { webAddress } from '../data/bookmarks'
import { publicAsset } from '../data/mediaAssets'
import type { CaseStudyImage, CaseStudySection } from '../data/projectCaseStudy'
import type { Project } from '../data/projects'
import { projectDemos } from './projectDemos'

export function caseStudyImageUrl(image: CaseStudyImage) {
  return webAddress(image.src)?.href ?? publicAsset(image.src.replace(/^\/+/, ''))
}

export function jumpToCaseStudyHeading(article: HTMLElement | null, heading: HTMLElement | null | undefined) {
  const viewport = article?.closest<HTMLElement>('.window-content')
  if (!heading || !viewport) return

  const top = heading.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - 16
  viewport.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  heading.focus({ preventScroll: true })
}

const titles = {
  overview: 'Overview',
  problem: 'Problem',
  solution: 'Solution',
  implementation: 'Technical implementation',
  achievements: 'Achievements',
  challenges: 'Challenges',
  lessons: 'Lessons learned',
  future: 'Future development',
} as const

export function sectionTitle(section: CaseStudySection): string {
  if (section.title) return section.title

  switch (section.kind) {
    case 'prose': return section.topic ? titles[section.topic] : 'Project notes'
    case 'metrics': return 'Results'
    case 'gallery': return 'Gallery'
    case 'architecture': return 'Technical architecture'
    case 'technologies': return 'Technologies'
    case 'timeline': return 'Development timeline'
    case 'links': return 'Project links'
    case 'videos': return 'Video demonstrations'
    case 'interactive': return 'Interactive demonstration'
  }
}

function hasContent(section: CaseStudySection): boolean {
  switch (section.kind) {
    case 'prose': return Boolean(section.paragraphs?.some(Boolean) || section.bullets?.some(Boolean))
    case 'metrics': return section.items.length > 0
    case 'gallery': return section.images.length > 0
    case 'architecture': return Boolean(section.diagrams.length || section.paragraphs?.some(Boolean))
    case 'technologies': return section.tags.some(Boolean)
    case 'timeline': return section.milestones.length > 0
    case 'links': return section.links.some(({ url }) => webAddress(url))
    case 'videos': return section.videos.some((video) => video.kind === 'local' ? video.file : webAddress(video.url))
    case 'interactive': return Object.hasOwn(projectDemos, section.demoId)
  }
}

export function projectSections(project: Project) {
  const defaults: CaseStudySection[] = []
  if (project.overview) defaults.push({ id: 'overview', kind: 'prose', topic: 'overview', paragraphs: [project.overview] })
  if (project.technologies?.length) defaults.push({ id: 'technologies', kind: 'technologies', tags: project.technologies })
  if (project.images?.length) defaults.push({ id: 'gallery', kind: 'gallery', images: project.images })
  const links = [
    ...(project.githubUrl ? [{ label: 'GitHub', url: project.githubUrl }] : []),
    ...(project.liveUrl ? [{ label: 'Live demo', url: project.liveUrl }] : []),
  ]
  if (links.length) defaults.push({ id: 'links', kind: 'links', links })

  const sections = new Map(defaults.map((section) => [section.id, section]))
  for (const section of project.caseStudy?.sections ?? []) sections.set(section.id, section)

  const order = new Set([...(project.caseStudy?.sectionOrder ?? []), ...sections.keys()])
  return Array.from(order).flatMap((id) => {
    const section = sections.get(id)
    return section && hasContent(section) ? [section] : []
  })
}
