import type { CaseStudyImage, ProjectCaseStudy } from './projectCaseStudy'

export const projectCategories = [
  'Software Engineering',
  'AI & Data',
  'Finance',
  'Startups',
  'Research',
] as const

export type ProjectCategory = (typeof projectCategories)[number]
export type ProjectStatus = 'In development' | 'Completed' | 'On hold' | 'Archived' | 'Unspecified'

export interface Project {
  id: string
  name: string
  description: string
  overview?: string
  categories: readonly ProjectCategory[]
  technologies?: readonly string[]
  featured: boolean
  status?: ProjectStatus
  githubUrl?: string
  liveUrl?: string
  images?: readonly CaseStudyImage[]
  caseStudy?: ProjectCaseStudy
}

export const projects: readonly Project[] = [
  {
    id: 'viralist',
    name: 'Viralist',
    description: 'An entrepreneurship and full-stack software project.',
    overview: 'Viralist combines entrepreneurship with full-stack software development.',
    categories: ['Software Engineering', 'Startups'],
    technologies: [],
    liveUrl: 'https://viralist.live/',
    featured: true,
    status: 'Unspecified',
    caseStudy: { presentation: 'viralist' },
  },
  {
    id: 'duedilly',
    name: 'DueDilly',
    description: 'Financial document extraction and AI-powered due diligence.',
    overview: 'DueDilly focuses on extracting information from financial documents for AI-powered due diligence.',
    categories: ['AI & Data', 'Finance'],
    technologies: [],
    featured: true,
    status: 'In development',
    caseStudy: { palette: 'plum', hero: { layout: 'split' }, mediaLayout: 'stack' },
  },
  {
    id: 'dell',
    name: 'Dell AI Agents',
    description: 'AI agent evaluation and enterprise engineering.',
    overview: 'This project focuses on evaluating AI agents in an enterprise engineering context.',
    categories: ['Software Engineering', 'AI & Data'],
    technologies: [],
    featured: true,
    status: 'In development',
    caseStudy: { palette: 'blue', hero: { layout: 'editorial' }, mediaLayout: 'stack' },
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering',
    description: 'Data pipelines and analytics infrastructure.',
    overview: 'This work focuses on building data pipelines and the infrastructure that supports analytics.',
    categories: ['AI & Data'],
    technologies: [],
    featured: true,
    status: 'In development',
    caseStudy: { palette: 'ochre', hero: { layout: 'split' }, mediaLayout: 'grid' },
  },
  {
    id: 'ml-research',
    name: 'Machine Learning Research',
    description: 'Research in machine learning.',
    overview: 'This project explores machine learning from a research perspective.',
    categories: ['AI & Data', 'Research'],
    technologies: [],
    featured: false,
    status: 'Unspecified',
  },
  {
    id: 'portfolio',
    name: 'Personal Portfolio',
    description: 'An interactive macOS-inspired application built with React.',
    overview: 'The portfolio presents projects through an interactive desktop with folders and movable windows.',
    categories: ['Software Engineering'],
    technologies: ['React', 'TypeScript', 'Vite', 'Zustand', 'CSS'],
    featured: false,
    status: 'In development',
  },
  {
    id: 'agent-communication',
    name: 'AI Agent Communication Platform',
    description: 'A cross-platform communication tool that enables AI agents to exchange information and collaborate across different users and AI platforms.',
    overview: 'An exploration of AI interoperability, allowing independent AI assistants, such as ChatGPT and Claude, to communicate and collaborate rather than operate in isolated environments.',
    categories: ['AI & Data', 'Software Engineering'],
    technologies: [],
    featured: false,
    status: 'In development',
    caseStudy: { palette: 'ink', hero: { layout: 'cover' }, mediaLayout: 'stack' },
  },
]
