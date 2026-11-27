import { useState } from 'react'
import type { FormEvent } from 'react'
import { ChevronLeft, ChevronRight, Code, ExternalLink, Globe, Home, Search } from 'lucide-react'
import { bookmarkCategories, bookmarks, webAddress, type Bookmark, type BookmarkCategory } from '../data/bookmarks'
import { searchable } from '../data/search'
import '../styles/safari.css'

type View = { kind: 'start' } | { kind: 'category'; category: BookmarkCategory } | { kind: 'search'; query: string }

function BookmarkLinks({ items }: { items: readonly Bookmark[] }) {
  return (
    <ul className="safari-bookmarks">
      {items.map(({ label, url }) => {
        const host = new URL(url).hostname
        const Icon = host === 'github.com' ? Code : Globe
        return (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              <span className="safari-site-icon"><Icon size={23} aria-hidden="true" /></span>
              <span><strong>{label}</strong><small>{host}</small></span>
              <ExternalLink className="safari-external" size={13} aria-label="Opens in a new tab" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default function Safari() {
  const [{ history, index }, setNavigation] = useState<{ history: View[]; index: number }>({
    history: [{ kind: 'start' }],
    index: 0,
  })
  const [address, setAddress] = useState('')
  const [feedback, setFeedback] = useState('')
  const view = history[index]
  const term = searchable(address.trim())
  const matching = bookmarks.filter(({ label, url, category }) =>
    [label, url, category].some((value) => searchable(value).includes(term)),
  )
  const visible = view.kind === 'category' && !term
    ? matching.filter(({ category }) => category === view.category)
    : matching

  function navigate(next: View) {
    setNavigation(({ history, index }) => ({
      history: [...history.slice(0, index + 1), next],
      index: index + 1,
    }))
    setAddress(next.kind === 'search' ? next.query : '')
    setFeedback('')
  }

  function move(offset: number) {
    const next = index + offset
    if (!history[next]) return
    const destination = history[next]
    setNavigation({ history, index: next })
    setAddress(destination.kind === 'search' ? destination.query : '')
    setFeedback('')
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const input = address.trim()
    if (!input) return

    const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(input)
    const isDomain = /^(?:[a-z\d-]+\.)+[a-z]{2,}(?::\d+)?(?:[/?#]|$)/i.test(input) && !/\s/.test(input)
    if (hasScheme || isDomain) {
      const url = webAddress(isDomain ? `https://${input}` : input)
      if (!url) {
        setFeedback('Enter a valid HTTP or HTTPS address.')
        return
      }

      window.open(url.href, '_blank', 'noopener,noreferrer')
      setFeedback('External websites open in a new tab.')
      return
    }

    navigate({ kind: 'search', query: input })
  }

  return (
    <div className="safari-app">
      <form className="safari-toolbar" onSubmit={submit}>
        <div className="safari-navigation">
          <button type="button" aria-label="Back" disabled={index === 0} onClick={() => move(-1)}><ChevronLeft size={18} /></button>
          <button type="button" aria-label="Forward" disabled={index === history.length - 1} onClick={() => move(1)}><ChevronRight size={18} /></button>
          <button type="button" aria-label="Start page" onClick={() => navigate({ kind: 'start' })}><Home size={16} /></button>
        </div>
        <label className="safari-address">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search bookmarks or enter an address"
            placeholder="Search bookmarks or enter an address"
            value={address}
            onChange={(event) => { setAddress(event.target.value); setFeedback('') }}
          />
        </label>
        <button className="safari-go" type="submit">Go</button>
      </form>
      <div className="safari-page">
        {feedback && <p className="safari-feedback" role="status">{feedback}</p>}
        <nav className="safari-categories" aria-label="Bookmark categories">
          {bookmarkCategories.map((category) => (
            <button
              key={category}
              type="button"
              aria-current={view.kind === 'category' && view.category === category && !term ? 'page' : undefined}
              onClick={() => navigate({ kind: 'category', category })}
            >
              {category}
            </button>
          ))}
        </nav>
        {view.kind === 'start' && !term ? (
          <>
            <section><h2>Favorites</h2><BookmarkLinks items={bookmarks.filter(({ favorite }) => favorite)} /></section>
            <section><h2>Featured project websites</h2><BookmarkLinks items={bookmarks.filter(({ favorite, category }) => favorite && category === "Things I've built")} /></section>
          </>
        ) : (
          <section>
            <h2>{term || view.kind !== 'category' ? 'Bookmark results' : view.category}</h2>
            {visible.length ? <BookmarkLinks items={visible} /> : (
              <p className="safari-empty" role="status">{term ? 'No bookmarks match this search.' : 'No verified links have been added in this category.'}</p>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
