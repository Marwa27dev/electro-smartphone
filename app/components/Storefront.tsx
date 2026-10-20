'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Heart, MapPin, Menu, MessageCircle, Search, Wrench, X } from 'lucide-react'
import { products, type Category, type Product } from '../data/products'
import { business, whatsappUrl as whatsapp } from '../lib/business'
import { useFavorites } from '../lib/useFavorites'
import { Brands, Promotions, RepairSection } from './StoreSections'
import CategoryShowcase from './CategoryShowcase'
import ChatWidget, { type ChatOpening } from './ChatWidget'

const categories: Category[] = ['Tous', 'Smartphones', 'PC & tablettes', 'Accessoires']

function Logo() {
  return (
    <a className="brand-logo" href="#accueil" aria-label="Electro Smartphone — accueil">
      <Image src="/images/electro-smartphone-logo.png" alt="Electro Smartphone" width={1536} height={1024} loading="eager" />
    </a>
  )
}

function ProductDialog({ product, close }: { product: Product; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    const previous = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    element?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element?.close()
      document.body.style.overflow = previousOverflow
      const target = previous?.isConnected && previous.getClientRects().length > 0
        ? previous : document.querySelector<HTMLButtonElement>('.chat-launcher')
      target?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      className="product-dialog"
      aria-labelledby="product-title"
      onCancel={close}
      onClick={event => { if (event.target === event.currentTarget) close() }}
    >
      <button className="icon-button dialog-close" onClick={close} aria-label="Fermer la fiche produit"><X size={21} /></button>
      <div className="dialog-visual"><Image src={product.image} alt={product.name} width={600} height={710} /></div>
      <div className="dialog-copy">
        <h2 id="product-title">{product.name}</h2>
        <p className="product-description">{product.description}</p>
        <p>{product.details}</p>
        <a
          className="button primary"
          href={whatsapp(`Bonjour, je souhaite connaître le prix et la disponibilité du ${product.name}.`)}
          target="_blank"
          rel="noreferrer"
        >Demander le prix <ArrowUpRight size={17} /></a>
      </div>
    </dialog>
  )
}

export default function Storefront() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category>('Tous')
  const { favorites, toggleFavorite } = useFavorites()
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [selected, setSelected] = useState<Product | null>(null)
  const [contactSubject, setContactSubject] = useState('Conseil pour un achat')
  const [contactReady, setContactReady] = useState<string | null>(null)
  const [chatOpening, setChatOpening] = useState<ChatOpening | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const searchToggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => { if (searchOpen) searchRef.current?.focus() }, [searchOpen])

  const chooseCategory = (next: Category) => {
    setCategory(next)
    setFavoritesOnly(false)
    setQuery('')
    setMenuOpen(false)
  }

  const resetCatalog = () => {
    setCategory('Tous')
    setQuery('')
    setFavoritesOnly(false)
  }

  const requestRepair = () => {
    setContactSubject('Réparation de mon appareil')
    setContactReady(null)
  }

  const filtered = products.filter(product =>
    (category === 'Tous' || product.category === category) &&
    (!favoritesOnly || favorites.includes(product.id)) &&
    `${product.name} ${product.brand} ${product.category}`.toLocaleLowerCase('fr').includes(query.trim().toLocaleLowerCase('fr')),
  )

  function prepareContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setContactReady(whatsapp(`Bonjour Electro Smartphone,\n\nNom : ${String(data.get('name')).trim()}\nTéléphone : ${String(data.get('phone')).trim()}\nE-mail : ${String(data.get('email')).trim() || 'Non renseigné'}\nObjet : ${data.get('subject')}\n\n${String(data.get('message')).trim()}`))
  }

  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <div className="store-strip"><div className="site-container"><span><MapPin size={13} aria-hidden="true" />Votre magasin tech au 7 Rue de Tunisie, Casablanca</span><a href={`tel:${business.phone}`}>{business.phoneLabel}<ArrowUpRight size={12} aria-hidden="true" /></a></div></div>
      <header className="site-header">
        <div className="site-container header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Navigation principale">
            <a href="#collection" onClick={() => chooseCategory('Smartphones')}>Smartphones</a>
            <a href="#collection" onClick={() => chooseCategory('PC & tablettes')}>PC & tablettes</a>
            <a href="#collection" onClick={() => chooseCategory('Accessoires')}>Accessoires</a>
            <a href="#reparation">Réparation</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="header-actions">
            <button
              ref={searchToggleRef}
              className="icon-button"
              aria-label="Rechercher un produit"
              aria-expanded={searchOpen}
              aria-controls="site-search"
              onClick={() => setSearchOpen(!searchOpen)}
            >{searchOpen ? <X size={20} /> : <Search size={20} />}</button>
            <a
              className={`icon-button${favoritesOnly ? ' is-favorite' : ''}`}
              href="#collection"
              aria-label={`Voir mes favoris, ${favorites.length} produit${favorites.length > 1 ? 's' : ''}`}
              onClick={() => { setFavoritesOnly(!favoritesOnly); setCategory('Tous'); setQuery(''); setMenuOpen(false) }}
            ><Heart size={20} />{favorites.length > 0 && <span className="favorites-count">{favorites.length}</span>}</a>
            <a className="header-contact" aria-label="Écrire sur WhatsApp" href={whatsapp('Bonjour Electro Smartphone, je souhaite un renseignement.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" />WhatsApp</a>
            <button
              className="icon-button mobile-menu-toggle"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >{menuOpen ? <X size={23} /> : <Menu size={23} />}</button>
          </div>
        </div>
        {searchOpen && (
          <form
            className="search-bar site-container"
            id="site-search"
            role="search"
            onSubmit={event => {
              event.preventDefault()
              setCategory('Tous')
              setFavoritesOnly(false)
              document.getElementById('collection')?.scrollIntoView()
            }}
          >
            <label className="sr-only" htmlFor="product-search">Rechercher un produit</label>
            <input
              ref={searchRef}
              id="product-search"
              type="search"
              placeholder="Rechercher un produit…"
              value={query}
              onChange={event => { setQuery(event.target.value); setCategory('Tous'); setFavoritesOnly(false) }}
              onKeyDown={event => {
                if (event.key === 'Escape') { setSearchOpen(false); searchToggleRef.current?.focus() }
              }}
            />
            <button type="submit" className="text-link">Rechercher <ArrowRight size={17} /></button>
          </form>
        )}
        {menuOpen && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Navigation mobile">
            <a href="#accueil" onClick={() => setMenuOpen(false)}>Accueil</a>
            {categories.slice(1).map(item => <a key={item} href="#collection" onClick={() => chooseCategory(item)}>{item}</a>)}
            <a href="#reparation" onClick={() => setMenuOpen(false)}>Réparation</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contacter le magasin</a>
            <a href={whatsapp('Bonjour Electro Smartphone, je souhaite un renseignement.')} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}><MessageCircle size={17} aria-hidden="true" />Écrire sur WhatsApp</a>
          </nav>
        )}
      </header>

      <main id="contenu">
        <section className="hero" id="accueil" aria-labelledby="hero-title">
          <div className="site-container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Electro Smartphone · Casablanca</span>
              <h1 id="hero-title">La tech pour avancer.<br /><span>Le savoir-faire<br />pour la faire durer.</span></h1>
              <p>Smartphones, informatique, accessoires et réparation. Trouvez votre prochain appareil ou donnez une seconde vie au vôtre.</p>
              <div className="hero-buttons">
                <a className="button primary" href="#diagnostic"><Wrench size={17} />Faire réparer mon appareil</a>
                <a className="button secondary" href="#collection" onClick={resetCatalog}>Découvrir la boutique<ArrowRight size={17} /></a>
              </div>
              <a className="hero-location" href={business.directions} target="_blank" rel="noopener noreferrer"><MapPin size={15} />Retrouvez-nous en boutique à Casablanca<ArrowUpRight size={13} /></a>
            </div>
            <div className="hero-media" aria-hidden="true">
              <div className="hero-orbit" /><div className="hero-plinth" />
              <Image className="hero-laptop" src="/images/products/macbook-air.png" alt="" width={700} height={600} loading="eager" sizes="(max-width: 760px) 75vw, 35vw" />
              <Image className="hero-phone" src="/images/products/iphone-16-portrait.png" alt="" width={600} height={710} loading="eager" fetchPriority="high" sizes="(max-width: 760px) 45vw, 23vw" />
              <Image className="hero-earbuds" src="/images/products/airpods-pro.png" alt="" width={300} height={300} loading="eager" sizes="(max-width: 760px) 25vw, 12vw" />
            </div>
          </div>
        </section>

        <CategoryShowcase chooseCategory={chooseCategory} />
        <Brands chooseCategory={chooseCategory} />
        <RepairSection requestRepair={requestRepair} />
        <section className="collection-section" id="collection" aria-labelledby="collection-title">
          <div className="site-container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">La sélection du magasin</span>
                <h2 id="collection-title">{favoritesOnly ? 'Vos favoris' : 'À découvrir en boutique.'}</h2>
                <p>Contactez le magasin pour connaître les prix et les disponibilités.</p>
              </div>
            </div>
            <div className="catalog-toolbar">
              <div className="filter-tabs" role="group" aria-label="Filtrer par catégorie">
                {categories.map(item => <button key={item} className={category === item && !favoritesOnly ? 'selected' : ''} aria-pressed={category === item && !favoritesOnly} onClick={() => chooseCategory(item)}>{item}</button>)}
              </div>
              <span className="catalog-count" role="status">{filtered.length} produit{filtered.length !== 1 ? 's' : ''}</span>
            </div>
            {query && <div className="search-summary"><p>Résultats pour « {query} »</p><button className="text-link" onClick={() => setQuery('')}>Effacer</button></div>}
            <div className="product-grid">
              {filtered.map(product => (
                <article className="product-card" key={product.id} id={`product-${product.id}`}>
                  <button
                    className={`icon-button product-heart${favorites.includes(product.id) ? ' is-favorite' : ''}`}
                    aria-label={`${favorites.includes(product.id) ? 'Retirer' : 'Ajouter'} ${product.name} ${favorites.includes(product.id) ? 'des' : 'aux'} favoris`}
                    aria-pressed={favorites.includes(product.id)}
                    onClick={() => toggleFavorite(product.id)}
                  ><Heart size={19} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} /></button>
                  <h3>
                    <button className="product-open" onClick={() => setSelected(product)} aria-label={`Voir ${product.name}`}>
                      <span className="product-image"><Image src={product.image} alt="" width={600} height={710} sizes="(max-width: 560px) 45vw, (max-width: 1000px) 40vw, 23vw" /></span>
                      <span className="product-name">{product.name}</span>
                    </button>
                  </h3>
                  <p className="product-description">{product.description}</p>
                  <p className="product-price">Prix sur demande</p>
                  <button className="product-details-link text-link" onClick={() => setSelected(product)} aria-label={`Détails et prix du ${product.name}`}>Détails & prix<ArrowUpRight size={15} /></button>
                </article>
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="catalog-empty">
                <h3>{favoritesOnly ? 'Aucun favori enregistré.' : 'Aucun produit trouvé.'}</h3>
                <p>{favoritesOnly ? 'Utilisez le cœur sur un produit pour le retrouver ici.' : 'Essayez un autre nom de produit.'}</p>
              </div>
            )}
          </div>
        </section>

        <Promotions chooseCategory={chooseCategory} />

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="site-container contact-grid">
            <div className="contact-copy">
              <span className="eyebrow">On en parle en boutique ?</span>
              <h2 id="contact-title">Votre adresse tech,<br />à Casablanca.</h2>
              <dl className="contact-details">
                <div><dt>Téléphone & WhatsApp</dt><dd><a className="contact-phone" href={`tel:${business.phone}`}>{business.phoneLabel}</a><br /><a className="text-link" href={whatsapp('Bonjour Electro Smartphone, je souhaite un renseignement.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />Écrire sur WhatsApp<ArrowUpRight size={14} /></a></dd></div>
                <div><dt>Adresse</dt><dd>7 Rue de Tunisie<br />Casablanca 20250, Maroc<br /><a className="text-link" href={business.directions} target="_blank" rel="noreferrer">Voir l’itinéraire <ArrowUpRight size={15} /></a></dd></div>
                <div><dt>Horaires</dt><dd>Appelez-nous pour confirmer les horaires avant votre visite.</dd></div>
                <div><dt>E-mail</dt><dd><a href={`mailto:${business.email}`}>{business.email}</a></dd></div>
                <div className="network-enquiry" id="network-enquiry"><dt>Un besoin en réseau ?</dt><dd>Switches et équipements réseau : décrivez-nous votre installation.<br /><a className="text-link" href={whatsapp('Bonjour, je souhaite un renseignement sur du matériel réseau ou un switch.')} target="_blank" rel="noopener noreferrer">Parlons de votre besoin<ArrowUpRight size={14} /></a></dd></div>
              </dl>
            </div>
            <form className="contact-form" onSubmit={prepareContact} onChange={() => setContactReady(null)}>
              <h3>Écrire au magasin</h3>
              <div className="form-row">
                <div><label htmlFor="contact-name">Votre nom <span>*</span></label><input id="contact-name" name="name" autoComplete="name" required maxLength={100} /></div>
                <div><label htmlFor="contact-phone">Téléphone <span>*</span></label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} /></div>
              </div>
              <label htmlFor="contact-email">E-mail <span className="optional">(facultatif)</span></label>
              <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={150} />
              <label htmlFor="contact-subject">Votre demande</label>
              <div className="select-wrap">
                <select id="contact-subject" name="subject" value={contactSubject} onChange={event => setContactSubject(event.target.value)}>
                  <option>Conseil pour un achat</option><option>Prix et disponibilité d’un produit</option><option>Réparation de mon appareil</option><option>Autre demande</option>
                </select><ChevronDown size={16} />
              </div>
              <label htmlFor="contact-message">Message <span>*</span></label>
              <textarea id="contact-message" name="message" placeholder="Indiquez le produit ou le modèle de votre appareil et votre demande." required rows={4} maxLength={2000} />
              {contactReady ? (
                <div className="contact-ready" role="status">
                  <p>Votre message est prêt.</p>
                  <a className="button primary" href={contactReady} target="_blank" rel="noreferrer">Ouvrir WhatsApp pour l’envoyer <ArrowUpRight size={17} /></a>
                  <small>Confirmez l’envoi dans WhatsApp pour transmettre votre demande.</small>
                </div>
              ) : (
                <><button type="submit" className="button primary">Préparer mon message <ArrowRight size={17} /></button><small className="form-note">Vous pourrez relire votre message avant de l’envoyer dans WhatsApp.</small></>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-inner">
          <p>© {new Date().getFullYear()} Electro Smartphone</p>
          <div className="footer-socials">
            <a href="https://www.instagram.com/electro_smartphone1/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com/Electro.smartphonee" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </footer>
      <ChatWidget opening={chatOpening} navigate={(url, id) => {
        if (id) {
          const product = products.find(item => item.id === id)
          if (product) { resetCatalog(); setSelected(product) }
          return
        }
        if (url === '/#collection') resetCatalog()
        requestAnimationFrame(() => {
          const target = document.getElementById(url.split('#')[1] || '')
          if (target) {
            target.scrollIntoView({ behavior: 'instant', block: 'start' })
            const heading = target.querySelector<HTMLElement>('h2')
            if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }) }
          }
        })
      }} />
      {selected && <ProductDialog product={selected} close={() => setSelected(null)} />}
    </>
  )
}
