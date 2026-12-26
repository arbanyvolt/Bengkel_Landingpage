import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { collection, partsForModel } from '../src/data/anatomyCollection.js'
import { makeKit } from '../tools/anatomy/collection.mjs'

test('Six automatic and six geared motorcycles have full and compact artwork', () => {
  assert.equal(collection.length, 12)
  assert.equal(new Set(collection.map((b) => b.name)).size, 12)
  assert.equal(collection.filter((b) => b.type === 'matic').length, 6)
  for (const bike of collection) {
    for (const width of [480, 1040, 1920]) {
      const asset = readFileSync(
        new URL('../public/anatomy/collection/' + bike.id + '-' + width + '.webp', import.meta.url),
      )
      assert.equal(asset.toString('ascii', 8, 12), 'WEBP')
    }
  }
})

for (const bike of collection)
  test(bike.name + ' has four distinct, explorable assemblies', () => {
    const kit = makeKit(bike, true)
    const parts = partsForModel(bike)
    assert.ok(parts.length >= 30)
    assert.equal(new Set(parts.map((p) => p.id)).size, parts.length)
    for (const p of parts) assert.ok(kit.getObjectByName(p.id)?.children.length, p.id)
    assert.ok(parts.some((p) => p.id === 'head'))
    assert.equal(
      parts.some((p) => p.id === 'radiator'),
      !['01', '02', '06', '07', '12'].includes(bike.id),
    )
    assert.equal(
      parts.some((p) => p.id === 'injector'),
      bike.id !== '12',
    )
    assert.equal(bike.zones.length, 4)
    assert.equal(new Set(bike.zones.map((z) => z.name)).size, 4)
    for (const zone of bike.zones) {
      assert.ok(zone.x > 0 && zone.x < 100 && zone.y > 0 && zone.y < 100)
      assert.equal(new Set(zone.parts).size, 4)
      assert.ok(zone.role.length > 30 && zone.symptom.length > 30)
      for (const key of zone.parts) {
        const part = parts.find((p) => p.id === key)
        assert.ok(part?.overview, key)
        assert.ok(kit.getObjectByName(key)?.children.length, key)
      }
    }
    if (bike.id === '12')
      assert.ok(!bike.zones.some((z) => z.parts.includes('radiator') || z.parts.includes('injector')))
  })
