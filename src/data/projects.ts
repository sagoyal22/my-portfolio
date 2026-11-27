export const projectCategories = [
  'Software Engineering',
  'AI & Data',
  'Finance',
  'Startups',
  'Research',
] as const

export type ProjectCategory = (typeof projectCategories)[number]

export interface Project {
  id: string
  name: string
  description: string
  overview: string
  categories: readonly ProjectCategory[]
  technologies: readonly string[]
  featured: boolean
  status: 'In development' | 'Unspecified'
  githubUrl?: string
  liveUrl?: string
  images?: readonly { src: string; alt: string }[]
}

export const projects: readonly Project[] = [
  {
    id: 'viralist',
    name: 'Viralist',
    description: 'An entrepreneurship and full-stack software project.',
    overview: 'Viralist combines entrepreneurship with full-stack software development.',
    categories: ['Software Engineering', 'Startups'],
    technologies: [],
    featured: true,
    status: 'Unspecified',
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
]