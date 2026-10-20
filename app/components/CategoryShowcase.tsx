'use client'

import Image from 'next/image'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { showcaseCategories } from '../data/showcase'
import type { Category } from '../data/products'
import { showcaseAngle } from '../lib/showcaseGeometry'
import { useShowcaseRotation } from '../lib/useShowcaseRotation'
import '../showcase.css'

export default function CategoryShowcase({ chooseCategory }: { chooseCategory: (category: Category) => void }) {
  const { enhanced, reduced, active: activeIndex, announcement, viewport, ring, previous, next, select, pointerDown, pointerMove, finishDrag, cancelDrag, leaveViewport, blockDragClick } = useShowcaseRotation()
  const circular = enhanced && !reduced

  return (
    <section className="tech-showcase" aria-labelledby="showcase-title">
      <div className="site-container showcase-heading"><h2 id="showcase-title">Votre prochain réflexe tech</h2><p>Faites tourner, trouvez ce qu’il vous faut.</p></div>
      <p id="showcase-instructions" className="sr-only">Utilisez les flèches gauche et droite du clavier, les boutons ou faites glisser les cartes. Le lien de la carte centrale ouvre sa rubrique.</p>
      <div
        ref={viewport}
        className="showcase-viewport"
        role="region"
        aria-roledescription={circular ? 'carrousel' : undefined}
        aria-label="Les six univers Electro Smartphone"
        aria-describedby={circular ? 'showcase-instructions' : undefined}
        tabIndex={circular ? 0 : -1}
        data-enhanced={enhanced}
        data-reduced={reduced}
        onKeyDown={event => {
          if (!circular || event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
          event.preventDefault()
          if ((event.target as HTMLElement).closest('a')) viewport.current?.focus({ preventScroll: true })
          if (event.key === 'ArrowLeft') previous(); else next()
        }}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={cancelDrag}
        onPointerLeave={leaveViewport}
        onLostPointerCapture={cancelDrag}
        onClickCapture={event => { if (circular && event.detail !== 0 && blockDragClick()) { event.preventDefault(); event.stopPropagation() } }}
        onDragStart={event => event.preventDefault()}
      >
        <div className="showcase-scene">
          <div ref={ring} className="showcase-ring">
            {showcaseCategories.map((item, index) => {
              const active = !circular || index === activeIndex
              return (
                <article key={item.id} className="showcase-card" data-showcase-card={item.id} data-front={index === activeIndex} aria-hidden={!active} aria-label={`${index + 1} sur ${showcaseCategories.length} : ${item.title}`} style={{ transform: circular ? `rotateY(${index * showcaseAngle}deg) translateZ(var(--showcase-radius))` : undefined }}>
                  <div className="showcase-face">
                    <div className={`showcase-image showcase-image-${item.imageStyle}`}>
                      <Image src={item.image} alt={item.alt} width={600} height={500} sizes="(max-width: 600px) 260px, 320px" loading="eager" draggable={false} />
                    </div>
                    <div className="showcase-copy">
                      <h3>{item.title}</h3><p>{item.description}</p>
                      <a href={item.href} tabIndex={active ? 0 : -1} onClick={() => { if (item.category) chooseCategory(item.category) }}>{item.cta}<ArrowUpRight size={16} aria-hidden="true" /></a>
                    </div>
                    {circular && !active && <button type="button" className="showcase-select" tabIndex={-1} aria-label={`Afficher ${item.title}`} onClick={() => select(index)} />}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
      {circular && <div className="showcase-controls" role="group" aria-label="Faire tourner les catégories">
        <button type="button" aria-label="Catégorie précédente" onClick={previous}><ChevronLeft size={20} aria-hidden="true" /></button>
        <span className="showcase-position" aria-hidden="true"><strong>{String(activeIndex + 1).padStart(2, '0')}</strong><span>/</span>06</span>
        <button type="button" aria-label="Catégorie suivante" onClick={next}><ChevronRight size={20} aria-hidden="true" /></button>
      </div>}
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{circular ? `${announcement + 1} sur 6 : ${showcaseCategories[announcement].title}` : ''}</p>
    </section>
  )
}
