import type { Category } from './products'

export type ShowcaseCategory = {
  id: string
  title: string
  description: string
  cta: string
  href: string
  category?: Category
  image: string
  alt: string
  imageStyle: 'phone' | 'laptop' | 'accessory' | 'service'
}

// Existing catalog/category assets only. The protection, charging and networking
// cards use representative existing category imagery until dedicated photos are supplied.
export const showcaseCategories: ShowcaseCategory[] = [
  {
    id: 'smartphones', title: 'Changer de smartphone',
    description: 'Trouvez le téléphone qui vous correspond.', cta: 'Voir les smartphones',
    href: '#collection', category: 'Smartphones',
    image: '/images/products/iphone-16-pro-portrait.png', alt: 'iPhone 16 Pro du catalogue', imageStyle: 'phone',
  },
  {
    id: 'computers', title: 'Travailler ou étudier',
    description: 'Équipez votre quotidien.', cta: 'Découvrir les PC',
    href: '#collection', category: 'PC & tablettes',
    image: '/images/products/macbook-air.png', alt: 'MacBook Air ouvert du catalogue', imageStyle: 'laptop',
  },
  {
    id: 'protection', title: 'Protéger son téléphone',
    description: 'Le bon accessoire pour votre modèle.', cta: 'Voir les protections',
    href: '#collection', category: 'Accessoires',
    image: '/images/products/iphone-16-portrait.png', alt: 'iPhone 16, visuel smartphone du catalogue', imageStyle: 'phone',
  },
  {
    id: 'charging', title: 'Charger et connecter',
    description: 'Les essentiels à portée de main.', cta: 'Voir les accessoires',
    href: '#collection', category: 'Accessoires',
    image: '/images/products/airpods-pro.png', alt: 'AirPods Pro 2 et leur boîtier de charge', imageStyle: 'accessory',
  },
  {
    id: 'network', title: 'Améliorer son réseau',
    description: 'Équipez votre maison ou votre bureau.', cta: 'Voir le réseau',
    href: '#network-enquiry',
    image: '/images/products/macbook-air.png', alt: 'MacBook Air, visuel informatique du catalogue', imageStyle: 'laptop',
  },
  {
    id: 'repair', title: 'Faire réparer',
    description: 'Un souci avec votre appareil ?', cta: 'Demander un diagnostic',
    href: '#diagnostic',
    image: '/images/services/ecran.png', alt: 'Illustration existante d’une intervention sur un écran de smartphone', imageStyle: 'service',
  },
]
