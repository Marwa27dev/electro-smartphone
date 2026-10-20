import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { storeBrands } from '../app/data/brands.ts'

const expected = ['Apple', 'Samsung', 'Xiaomi', 'HP', 'Dell', 'Lenovo', 'Asus', 'Anker', 'Ugreen', 'TP-Link']
const assetRoot = new URL('../public/images/brands/', import.meta.url)

test('the logo strip contains exactly the ten selected brands and preserves real destinations', () => {
  assert.deepEqual(storeBrands.map(brand => brand.name), expected)
  assert.deepEqual(storeBrands.filter(brand => brand.href).map(brand => [brand.name, brand.href]), [['Apple', '#collection']])
})

test('every local logo matches its downloaded source and contains no active content', async () => {
  const sources = JSON.parse(await readFile(new URL('sources.json', assetRoot), 'utf8'))
  assert.equal(sources.length, 10)
  for (const brand of storeBrands) {
    const file = `${brand.file}.svg`
    const source = sources.find(entry => entry.file === file)
    assert.ok(source, `Missing source record: ${brand.name}`)
    const svg = await readFile(new URL(file, assetRoot), 'utf8')
    assert.equal(createHash('sha256').update(svg).digest('hex'), source.sha256, `Modified source geometry: ${brand.name}`)
    assert.match(svg, /^<svg\b/)
    assert.doesNotMatch(svg, /<script|<foreignObject|\son\w+=|(?:href|src)=["'](?:https?:|javascript:)/i)
    assert.equal(source.width / source.height, brand.width / brand.height)
    assert.ok(brand.displayWidth > 0 && brand.displayWidth <= 144)
  }
})
