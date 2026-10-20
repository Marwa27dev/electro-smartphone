import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { showcaseCategories } from '../app/data/showcase.ts'
import { draggedAngle, gestureIntent, nearestStep, ringRadius, showcaseAngle, snapStep, unwrapAngle, wrapIndex } from '../app/lib/showcaseGeometry.ts'

test('six equally spaced faces share one radius and leave positive gaps at responsive sizes', () => {
  assert.equal(showcaseCategories.length, 6)
  assert.equal(showcaseAngle, 60)
  for (const [width, gap] of [[244, 24], [273, 24], [292, 76], [320, 92]]) {
    const radius = ringRadius(width, gap)
    assert.ok(Number.isFinite(radius) && radius > width / 2)
    // Distance between the neighboring near corners of two tangent card planes.
    const x = radius * Math.sin(Math.PI / 3) - width * .75
    const z = -radius * .5 + width * Math.sin(Math.PI / 3) * .5
    assert.ok(Math.hypot(x, z) > gap * .85)
    assert.ok(Math.abs(radius * Math.tan(Math.PI / 6) * 2 - width - gap) < 1e-9)
  }
})

test('unbounded steps wrap continuously in either direction, including interrupted rotations', () => {
  assert.equal(wrapIndex(-1), 5)
  assert.equal(wrapIndex(6), 0)
  assert.equal(nearestStep(0, 5), 6)
  assert.equal(nearestStep(5, 0), -1)
  assert.equal(nearestStep(0, -1), 0)
  for (let current = -120; current <= 120; current++) {
    for (let index = 0; index < 6; index++) {
      const target = nearestStep(index, current)
      assert.equal(wrapIndex(target), index)
      assert.ok(Math.abs(target - current) <= 3)
    }
  }
  assert.equal(unwrapAngle(10, -350), -350)
  assert.equal(unwrapAngle(-10, 350), 350)
  assert.equal(unwrapAngle(175, -185), -185)
})

test('horizontal intent requires a deliberate drag; vertical scrolls and taps stay untouched', () => {
  assert.equal(gestureIntent(0, 0), 'pending')
  assert.equal(gestureIntent(7, 3), 'pending')
  assert.equal(gestureIntent(20, 60), 'vertical')
  assert.equal(gestureIntent(30, 30), 'vertical')
  assert.equal(gestureIntent(-60, 12), 'horizontal')
  assert.equal(gestureIntent(60, -12), 'horizontal')
})

test('dragging maps a card pitch to one angular step and snaps at the nearest half step', () => {
  for (const [width, gap] of [[244, 24], [292, 76], [320, 92]]) {
    const pitch = width + gap
    assert.equal(draggedAngle(0, -pitch, width, gap), -60)
    assert.equal(snapStep(draggedAngle(0, -pitch * .49, width, gap)), 0)
    assert.equal(snapStep(draggedAngle(0, -pitch * .51, width, gap)), 1)
    assert.equal(snapStep(draggedAngle(0, pitch * .51, width, gap)), -1)
    assert.equal(snapStep(draggedAngle(-300, -pitch, width, gap)), 6)
  }
})

test('all categories use existing valid anchors, real filter values and usable local images', async () => {
  const source = await readFile(new URL('../app/components/Storefront.tsx', import.meta.url), 'utf8')
  const validFilters = ['Smartphones', 'PC & tablettes', 'Accessoires']
  for (const item of showcaseCategories) {
    assert.ok(item.title && item.description && item.cta && item.alt)
    assert.ok(['#collection', '#network-enquiry', '#diagnostic'].includes(item.href))
    assert.ok(item.href !== '#')
    if (item.href === '#diagnostic') {
      const diagnostic = await readFile(new URL('../app/components/Troubleshooting.tsx', import.meta.url), 'utf8')
      assert.ok(diagnostic.includes('id="diagnostic"'))
    } else assert.ok(source.includes(`id="${item.href.slice(1)}"`))
    if (item.category) assert.ok(validFilters.includes(item.category))
    const bytes = await readFile(new URL(`../public${item.image}`, import.meta.url))
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
    assert.ok(bytes.readUInt32BE(16) >= 300 && bytes.readUInt32BE(20) >= 300)
  }
})
