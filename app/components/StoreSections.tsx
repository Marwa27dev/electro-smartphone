import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Battery, Camera, Smartphone, Usb } from 'lucide-react'
import type { Category } from '../data/products'
import BrandStrip from './BrandStrip'

type CategoryAction = (category: Category) => void

export function Brands({ chooseCategory }: { chooseCategory: CategoryAction }) {
  return <BrandStrip chooseCategory={chooseCategory} />
}

export function RepairSection({ requestRepair }: { requestRepair: () => void }) {
  const services = [
    { icon: Smartphone, title: 'Écran & tactile', description: 'Fissures, affichage ou tactile.' },
    { icon: Battery, title: 'Batterie', description: 'Autonomie et arrêts inattendus.' },
    { icon: Camera, title: 'Caméra', description: 'Photos floues ou mise au point.' },
    { icon: Usb, title: 'Connecteur de charge', description: 'Charge lente ou faux contact.' },
  ]
  return (
    <section className="repair-section site-container" id="reparation" aria-labelledby="repair-title">
      <figure className="repair-image"><Image src="/images/services/ecran.png" alt="Illustration d’une intervention sur l’écran d’un smartphone" width={1536} height={1024} sizes="(max-width: 760px) 100vw, 45vw" /><figcaption>Réparation de smartphone · illustration</figcaption></figure>
      <div className="repair-copy"><span className="eyebrow">L’espace réparation</span><h2 id="repair-title">Il a encore de belles <br />choses à vous offrir.</h2><p>Un écran abîmé, une batterie fatiguée, une charge capricieuse ? Décrivez le problème de votre téléphone. Nous pourrons préparer sa vérification en atelier.</p><div className="repair-services">{services.map(({ icon: Icon, title, description }) => <div key={title}><Icon size={20} aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></div>)}</div><div className="repair-actions"><a className="button primary" href="#diagnostic">Faire le point sur mon appareil<ArrowRight size={17} /></a><a className="text-link" href="#contact" onClick={requestRepair}>Demander un devis<ArrowUpRight size={15} /></a></div></div>
    </section>
  )
}

export function Promotions({ chooseCategory }: { chooseCategory: CategoryAction }) {
  return (
    <section className="promotions site-container" aria-label="Explorer la boutique">
      <a className="promotion promotion-pc" href="#collection" onClick={() => chooseCategory('PC & tablettes')}><div><span className="eyebrow">Informatique</span><h2>Vos projets méritent<br />le bon ordinateur.</h2><span className="text-link">Explorer les PC & tablettes<ArrowRight size={16} /></span></div><Image src="/images/products/macbook-air.png" alt="" width={600} height={500} sizes="(max-width: 760px) 60vw, 33vw" /></a>
      <a className="promotion promotion-accessories" href="#collection" onClick={() => chooseCategory('Accessoires')}><div><span className="eyebrow">Accessoires</span><h2>Les petits plus<br />du quotidien.</h2><span className="text-link">Voir les accessoires<ArrowRight size={16} /></span></div><Image src="/images/products/airpods-pro.png" alt="" width={400} height={400} sizes="(max-width: 760px) 40vw, 22vw" /></a>
    </section>
  )
}
