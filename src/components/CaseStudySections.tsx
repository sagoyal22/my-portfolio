import { ExternalLink } from 'lucide-react'
import { webAddress } from '../data/bookmarks'
import { publicAsset } from '../data/mediaAssets'
import type { CaseStudyImage, CaseStudyLink, CaseStudySection } from '../data/projectCaseStudy'
import type { Project } from '../data/projects'
import { projectDemos } from '../apps/projectDemos'
import { CaseStudyGallery } from './CaseStudyMedia'

function ProjectLink({ link }: { link: CaseStudyLink }) {
  const url = webAddress(link.url)
  return url ? (
    <a className="case-study-link" href={url.href} target="_blank" rel="noopener noreferrer">
      {link.label} <ExternalLink size={14} aria-hidden="true" />
    </a>
  ) : null
}

function Prose({ paragraphs, bullets }: { paragraphs?: readonly string[]; bullets?: readonly string[] }) {
  return (
    <div className="case-study-prose">
      {paragraphs?.filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      {bullets?.some(Boolean) && <ul>{bullets.filter(Boolean).map((bullet, index) => <li key={index}>{bullet}</li>)}</ul>}
    </div>
  )
}

export default function CaseStudySections({ section, project, onEnlarge }: {
  section: CaseStudySection
  project: Project
  onEnlarge: (image: CaseStudyImage) => void
}) {
  const mediaLayout = project.caseStudy?.mediaLayout ?? 'grid'

  switch (section.kind) {
    case 'prose':
      return <Prose paragraphs={section.paragraphs} bullets={section.bullets} />
    case 'metrics':
      return (
        <dl className="case-study-metrics">
          {section.items.map(({ value, label, context, source }, index) => (
            <div key={index}>
              <dt>{label}</dt>
              <dd><strong>{value}</strong>{context && <p>{context}</p>}{source && <ProjectLink link={source} />}</dd>
            </div>
          ))}
        </dl>
      )
    case 'gallery':
      return <CaseStudyGallery images={section.images} layout={section.layout ?? mediaLayout} onEnlarge={onEnlarge} />
    case 'architecture':
      return (
        <>
          {section.paragraphs?.some(Boolean) && <Prose paragraphs={section.paragraphs} />}
          {section.diagrams.length > 0 && <CaseStudyGallery images={section.diagrams} layout={section.layout ?? mediaLayout} onEnlarge={onEnlarge} />}
        </>
      )
    case 'technologies':
      return <ul className="case-study-tags">{section.tags.filter(Boolean).map((tag, index) => <li key={index}>{tag}</li>)}</ul>
    case 'timeline':
      return (
        <ol className="case-study-timeline">
          {section.milestones.map(({ period, title, description }, index) => (
            <li key={index}><span>{period}</span><div><h3>{title}</h3>{description && <p>{description}</p>}</div></li>
          ))}
        </ol>
      )
    case 'links':
      return <div className="project-links">{section.links.map((link, index) => <ProjectLink key={index} link={link} />)}</div>
    case 'videos':
      return (
        <div className="case-study-videos">
          {section.videos.map((video, index) => {
            if (video.kind === 'local' ? !video.file : !webAddress(video.url)) return null

            return (
              <article key={index}>
                <h3>{video.title}</h3>
                {video.description && <p>{video.description}</p>}
                {video.kind === 'local' ? (
                  <video controls playsInline preload="metadata" aria-label={video.title} src={publicAsset(video.file)} poster={video.poster ? publicAsset(video.poster) : undefined}>
                    {video.captions && <track kind="captions" src={publicAsset(video.captions)} srcLang="en" label="English" />}
                  </video>
                ) : <ProjectLink link={{ label: 'Watch demonstration', url: video.url }} />}
              </article>
            )
          })}
        </div>
      )
    case 'interactive': {
      const Demo = projectDemos[section.demoId]
      return Demo ? (
        <div className="case-study-demo">
          {section.description && <p>{section.description}</p>}
          <Demo project={project} />
        </div>
      ) : null
    }
  }
}
