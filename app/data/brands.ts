// Brands supplied by the shop owner. These do not imply an official partnership
// or a product listing: only Apple currently has matching catalog entries.
export const brandGroups = [
  { category: 'Smartphones', names: ['Apple', 'Samsung', 'Xiaomi', 'Oppo', 'Vivo', 'Huawei', 'Honor', 'Realme', 'Infinix', 'Tecno'] },
  { category: 'PC et ordinateurs portables', names: ['HP', 'Dell', 'Lenovo', 'Asus', 'Acer', 'MSI'] },
  { category: 'Chargeurs, câbles et accessoires', names: ['Anker', 'Ugreen', 'Baseus', 'Belkin', 'Hoco', 'Borofone'] },
  { category: 'Coques et protections', names: ['Spigen', 'Nillkin', 'Ringke', 'ESR'] },
  { category: 'Réseau et switches', names: ['TP-Link', 'D-Link', 'Tenda', 'Mercusys', 'Netgear'] },
  { category: 'Périphériques et stockage', names: ['Logitech', 'Kingston', 'SanDisk', 'Crucial', 'Western Digital', 'Seagate'] },
] as const

// Logo assets for the ten selected brands; originals and provenance are local.
const logoAssets = [
  { name: 'Apple', file: 'apple', width: 24, height: 24, displayWidth: 40 },
  { name: 'Samsung', file: 'samsung', width: 24, height: 24, displayWidth: 140 },
  { name: 'Xiaomi', file: 'xiaomi', width: 24, height: 24, displayWidth: 42 },
  { name: 'HP', file: 'hp', width: 24, height: 24, displayWidth: 44 },
  { name: 'Dell', file: 'dell', width: 24, height: 24, displayWidth: 44 },
  { name: 'Lenovo', file: 'lenovo', width: 24, height: 24, displayWidth: 136 },
  { name: 'Asus', file: 'asus', width: 24, height: 24, displayWidth: 132 },
  { name: 'Anker', file: 'anker', width: 82, height: 24, displayWidth: 140 },
  { name: 'Ugreen', file: 'ugreen', width: 66.6, height: 11.1, displayWidth: 140 },
  { name: 'TP-Link', file: 'tplink', width: 24, height: 24, displayWidth: 44 },
] as const

export const storeBrands = logoAssets.map(brand => ({
  ...brand,
  image: `/images/brands/${brand.file}.svg`,
  href: brand.name === 'Apple' ? '#collection' : undefined,
}))
