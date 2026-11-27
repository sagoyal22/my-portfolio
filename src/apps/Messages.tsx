import { useEffect, useId, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { Heart, Minus, Plus, Star } from 'lucide-react'
import { messages, type FAQ } from '../data/messages'
import '../styles/messages.css'

const typingDuration = 520
const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function revealReply(viewport: HTMLDivElement | null, content: HTMLDivElement | null) {
  if (!viewport || !content || viewport.clientHeight === 0) return

  const visible = viewport.getBoundingClientRect()
  const bounds = content.getBoundingClientRect()
  const padding = 12
  const delta = Math.min(bounds.bottom - visible.bottom + padding, bounds.top - visible.top - padding)
  if (delta > 0) {
    viewport.scrollBy({ top: delta, behavior: window.matchMedia(reducedMotionQuery).matches ? 'instant' : 'smooth' })
  }
}

function Exchange({ faq, conversation }: { faq: FAQ; conversation: RefObject<HTMLDivElement | null> }) {
  const replyId = useId()
  const replyContent = useRef<HTMLDivElement>(null)
  const [reply, setReply] = useState({ expanded: false, answered: false })
  const { expanded, answered } = reply
  const Reaction = faq.reaction === 'heart' ? Heart : Star

  useEffect(() => {
    if (!reply.expanded || reply.answered) return

    const timer = window.setTimeout(() => {
      setReply((current) => current === reply ? { ...current, answered: true } : current)
    }, typingDuration)

    return () => window.clearTimeout(timer)
  }, [reply])

  useEffect(() => {
    if (expanded && answered) revealReply(conversation.current, replyContent.current)
  }, [expanded, answered, conversation])

  function toggleReply() {
    const reducedMotion = window.matchMedia(reducedMotionQuery).matches
    setReply((current) => current.expanded
      ? { ...current, expanded: false }
      : { expanded: true, answered: reducedMotion })
  }

  return (
    <li className="messages-exchange">
      <button
        type="button"
        className="messages-question"
        aria-expanded={expanded}
        aria-controls={replyId}
        onClick={toggleReply}
      >
        <span className="messages-question-bubble">
          {faq.question}
          {faq.reaction && (
            <span className={`messages-reaction messages-reaction--${faq.reaction}`} aria-hidden="true">
              <Reaction size={13} fill="currentColor" />
            </span>
          )}
        </span>
        <span className="messages-toggle" aria-hidden="true">
          {expanded ? <Minus size={15} /> : <Plus size={15} />}
        </span>
      </button>

      <div
        id={replyId}
        className="messages-reply"
        data-expanded={expanded}
        aria-hidden={!expanded}
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget && event.propertyName === 'grid-template-rows' && expanded) {
            revealReply(conversation.current, replyContent.current)
          }
        }}
      >
        <div className="messages-reply-clip">
          <div className="messages-reply-content" ref={replyContent} role="status">
            {answered ? (
              <>
                <p className="messages-answer">{faq.answer}</p>
                <span className="messages-delivered" aria-hidden="true">Delivered</span>
              </>
            ) : (
              <span className="messages-typing">
                <span className="messages-visually-hidden">Saniya is typing</span>
                <span aria-hidden="true" />
                <span aria-hidden="true" />
                <span aria-hidden="true" />
              </span>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

export default function Messages({ onOpenContact }: { onOpenContact: () => void }) {
  const conversation = useRef<HTMLDivElement>(null)
  const [openedAt] = useState(() => new Date())

  return (
    <div className="messages-app">
      <header className="messages-header">
        <h2>A conversation with Saniya</h2>
        <p>Ask me anything (well, almost).</p>
      </header>

      <div className="messages-conversation" ref={conversation}>
        <p className="messages-timestamp">
          <time dateTime={openedAt.toISOString()}>
            {openedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
          </time>
        </p>
        <ul className="messages-thread" aria-label="Frequently asked questions">
          {messages.map((faq) => <Exchange key={faq.id} faq={faq} conversation={conversation} />)}
        </ul>
        <div className="messages-contact">
          <button type="button" onClick={onOpenContact}>Get in touch</button>
        </div>
      </div>
    </div>
  )
}
