import type { RefObject } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { CaseStudyImage } from '../data/projectCaseStudy'
import { caseStudyImageUrl } from '../apps/projectSections'

export default function CaseStudyLightbox({ dialog, image, gallery, onMove }: {
  dialog: RefObject<HTMLDialogElement | null>
  image?: CaseStudyImage
  gallery?: readonly CaseStudyImage[]
  onMove?: (image: CaseStudyImage) => void
}) {
  const index = gallery?.findIndex(({ src }) => src === image?.src) ?? -1
  const previous = index > 0 ? gallery?.[index - 1] : undefined
  const next = index >= 0 ? gallery?.[index + 1] : undefined

  return (
    <dialog
      ref={dialog}
      className="case-study-lightbox"
      aria-label="Enlarged project image"
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}
      onKeyDown={(event) => {
        const target = event.key === 'ArrowLeft' ? previous : event.key === 'ArrowRight' ? next : undefined
        if (target && onMove) { event.preventDefault(); onMove(target) }
      }}
    >
      <div className="case-study-lightbox-panel">
        <button type="button" aria-label="Close enlarged image" onClick={() => dialog.current?.close()}>
          <X size={20} aria-hidden="true" />
        </button>
        {image && (
          <figure>
            <img src={caseStudyImageUrl(image)} alt={image.alt} />
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        )}
        {index >= 0 && onMove && gallery && (
          <div className="case-study-lightbox-controls">
            <button type="button" aria-label="Previous image" aria-disabled={!previous} onClick={() => { if (previous) onMove(previous) }}><ChevronLeft size={18} aria-hidden="true" /></button>
            <span role="status">{index + 1} of {gallery.length}</span>
            <button type="button" aria-label="Next image" aria-disabled={!next} onClick={() => { if (next) onMove(next) }}><ChevronRight size={18} aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </dialog>
  )
}
