'use client'

import Image from 'next/image'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent } from 'react'
import type { Category } from '../data/products'
import { storeBrands as brands } from '../data/brands'

const pixelsPerSecond = 28
const groupWidth = brands.length * (144 + 64)
const loopDuration = groupWidth / pixelsPerSecond
// A CSS iteration budget also stops motion if a busy main thread delays JS.
const motionBudgetMs = 4800
type Motion = 'idle' | 'auto' | 'manual'

export default function BrandStrip({ chooseCategory }: { chooseCategory: (category: Category) => void }) {
  const [motion, setMotion] = useState<Motion>('idle')
  const phase = useRef<Motion>('idle')
  const section = useRef<HTMLElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const pendingOffset = useRef(0)
  const focusedLink = useRef<HTMLAnchorElement | null>(null)

  const finishIntro = useCallback(() => {
    if (phase.current === 'manual') return
    const frame = viewport.current
    const element = track.current
    const transform = element ? getComputedStyle(element).transform : 'none'
    const displacement = transform === 'none' ? 0 : -new DOMMatrixReadOnly(transform).m41
    pendingOffset.current = (frame?.scrollLeft ?? 0) + Math.max(0, displacement)
    phase.current = 'manual'
    setMotion('manual')
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches || !section.current) return

    let timer: number | undefined
    const observer = new IntersectionObserver(entries => {
      if (phase.current !== 'idle' || !entries.some(entry => entry.isIntersecting)) return
      phase.current = 'auto'
      setMotion('auto')
      timer = window.setTimeout(finishIntro, motionBudgetMs)
      observer.disconnect()
    }, { threshold: .2 })
    observer.observe(section.current)

    const reduceMotion = () => { if (media.matches) finishIntro() }
    media.addEventListener('change', reduceMotion)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
      media.removeEventListener('change', reduceMotion)
    }
  }, [finishIntro])

  useLayoutEffect(() => {
    if (motion !== 'manual' || !viewport.current) return
    // Transfer the transform into native scrolling before paint: no reset or jump.
    viewport.current.scrollLeft = pendingOffset.current
    focusedLink.current?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
    focusedLink.current = null
  }, [motion])

  function revealFocusedBrand(event: FocusEvent<HTMLDivElement>) {
    const link = event.target.closest<HTMLAnchorElement>('.brand-logo-link')
    if (link && link.tabIndex < 0) return
    focusedLink.current = link
    if (phase.current === 'manual') {
      link?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
    } else {
      finishIntro()
    }
  }

  return (
    <section ref={section} className="brand-section site-container" aria-labelledby="brands-title">
      <h2 id="brands-title">Les marques disponibles<br />en boutique</h2>
      <div
        className="brand-motion"
        data-motion={motion}
        style={{
          '--brand-loop-duration': `${loopDuration}s`,
          '--brand-loop-iterations': motionBudgetMs / 1000 / loopDuration,
        } as CSSProperties}
      >
        <p className="sr-only" id="brand-scroll-help">Si la liste déborde, utilisez les flèches gauche et droite pour parcourir les marques.</p>
        <div
          className="brand-viewport"
          ref={viewport}
          role="group"
          aria-label="Marques disponibles"
          aria-describedby="brand-scroll-help"
          tabIndex={0}
          onFocusCapture={revealFocusedBrand}
          onPointerDown={finishIntro}
          onWheel={finishIntro}
          onScroll={finishIntro}
        >
          <div className="brand-track" ref={track} onAnimationEnd={finishIntro}>
            {[0, 1].map(group => (
              <ul className="brand-group" key={group} aria-label={group === 0 ? 'Marques' : undefined} aria-hidden={group === 1 ? true : undefined}>
                {brands.map(brand => {
                  const duplicate = group === 1
                  const mark = (
                    <span className="brand-mark" style={{ '--brand-image-width': `${brand.displayWidth}px` } as CSSProperties}>
                      <Image
                        className="brand-image"
                        src={brand.image}
                        alt={duplicate ? '' : `Logo ${brand.name}`}
                        width={brand.width}
                        height={brand.height}
                        loading="eager"
                        unoptimized
                      />
                    </span>
                  )
                  return (
                    <li className="brand-item" key={brand.name}>
                      {brand.href ? (
                        <a
                          className="brand-logo-link"
                          href={brand.href}
                          tabIndex={duplicate ? -1 : undefined}
                          aria-label={`Découvrir les produits ${brand.name}`}
                          onClick={() => chooseCategory('Tous')}
                        >{mark}</a>
                      ) : (
                        <span className="brand-logo-static">{mark}</span>
                      )}
                    </li>
                  )
                })}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
