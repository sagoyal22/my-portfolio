import { useId, useRef, useState } from 'react'
import CaseStudyLightbox from '../components/CaseStudyLightbox'
import { CaseStudyImageFigure } from '../components/CaseStudyMedia'
import CaseStudySections from '../components/CaseStudySections'
import type { CaseStudyImage } from '../data/projectCaseStudy'
import type { Project } from '../data/projects'
import ViralistCaseStudy from './ViralistCaseStudy'
import { jumpToCaseStudyHeading, projectSections, sectionTitle } from './projectSections'
import '../styles/project-details.css'

function ProjectMetadata({ project }: { project: Project }) {
  const { status, categories, caseStudy } = project
  const knownStatus = status && status !== 'Unspecified'
  if (!knownStatus && !categories.length && !caseStudy?.role) return null

  return (
    <dl className="case-study-metadata">
      {knownStatus && <div><dt>Development status</dt><dd>{status}</dd></div>}
      {caseStudy?.role && <div><dt>My role</dt><dd>{caseStudy.role}</dd></div>}
      {categories.length > 0 && <div><dt>Categories</dt><dd>{categories.join(', ')}</dd></div>}
    </dl>
  )
}

function ProjectHero({ project, onEnlarge }: { project: Project; onEnlarge: (image: CaseStudyImage) => void }) {
  const { hero, subtitle } = project.caseStudy ?? {}
  return (
    <header className="case-study-hero" data-layout={hero?.layout ?? 'editorial'} data-has-image={Boolean(hero?.image)}>
      <div className="case-study-intro">
        <h1>{project.name}</h1>
        {subtitle && <p className="case-study-subtitle">{subtitle}</p>}
        <p className="case-study-summary">{project.description}</p>
        <ProjectMetadata project={project} />
      </div>
      {hero?.image && <CaseStudyImageFigure image={hero.image} onEnlarge={onEnlarge} eager />}
    </header>
  )
}

const presentations = { viralist: ViralistCaseStudy }

export default function ProjectDetails({ project }: { project: Project }) {
  const presentation = project.caseStudy?.presentation
  const CaseStudy = presentation ? presentations[presentation] : StandardProjectDetails
  return <CaseStudy project={project} />
}

function StandardProjectDetails({ project }: { project: Project }) {
  const namespace = useId()
  const article = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [enlarged, setEnlarged] = useState<CaseStudyImage>()
  const sections = projectSections(project)

  function enlarge(image: CaseStudyImage) {
    setEnlarged(image)
    dialog.current?.showModal()
  }

  function jumpTo(index: number) {
    jumpToCaseStudyHeading(article.current, document.getElementById(`${namespace}-section-${index}`))
  }

  return (
    <article ref={article} className="project-details" data-palette={project.caseStudy?.palette ?? 'ink'}>
      <ProjectHero project={project} onEnlarge={enlarge} />
      <div className="case-study-body">
        {sections.length > 1 && (
          <nav className="case-study-nav" aria-label="Case study sections">
            {sections.map((section, index) => (
              <button key={section.id} type="button" onClick={() => jumpTo(index)}>{sectionTitle(section)}</button>
            ))}
          </nav>
        )}
        {sections.map((section, index) => {
          const headingId = `${namespace}-section-${index}`
          return (
            <section className="case-study-section" data-featured={Boolean(section.featured)} key={section.id} aria-labelledby={headingId}>
              <h2 id={headingId} tabIndex={-1}>{sectionTitle(section)}</h2>
              <CaseStudySections section={section} project={project} onEnlarge={enlarge} />
            </section>
          )
        })}
      </div>

      <CaseStudyLightbox dialog={dialog} image={enlarged} />
    </article>
  )
}
