import { useEffect, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import ReadmeMarkdown from '../components/ReadmeMarkdown'
import { fetchReadme, type GitHubRepository, type ReadmePreview } from '../services/github'
import '../styles/repository-details.css'

type ReadmeStatus =
  | { kind: 'loading' }
  | { kind: 'loaded'; preview: ReadmePreview | null }
  | { kind: 'error'; message: string }

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' })

function RepositoryReadme({ repository }: { repository: GitHubRepository }) {
  const [state, setState] = useState<ReadmeStatus>({ kind: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    void Promise.resolve()
      .then(() => fetchReadme(repository, controller.signal))
      .then((preview) => { if (!controller.signal.aborted) setState({ kind: 'loaded', preview }) })
      .catch((failure: unknown) => {
        if (!controller.signal.aborted) setState({
          kind: 'error',
          message: failure instanceof Error ? failure.message : 'The README could not be loaded.',
        })
      })
    return () => controller.abort()
  }, [repository, attempt])

  return (
    <section>
      <h2>README</h2>
      {state.kind === 'loading' && <p role="status">Loading README…</p>}
      {state.kind === 'error' && (
        <>
          <p role="status">{state.message}</p>
          <button type="button" onClick={() => { setState({ kind: 'loading' }); setAttempt((value) => value + 1) }}>Retry README</button>
        </>
      )}
      {state.kind === 'loaded' && (state.preview?.markdown.trim() ? (
        <>
          <ReadmeMarkdown markdown={state.preview.markdown} base={state.preview.url} />
          {state.preview.truncated && <p>Preview shortened. <a href={state.preview.url} target="_blank" rel="noopener noreferrer">Read the full README on GitHub</a>.</p>}
        </>
      ) : <p>No README content is available.</p>)}
    </section>
  )
}

export default function RepositoryDetails({ repository }: { repository: GitHubRepository }) {
  return (
    <article className="repository-details">
      <header>
        <p>{repository.fullName}</p>
        <h1>{repository.name}</h1>
        {repository.description && <p>{repository.description}</p>}
        <div className="repository-links">
          <a href={repository.url} target="_blank" rel="noopener noreferrer">View on GitHub <ExternalLink size={14} aria-hidden="true" /></a>
          {repository.homepage && <a href={repository.homepage} target="_blank" rel="noopener noreferrer">Live website <ExternalLink size={14} aria-hidden="true" /></a>}
        </div>
      </header>
      <dl className="repository-metadata">
        {repository.language && <div><dt>Primary language</dt><dd>{repository.language}</dd></div>}
        <div><dt>Created</dt><dd><time dateTime={repository.createdAt}>{dateFormat.format(new Date(repository.createdAt))}</time></dd></div>
        <div><dt>Updated</dt><dd><time dateTime={repository.updatedAt}>{dateFormat.format(new Date(repository.updatedAt))}</time></dd></div>
        <div><dt>Stars</dt><dd>{repository.stars.toLocaleString()}</dd></div>
        <div><dt>Forks</dt><dd>{repository.forks.toLocaleString()}</dd></div>
        <div><dt>Type</dt><dd>{repository.fork ? 'Fork' : 'Original'}{repository.archived ? ' · Archived' : ''}</dd></div>
      </dl>
      {repository.topics.length > 0 && <section><h2>Topics</h2><ul className="repository-topics">{repository.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul></section>}
      <RepositoryReadme key={`${repository.id}:${repository.updatedAt}`} repository={repository} />
    </article>
  )
}
