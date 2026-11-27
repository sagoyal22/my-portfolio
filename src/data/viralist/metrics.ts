import type { CaseStudyMetric } from '../projectCaseStudy'

interface ViralistMetric extends CaseStudyMetric {
  status: 'pending' | 'approved'
}

export const viralistMetrics: readonly ViralistMetric[] = [
  { value: '400+', label: 'Users', status: 'pending' },
  { value: '20+', label: 'Local business partnerships', status: 'pending' },
  { value: '2', label: 'Co-founders', status: 'pending' },
]
