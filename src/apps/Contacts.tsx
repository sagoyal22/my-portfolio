import { useState } from 'react'
import { profile } from '../data/profile'
import ProfilePortrait from '../components/ProfilePortrait'
import '../styles/dock-apps.css'

export default function Contacts({ onOpenMail, onOpenResume }: {
  onOpenMail: () => void
  onOpenResume: () => void
}) {
  const [status, setStatus] = useState('')
  const { education, email, links, name, professionalInterests } = profile

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value)
      setStatus(`${label} copied.`)
    } catch {
      setStatus('Clipboard access is unavailable. Select the contact information to copy it manually.')
    }
  }

  function copyCard() {
    const card = [
      name, education.university, education.fields.join(' and '),
      `Expected graduation: ${education.expectedGraduation}`,
      `Professional interests: ${professionalInterests.join(', ')}`,
      ...(email ? [email] : []),
      ...links.map(({ label, url }) => `${label}: ${url}`),
    ]
    void copy(card.join('\n'), 'Contact card')
  }

  return (
    <div className="dock-app contacts-app">
      <header className="dock-app-hero contact-hero">
        <ProfilePortrait />
        <div><h2>{name}</h2><p>{education.university}</p></div>
      </header>
      <div className="dock-app-body contact-fields">
        <section>
          <h3>Education</h3>
          <p>{education.fields.join(' and ')}</p>
          <p>Expected graduation · {education.expectedGraduation}</p>
        </section>
        <section>
          <h3>Professional interests</h3>
          <p>{professionalInterests.join(', ')}</p>
        </section>
        {email && (
          <section>
            <h3>Email</h3>
            <p>{email}</p>
            <button type="button" onClick={() => { void copy(email, 'Email address') }}>Copy email</button>
          </section>
        )}
        {links.map(({ label, url }) => (
          <section key={url}>
            <h3>{label}</h3>
            <a href={url} target="_blank" rel="noopener noreferrer">{url}</a>
            <button type="button" onClick={() => { void copy(url, label) }}>Copy {label}</button>
          </section>
        ))}
        <div className="dock-app-actions">
          <button type="button" onClick={copyCard}>Copy contact card</button>
          <button type="button" onClick={onOpenMail}>Open Mail</button>
          <button type="button" onClick={onOpenResume}>Open Résumé</button>
        </div>
        <p role="status">{status}</p>
      </div>
    </div>
  )
}
