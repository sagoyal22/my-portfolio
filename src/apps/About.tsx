import { UserRound } from 'lucide-react'
import { profile } from '../data/profile'
import '../styles/about.css'

export default function About() {
  const { name, education, professionalInterests, technicalSkills, personalInterests, links, photo } = profile

  return (
    <article className="about-app">
      <header className="about-intro">
        {photo ? <img className="about-avatar" src={photo.src} alt={photo.alt} /> : (
          <div className="about-avatar" role="img" aria-label="Profile photo placeholder">
            <UserRound size={39} strokeWidth={1.4} aria-hidden="true" />
          </div>
        )}
        <h1>{name}</h1>
        <p>I study {education.fields.join(' and ')} at {education.university}.</p>
      </header>

      <div className="about-sections">
        <section>
          <h2>Education</h2>
          <p>{education.university}</p>
          <p>{education.fields.join(' and ')}</p>
          <p>Expected graduation · {education.expectedGraduation}</p>
        </section>
        <section>
          <h2>Professional interests</h2>
          <ul className="about-tags">
            {professionalInterests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
        </section>
        <section>
          <h2>Technical skills</h2>
          <p>{technicalSkills.join(', ') || 'Skills to be added.'}</p>
        </section>
        <section>
          <h2>Personal interests</h2>
          <p>{personalInterests.join(', ') || 'Personal interests to be added.'}</p>
        </section>
        <section>
          <h2>Professional links</h2>
          {links.length ? (
            <ul className="about-links">
              {links.map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}
            </ul>
          ) : <p>Links to be added.</p>}
        </section>
      </div>
    </article>
  )
}
