export interface CaseStudyImage {
  /** Public-relative asset path or HTTP(S) URL. */
  src: string
  alt: string
  caption?: string
}

export interface CaseStudyLink {
  label: string
  url: string
}

export interface CaseStudyMetric {
  value: string
  label: string
  context?: string
  source?: CaseStudyLink
}

export interface CaseStudyMilestone {
  period: string
  title: string
  description?: string
}

type CaseStudyVideo = { title: string; description?: string } & (
  | { kind: 'local'; file: string; poster?: string; captions?: string }
  | { kind: 'external'; url: string }
)

export type ProseTopic =
  | 'overview' | 'problem' | 'solution' | 'implementation'
  | 'achievements' | 'challenges' | 'lessons' | 'future'

interface SectionBase {
  /** Unique within a case study. The default section IDs are overview, technologies, gallery and links. */
  id: string
  title?: string
  featured?: boolean
}

export type CaseStudySection = SectionBase & (
  | { kind: 'prose'; topic?: ProseTopic; paragraphs?: readonly string[]; bullets?: readonly string[] }
  | { kind: 'metrics'; items: readonly CaseStudyMetric[] }
  | { kind: 'gallery'; images: readonly CaseStudyImage[]; layout?: MediaLayout }
  | { kind: 'architecture'; diagrams: readonly CaseStudyImage[]; paragraphs?: readonly string[]; layout?: MediaLayout }
  | { kind: 'technologies'; tags: readonly string[] }
  | { kind: 'timeline'; milestones: readonly CaseStudyMilestone[] }
  | { kind: 'links'; links: readonly CaseStudyLink[] }
  | { kind: 'videos'; videos: readonly CaseStudyVideo[] }
  | { kind: 'interactive'; demoId: string; description?: string }
)

export type MediaLayout = 'grid' | 'stack'

export interface ProjectCaseStudy {
  presentation?: 'viralist'
  subtitle?: string
  role?: string
  hero?: { layout?: 'editorial' | 'split' | 'cover'; image?: CaseStudyImage }
  palette?: 'ink' | 'teal' | 'plum' | 'blue' | 'ochre'
  mediaLayout?: MediaLayout
  /** IDs listed here appear first, followed by other sections in their declared order. */
  sectionOrder?: readonly string[]
  /** A section with a default section ID replaces the generated section. */
  sections?: readonly CaseStudySection[]
}
