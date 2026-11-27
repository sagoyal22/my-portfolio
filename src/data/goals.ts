export const goalCategories = ['Milestones', 'Building', 'Habits', 'Travel', 'Other'] as const

interface Goal {
  id: string
  text: string
  done: boolean
  category: (typeof goalCategories)[number]
}

export const goals: readonly Goal[] = [
  { id: 'move', text: 'Move across the world', done: true, category: 'Milestones' },
  { id: 'startup', text: 'Build my first startup', done: true, category: 'Building' },
  { id: 'graduate', text: 'Graduate college', done: false, category: 'Milestones' },
  { id: 'build', text: 'Build something that matters', done: false, category: 'Building' },
  { id: 'tabs', text: 'Stop opening 47 browser tabs', done: false, category: 'Habits' },
  { id: 'travel', text: 'Travel somewhere new every year', done: false, category: 'Travel' },
  { id: 'world', text: 'World domination', done: false, category: 'Other' },
]
