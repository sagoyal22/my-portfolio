import type { ComponentType } from 'react'
import type { Project } from '../data/projects'

export type ProjectDemo = ComponentType<{ project: Project }>

/** Register a project-specific component under the demoId used in its case study section. */
export const projectDemos: Readonly<Partial<Record<string, ProjectDemo>>> = {}
