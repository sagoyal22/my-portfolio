import { useState } from 'react'
import { CalendarDays } from 'lucide-react'
import { profile } from '../data/profile'
import { webAddress } from '../data/bookmarks'
import ProfilePortrait from '../components/ProfilePortrait'
import '../styles/dock-apps.css'

const topics = [
  { name: 'Professional networking', prompt: 'Introduce yourself and share what you’d like to discuss.' },
  { name: 'Project collaboration', prompt: 'Share a little about your project and the kind of collaboration you have in mind.' },
  { name: 'Startup discussions', prompt: 'Share the idea or startup topic you’d like to discuss.' },
]

export default function FaceTime({ onOpenMail }: { onOpenMail: () => void }) {
  const [topic, setTopic] = useState(topics[0])
  const schedulingUrl = profile.schedulingUrl ? webAddress(profile.schedulingUrl) : undefined

  return (
    <div className="dock-app facetime-app">
      <header className="dock-app-hero">
        <ProfilePortrait />
        <h2>Let’s talk</h2>
        <p>Hi, I’m {profile.name.split(' ')[0]}. Pick a topic for a conversation.</p>
      </header>
      <div className="dock-app-body">
        <div className="dock-app-actions" role="group" aria-label="Conversation topic">
          {topics.map((item) => (
            <button key={item.name} type="button" aria-pressed={topic === item} onClick={() => setTopic(item)}>{item.name}</button>
          ))}
        </div>
        <p className="facetime-prompt">{topic.prompt}</p>
        {schedulingUrl ? (
          <a className="dock-app-action" href={schedulingUrl.href} target="_blank" rel="noopener noreferrer">
            <CalendarDays size={15} aria-hidden="true" /> Book a conversation
          </a>
        ) : <button type="button" onClick={onOpenMail}>Continue in Mail</button>}
      </div>
    </div>
  )
}
