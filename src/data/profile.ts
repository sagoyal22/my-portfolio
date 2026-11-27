interface Profile {
  name: string
  education: {
    university: string
    fields: readonly string[]
    expectedGraduation: string
  }
  professionalInterests: readonly string[]
  technicalSkills: readonly string[]
  personalInterests: readonly string[]
  links: readonly { label: string; url: string }[]
  email?: string
  schedulingUrl?: string
  photo?: { src: string; alt: string }
}

export const profile: Profile = {
  name: 'Saniya Goyal',
  education: {
    university: 'University of Wisconsin–Madison',
    fields: ['Computer Science', 'Personal Finance'],
    expectedGraduation: 'May 2027',
  },
  professionalInterests: ['Software engineering', 'Finance', 'Artificial intelligence', 'Entrepreneurship'],
  technicalSkills: [],
  personalInterests: [],
  links: [{ label: 'GitHub', url: 'https://github.com/sagoyal22' }],
}
