export const milestoneCategories = ['Education', 'Professional experience', 'Entrepreneurship', 'Research', 'Projects', 'Achievements'] as const
export type MilestoneCategory = (typeof milestoneCategories)[number]

type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12
export interface CalendarMonth { year: number; month: Month }

export type Period =
  | { kind: 'month'; start: CalendarMonth }
  | { kind: 'range'; start: CalendarMonth; end: CalendarMonth }
  | { kind: 'season'; year: number; season: 'Spring' | 'Summer' | 'Fall' | 'Winter' }

export interface Milestone {
  id: string
  title: string
  category: MilestoneCategory
  period: Period
  status: 'Completed' | 'Expected' | 'Completion unconfirmed'
  projectId?: string
}

export const milestones: readonly Milestone[] = [
  {
    id: 'iss', title: 'International Student Services internship began', category: 'Professional experience',
    period: { kind: 'month', start: { year: 2024, month: 6 } }, status: 'Completed',
  },
  {
    id: 'healthy-minds', title: 'Center for Healthy Minds research experience', category: 'Research',
    period: { kind: 'range', start: { year: 2025, month: 6 }, end: { year: 2025, month: 8 } }, status: 'Completed',
  },
  {
    id: 'church-mutual', title: 'Church Mutual Case Competition — second place', category: 'Achievements',
    period: { kind: 'month', start: { year: 2026, month: 2 } }, status: 'Completed',
  },
  {
    id: 'dell-capstone', title: 'Dell Technologies capstone project', category: 'Projects',
    period: { kind: 'season', year: 2026, season: 'Fall' }, status: 'Completion unconfirmed', projectId: 'dell',
  },
  {
    id: 'graduation', title: 'Expected graduation from UW–Madison', category: 'Education',
    period: { kind: 'month', start: { year: 2027, month: 5 } }, status: 'Expected',
  },
]
