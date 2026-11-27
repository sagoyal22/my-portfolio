import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import CaseStudyLightbox from '../components/CaseStudyLightbox'
import { CaseStudyImageFigure } from '../components/CaseStudyMedia'
import PartnerCarousel from '../components/PartnerCarousel'
import { publicAsset } from '../data/mediaAssets'
import type { CaseStudyImage } from '../data/projectCaseStudy'
import type { Project } from '../data/projects'
import { viralist, viralistMedia, viralistProduct } from '../data/viralist/content'
import { viralistMetrics } from '../data/viralist/metrics'
import { viralistPartners } from '../data/viralist/partners'
import { jumpToCaseStudyHeading } from './projectSections'
import '../styles/viralist.css'

const productGallery = viralistProduct.map(({ image }) => image)
const sections = [
  ['problem', 'Problem'], ['solution', 'Solution'], ['product', 'Product'], ['business', 'Business'],
  ['engineering', 'Engineering'], ['contributions', 'Contributions'], ['lessons', 'Lessons'],
] as const

function BrandImage({ file, alt, eager = false }: { file: string; alt: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)

  return !failed && <img src={publicAsset(file)} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

function BrandLinks({ website }: { website?: string }) {
  return (
    <div className="viralist-links">
      {website && <a href={website} target="_blank" rel="noopener noreferrer">Visit Website <ArrowUpRight size={16} aria-hidden="true" /></a>}
      <a href={viralist.instagram} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
  )
}

function StorySection({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section className={`viralist-story viralist-${id}`} aria-labelledby={`viralist-${id}-title`}>
      <div className="viralist-inner">
        <p className="viralist-eyebrow">{label}</p>
        <h2 id={`viralist-${id}-title`} tabIndex={-1}>{title}</h2>
        {children}
      </div>
    </section>
  )
}

function Bullets({ items }: { items: readonly string[] }) {
  return <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

export default function ViralistCaseStudy({ project }: { project: Project }) {
  const article = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [image, setImage] = useState<CaseStudyImage>()
  const partners = viralistPartners.filter(({ status }) => status === 'confirmed')
  const metrics = viralistMetrics.filter(({ status }) => status === 'approved')

  function enlarge(imageToShow: CaseStudyImage) {
    setImage(imageToShow)
    dialog.current?.showModal()
  }

  function jumpTo(id: string) {
    const heading = article.current?.querySelector<HTMLElement>(`#viralist-${id}-title`)
    jumpToCaseStudyHeading(article.current, heading)
  }

  return (
    <article className="project-details viralist-study" ref={article}>
      <header className="viralist-hero">
        <div className="viralist-inner viralist-hero-layout">
          <div className="viralist-hero-copy">
            <div className="viralist-brand-mark"><BrandImage file={viralistMedia.logo} alt="" eager /></div>
            <p className="viralist-eyebrow">Startup / Entrepreneurship / Software Engineering</p>
            <h1>{project.name}.</h1>
            <p className="viralist-tagline">Post what you love.<br /><span>Get rewarded.</span></p>
            <p>{viralist.description}</p>
            <p className="viralist-role">{viralist.role}</p>
            <BrandLinks website={project.liveUrl} />
          </div>
          {viralistMedia.heroArtwork && (
            <div className="viralist-hero-media">
              <BrandImage file={viralistMedia.heroArtwork.src} alt={viralistMedia.heroArtwork.alt} eager />
            </div>
          )}
        </div>
      </header>

      {partners.length > 0 && <PartnerCarousel partners={partners} />}
      {metrics.length > 0 && (
        <section className="viralist-impact viralist-inner" aria-labelledby="viralist-impact-title">
          <h2 id="viralist-impact-title">Business impact</h2>
          <dl>{metrics.map(({ label, value, context }) => <div key={label}><dt>{label}</dt><dd>{value}</dd>{context && <dd className="viralist-metric-context">{context}</dd>}</div>)}</dl>
        </section>
      )}

      <section className="viralist-meta viralist-inner" aria-label="Project information">
        <dl>{viralist.metadata.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <nav className="viralist-navigation" aria-label="Viralist case study sections">
          {sections.map(([id, label]) => <button key={id} type="button" onClick={() => jumpTo(id)}>{label}</button>)}
        </nav>
      </section>

      <StorySection id="problem" label="01 / The problem" title={viralist.problem.title}>
        {viralist.problem.paragraphs.map((paragraph) => <p className="viralist-prose" key={paragraph}>{paragraph}</p>)}
      </StorySection>

      <StorySection id="solution" label="02 / The solution" title={viralist.solution.title}>
        <p className="viralist-prose">{viralist.solution.description}</p>
        <p className="viralist-emphasis">{viralist.solution.line}</p>
        <div className="viralist-market">
          <h3>One marketplace. Two sides.</h3>
          <div className="viralist-market-sides">
            {viralist.marketplace.map(({ title, items }) => <div key={title}><h4>{title}</h4><Bullets items={items} /></div>)}
          </div>
        </div>
      </StorySection>

      <StorySection id="product" label="03 / The product" title="From discovering to earning.">
        <p className="viralist-product-note">Promotional product visuals. On-screen counts and offers are illustrative and don’t describe reported results or current availability.</p>
        <div className="viralist-product-grid">
          {viralistProduct.map(({ image, displaySrc, title, description }) => (
            <section className="viralist-feature" key={image.src}>
              <CaseStudyImageFigure image={{ src: displaySrc, alt: image.alt }} onEnlarge={() => enlarge(image)} />
              <h3>{title}</h3>
              <p>{description}</p>
              {image.caption && <p className="viralist-feature-note">{image.caption}</p>}
            </section>
          ))}
        </div>
      </StorySection>

      <StorySection id="business" label="04 / Building a business" title="Beyond the code.">
        <p className="viralist-prose">{viralist.growth.intro}</p>
        <div className="viralist-growth" data-has-photo={Boolean(viralistMedia.businessArtwork)}>
          <dl>{viralist.growth.areas.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
          {viralistMedia.businessArtwork && <CaseStudyImageFigure image={viralistMedia.businessArtwork} onEnlarge={enlarge} />}
        </div>
      </StorySection>

      <StorySection id="engineering" label="05 / The engineering" title="Built from the ground up.">
        <dl className="viralist-stack">
          {viralist.stack.map(({ title, tools }) => <div key={title}><dt>{title}</dt><dd><ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></dd></div>)}
        </dl>
      </StorySection>

      <StorySection id="contributions" label="06 / My contributions" title="Wearing more than one hat.">
        <ol className="viralist-contribution-list">
          {viralist.contributions.map(({ title, items }, index) => (
            <li key={title}><span aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><Bullets items={items} /></div></li>
          ))}
        </ol>
      </StorySection>

      <StorySection id="lessons" label="07 / The founder journey" title="What building a startup taught me.">
        {viralist.reflection.map((paragraph) => <p className="viralist-prose" key={paragraph}>{paragraph}</p>)}
        <blockquote>{viralist.closing}</blockquote>
      </StorySection>

      <footer className="viralist-footer">
        <div className="viralist-inner">
          <BrandImage file={viralistMedia.poster} alt="Viralist brand poster with its storefront pin mark" />
          <h2>Post what you love.<br /><span>Get rewarded.</span></h2>
          <p>{viralist.description}</p>
          <BrandLinks website={project.liveUrl} />
        </div>
      </footer>

      <CaseStudyLightbox dialog={dialog} image={image} gallery={productGallery} onMove={setImage} />
    </article>
  )
}
