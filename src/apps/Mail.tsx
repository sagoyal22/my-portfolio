import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Copy, Send, Trash2 } from 'lucide-react'
import { profile } from '../data/profile'
import '../styles/mail.css'

const purposes = [
  ['Job opportunity', 'Job opportunity for Saniya'],
  ['Project collaboration', 'Project collaboration'],
  ['Startup discussion', 'Startup discussion'],
  ['Networking', 'Connecting with Saniya'],
  ['Just saying hello', 'Hello, Saniya!'],
] as const

const draftKey = 'portfolio.mail-draft.v1'
const blankDraft = { purpose: '', subject: '', body: '' }

function readDraft() {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(draftKey) ?? 'null')
    if (raw && typeof raw === 'object' &&
      'purpose' in raw && typeof raw.purpose === 'string' &&
      'subject' in raw && typeof raw.subject === 'string' &&
      'body' in raw && typeof raw.body === 'string') {
      return { purpose: purposes.some(([purpose]) => purpose === raw.purpose) ? raw.purpose : '', subject: raw.subject, body: raw.body }
    }
  } catch {
    // Drafts can still be composed when storage is unavailable.
  }
  return blankDraft
}

export default function Mail() {
  const [draft, setDraft] = useState(readDraft)
  const [feedback, setFeedback] = useState('')
  const recipient = profile.email?.trim()
  const canSend = Boolean(recipient && /^[^\s@,;?&#]+@[^\s@,;?&#]+$/.test(recipient))

  useEffect(() => {
    try {
      if (draft.purpose || draft.subject || draft.body) localStorage.setItem(draftKey, JSON.stringify(draft))
      else localStorage.removeItem(draftKey)
    } catch {
      // Keep the draft in the current window when persistence is unavailable.
    }
  }, [draft])

  function choosePurpose(purpose: string) {
    const previousSuggestion = purposes.find(([label]) => label === draft.purpose)?.[1]
    const nextSuggestion = purposes.find(([label]) => label === purpose)?.[1]
    const subject = !draft.subject || draft.subject === previousSuggestion ? nextSuggestion ?? '' : draft.subject
    setDraft({ ...draft, purpose, subject })
    setFeedback('')
  }

  function send(event: FormEvent) {
    event.preventDefault()
    if (!canSend || !recipient) return
    if (!draft.subject.trim() || !draft.body.trim()) {
      setFeedback('Add a subject and a message before opening your email app.')
      return
    }

    const subject = encodeURIComponent(draft.subject.trim().replace(/[\r\n]+/g, ' '))
    const body = encodeURIComponent(draft.body.replace(/\r\n|\r|\n/g, '\r\n'))
    window.location.href = `mailto:${encodeURIComponent(recipient).replace('%40', '@')}?subject=${subject}&body=${body}`
    setFeedback('Your draft is still here if you need to copy or edit it.')
  }

  async function copy() {
    if (!draft.body.trim() && !draft.subject.trim()) {
      setFeedback('Add a subject or a message to copy.')
      return
    }

    try {
      await navigator.clipboard.writeText([draft.subject && `Subject: ${draft.subject}`, draft.body].filter(Boolean).join('\n\n'))
      setFeedback('Draft copied to the clipboard.')
    } catch {
      setFeedback('Clipboard access is unavailable. You can select and copy the draft manually.')
    }
  }

  return (
    <form className="mail-app" onSubmit={send}>
      <div className="mail-toolbar">
        <button type="submit" disabled={!canSend}><Send size={15} aria-hidden="true" /> Send</button>
        <button type="button" onClick={() => { void copy() }}><Copy size={15} aria-hidden="true" /> Copy message</button>
        <button type="button" onClick={() => { setDraft(blankDraft); setFeedback('Draft cleared.') }}><Trash2 size={15} aria-hidden="true" /> Clear draft</button>
      </div>
      <div className="mail-envelope">
        <label><span>To</span><input value={canSend ? recipient : 'Recipient unavailable'} readOnly /></label>
        <label><span>Purpose</span>
          <select value={draft.purpose} onChange={(event) => choosePurpose(event.target.value)}>
            <option value="">Choose a purpose</option>
            {purposes.map(([purpose]) => <option key={purpose}>{purpose}</option>)}
          </select>
        </label>
        <label><span>Subject</span>
          <input value={draft.subject} onChange={(event) => { setDraft({ ...draft, subject: event.target.value }); setFeedback('') }} />
        </label>
      </div>
      <p className="mail-note" id="mail-note">
        {canSend
          ? 'Send opens this draft in your email app. You send it from there.'
          : 'An email address hasn’t been configured yet. You can still write, keep or copy a draft.'}
      </p>
      <textarea
        aria-label="Message"
        aria-describedby="mail-note"
        placeholder="Write your message…"
        value={draft.body}
        onChange={(event) => { setDraft({ ...draft, body: event.target.value }); setFeedback('') }}
      />
      <p className="mail-feedback" role="status">{feedback}</p>
    </form>
  )
}
