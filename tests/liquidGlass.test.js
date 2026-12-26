import test from 'node:test'
import assert from 'node:assert/strict'
import { bevelHeight, computeBevelGradient, rrSDF } from '../src/utils/liquidGlass.js'

test('rrSDF is negative inside the pill and positive outside', () => {
  assert.ok(rrSDF(0, 0, 100, 40, 20) < 0)
  assert.ok(rrSDF(120, 0, 100, 40, 20) > 0)
  assert.equal(rrSDF(100, 0, 100, 40, 20), 0)
})

test('bevelHeight rises smoothly from 0 at edge to zR in the flat interior', () => {
  assert.equal(bevelHeight(0, 26), 0)
  assert.equal(bevelHeight(-5, 26), 0)
  assert.equal(bevelHeight(26, 26), 26)
  assert.equal(bevelHeight(40, 26), 26)
  const mid = bevelHeight(13, 26)
  assert.ok(mid > 18 && mid < 26)
})

test('computeBevelGradient refracts symmetrically along pill rim and stays flat at center', () => {
  const center = computeBevelGradient(0, 0, 110, 48, 44, 26)
  assert.equal(center.gx, 0)
  assert.equal(center.gy, 0)

  const rightRim = computeBevelGradient(104, 0, 110, 48, 44, 26)
  const leftRim = computeBevelGradient(-104, 0, 110, 48, 44, 26)
  assert.ok(rightRim.gx < 0)
  assert.ok(leftRim.gx > 0)
  assert.ok(Math.abs(rightRim.gx + leftRim.gx) < 1e-6)
  assert.ok(Math.abs(rightRim.gx) <= 1)
})
