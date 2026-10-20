// Public contact details already used by the storefront. Keep integrations in sync here.
export const business = {
  whatsappNumber: '212664671918',
  phone: '+212664671918',
  phoneLabel: '+212 664-671918',
  email: 'contact.electrosmartphone@gmail.com',
  address: '7 Rue de Tunisie, Casablanca 20250, Maroc',
  directions: 'https://maps.app.goo.gl/W7qn6iGJUTkNc2EK6',
} as const

export function whatsappUrl(message: string, number: string = business.whatsappNumber) {
  const normalized = number.replace(/[\s()+-]/g, '')
  return /^\d{8,15}$/.test(normalized)
    ? `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`
    : '#contact'
}
