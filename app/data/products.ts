export type Category = 'Tous' | 'Smartphones' | 'PC & tablettes' | 'Accessoires'

// Prices, configurations and availability are confirmed by the shop on enquiry.
export const products = [
  {
    id: 'iphone-16-pro', name: 'iPhone 16 Pro', brand: 'Apple',
    category: 'Smartphones' as Category, description: 'Smartphone Apple',
    image: '/images/products/iphone-16-pro-portrait.png',
    details: 'Précisez le stockage et le coloris recherchés pour connaître le prix et la disponibilité auprès du magasin.',
  },
  {
    id: 'iphone-16', name: 'iPhone 16', brand: 'Apple',
    category: 'Smartphones' as Category, description: 'Smartphone Apple',
    image: '/images/products/iphone-16-portrait.png',
    details: 'Contactez le magasin pour vérifier les capacités, les coloris et les prix disponibles.',
  },
  {
    id: 'macbook-air', name: 'MacBook Air 13″', brand: 'Apple',
    category: 'PC & tablettes' as Category, description: 'Ordinateur portable Apple',
    image: '/images/products/macbook-air.png',
    details: 'Demandez au magasin les configurations proposées, notamment la mémoire et le stockage, ainsi que le prix et la disponibilité.',
  },
  {
    id: 'airpods-pro', name: 'AirPods Pro 2', brand: 'Apple',
    category: 'Accessoires' as Category, description: 'Écouteurs sans fil Apple',
    image: '/images/products/airpods-pro.png',
    details: 'Vérifiez auprès du magasin la version du boîtier de charge, le prix et la disponibilité.',
  },
] as const

export type Product = (typeof products)[number]
