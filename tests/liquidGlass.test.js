import test from 'node:test'
import assert from 'node:assert/strict'
import {
  bevelHeight,
  computeBevelGradient,
  LIQUID_GLASS_PRESET,
  rrSDF,
} from '../src/utils/liquidGlass.js'

test('LIQUID_GLASS_PRESET matches the requested crystal-clear configuration', () => {
  assert.deepEqual(LIQUID_GLASS_PRESET, {
    blurAmount: 0,
    refraction: 0.69,
    chromAberration: 0.05,
    edgeHighlight: 0.05,
    specular: 0,
    fresnel: 1,
    distortion: 0,
    cornerRadius: 40,
    zRadius: 40,
    opacity: 1,
    saturation: 0,
    brightness: 0,
    shadowOpacity: 0.3,
    shadowSpread: 10,
    bevelMode: 0,
  })
})

test('rrSDF is negative inside the pill and positive outside', () => {
  assert.ok(rrSDF(0, 0, 100, 40, 40) < 0)
  assert.ok(rrSDF(120, 0, 100, 40, 40) > 0)
  assert.equal(rrSDF(100, 0, 100, 40, 40), 0)
})

test('bevelHeight rises smoothly from 0 at edge to zR in the flat interior', () => {
  assert.equal(bevelHeight(0, 40), 0)
  assert.equal(bevelHeight(-5, 40), 0)
  assert.equal(bevelHeight(40, 40), 40)
  assert.equal(bevelHeight(50, 40), 40)
  const mid = bevelHeight(20, 40)
  assert.ok(mid > 30 && mid < 40)
})

test('computeBevelGradient refracts symmetrically along biconvex pill rim and stays 0 at exact center', () => {
  const center = computeBevelGradient(0, 0, 120, 44, 40, 40)
  assert.equal(center.gx, 0)
  assert.equal(center.gy, 0)

  const rightRim = computeBevelGradient(112, 0, 120, 44, 40, 40)
  const leftRim = computeBevelGradient(-112, 0, 120, 44, 40, 40)
  assert.ok(rightRim.gx < 0)
  assert.ok(leftRim.gx > 0)
  assert.ok(Math.abs(rightRim.gx + leftRim.gx) < 1e-6)
  assert.ok(Math.abs(rightRim.gx) <= 1)
})
