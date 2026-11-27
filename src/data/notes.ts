export const noteCategories = ['Startup ideas', 'Technology', 'Finance', "Things I'm learning", 'Personal reflections'] as const

export interface PortfolioNote {
  id: string
  title: string
  category: (typeof noteCategories)[number]
  sections: readonly { heading: string; text?: string; items?: readonly string[] }[]
  placeholder?: boolean
}

export const notes: readonly PortfolioNote[] = [
  { id: 'startups', title: 'Startup ideas', category: 'Startup ideas', placeholder: true,
    sections: [{ heading: 'Idea outline', items: ['Problem to explore', 'Questions to research', 'Possible next steps'] }] },
  { id: 'technology', title: 'Technology notes', category: 'Technology', placeholder: true,
    sections: [{ heading: 'Technical notes', items: ['Topic', 'References', 'Open questions'] }] },
  { id: 'finance', title: 'Finance notes', category: 'Finance', placeholder: true,
    sections: [{ heading: 'Finance topics', items: ['Concept to review', 'Examples', 'Further reading'] }] },
  { id: 'learning', title: 'Learning log', category: "Things I'm learning", placeholder: true,
    sections: [{ heading: 'Learning log', items: ['Subject', 'Practice notes', 'What to revisit'] }] },
  { id: 'reflections', title: 'Personal reflections', category: 'Personal reflections', placeholder: true,
    sections: [{ heading: 'Reflection outline', text: 'An outline for future reflection notes.' }] },
]
