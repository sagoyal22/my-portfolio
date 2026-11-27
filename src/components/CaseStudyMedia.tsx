import { useState } from 'react'
import { Expand } from 'lucide-react'
import { caseStudyImageUrl } from '../apps/projectSections'
import type { CaseStudyImage, MediaLayout } from '../data/projectCaseStudy'

export function CaseStudyImageFigure({ image, onEnlarge, eager }: {
  image: CaseStudyImage
  onEnlarge: (image: CaseStudyImage) => void
  eager?: boolean
}) {
  const [failedSrc, setFailedSrc] = useState<string>()

  return (
    <figure className="case-study-figure">
      {failedSrc === image.src ? <p>Image unavailable.</p> : (
        <button type="button" className="case-study-image-button" onClick={() => onEnlarge(image)} aria-label={`Enlarge image: ${image.alt || image.caption || 'Project image'}`}>
          <img src={caseStudyImageUrl(image)} alt={image.alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailedSrc(image.src)} />
          <span aria-hidden="true"><Expand size={16} /></span>
        </button>
      )}
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  )
}

export function CaseStudyGallery({ images, layout, onEnlarge }: {
  images: readonly CaseStudyImage[]
  layout: MediaLayout
  onEnlarge: (image: CaseStudyImage) => void
}) {
  return (
    <div className="case-study-gallery" data-layout={layout}>
      {images.map((image, index) => <CaseStudyImageFigure key={`${image.src}-${index}`} image={image} onEnlarge={onEnlarge} />)}
    </div>
  )
}
