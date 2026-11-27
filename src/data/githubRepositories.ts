export const githubUsername = 'sagoyal22'

/** Exact, case-insensitive GitHub full names. Add portfolio-specific exclusions here. */
export const repositoryExclusions: Readonly<Record<string, string>> = {
  'sagoyal22/DueDilly': 'Curated DueDilly case study',
  'sagoyal22/financial-data-engineering-pipeline': 'Curated Data Engineering case study',
}

const excludedNames = new Set(Object.keys(repositoryExclusions).map((name) => name.toLowerCase()))

export function isRepositoryExcluded(fullName: string) {
  return excludedNames.has(fullName.toLowerCase())
}

export function repositoryWindowId(id: number) {
  return `github-repo-${id}`
}
