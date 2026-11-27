import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { publicAsset } from '../data/mediaAssets'
import { webAddress } from '../data/bookmarks'
import type { ViralistPartner } from '../data/viralist/partners'

function PartnerMark({ partner }: { partner: ViralistPartner }) {
  const [failed, setFailed] = useState(false)

  return partner.logo && !failed
    ? <img src={publicAsset(`projects/viralist/partners/${partner.logo}`)} alt={partner.name} loading="lazy" onError={() => setFailed(true)} />
    : <span>{partner.name}</span>
}

export default function PartnerCarousel({ partners }: { partners: readonly ViralistPartner[] }) {
  const viewport = useRef<HTMLDivElement>(null)
  const originals = useRef<HTMLUListElement>(null)
  const [paused, setPaused] = useState(false)
  const [canLoop, setCanLoop] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setReduced(preference.matches)
    preference.addEventListener('change', change)
    return () => preference.removeEventListener('change', change)
  }, [])

  useEffect(() => {
    const element = viewport.current
    const group = originals.current
    if (!element || !group) return
    const resize = new ResizeObserver(() => setCanLoop(group.offsetWidth > element.clientWidth))
    resize.observe(element)
    resize.observe(group)
    return () => resize.disconnect()
  }, [])

  useEffect(() => {
    const element = viewport.current
    const group = originals.current
    if (!canLoop || paused || reduced || !element || !group) return

    let frame: number
    let previousTime = 0
    let offset = element.scrollLeft
    function tick(time: number) {
      if (!element || !group) return
      const width = group.offsetWidth
      if (element.clientWidth > 0 && width > element.clientWidth &&
          !element.matches(':hover, :focus-within')) {
        if (Math.abs(offset - element.scrollLeft) > 1) offset = element.scrollLeft
        offset = (offset + Math.min(50, time - previousTime) * 0.035) % width
        element.scrollLeft = offset
      } else {
        offset = element.scrollLeft
      }
      previousTime = time
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [canLoop, paused, reduced])

  return (
    <section className="viralist-partners" aria-labelledby="viralist-partner-title">
      <div className="viralist-inner viralist-partner-heading">
        <div><h2 id="viralist-partner-title">Built with local businesses in Madison, WI.</h2><p>Historical partnerships</p></div>
        {canLoop && !reduced && (
          <button className="viralist-outline-button" type="button" onClick={() => setPaused(!paused)}>
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            {paused ? 'Resume carousel' : 'Pause carousel'}
          </button>
        )}
      </div>
      <div className="viralist-partner-mask">
        <div
          className="viralist-partner-track"
          ref={viewport}
          tabIndex={0}
          role="region"
          aria-label="Historical business partners"
          onPointerDown={(event) => { if (event.pointerType !== 'mouse') setPaused(true) }}
          onWheel={(event) => { if (event.deltaX || event.shiftKey) setPaused(true) }}
        >
          <ul ref={originals}>
            {partners.map((partner) => {
              const website = partner.website && webAddress(partner.website)
              return <li key={partner.name}>
                {website ? <a href={website.href} target="_blank" rel="noopener noreferrer"><PartnerMark partner={partner} /></a> : <PartnerMark partner={partner} />}
              </li>
            })}
          </ul>
          {canLoop && !reduced && <ul aria-hidden="true">
            {partners.map((partner) => <li key={partner.name}><PartnerMark partner={partner} /></li>)}
          </ul>}
        </div>
      </div>
    </section>
  )
}
