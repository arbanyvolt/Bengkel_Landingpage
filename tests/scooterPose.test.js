import test from 'node:test'
import assert from 'node:assert/strict'
import { scooterPose, SCOOTER_WIDTH, TIRE_RADIUS } from '../src/utils/scooterPose.js'

test('one tire circumference moves the scooter exactly one revolution', () => {
  const travel = 2 * Math.PI * TIRE_RADIUS
  const pose = scooterPose(travel / (1440 + SCOOTER_WIDTH), 1440, SCOOTER_WIDTH)
  assert.ok(Math.abs(pose.radians - 2 * Math.PI) < 1e-10)
})

test('tread displacement matches travel in both directions at responsive sizes', () => {
  for (const [width, size] of [[360, 237.59375], [390, 257.39], [1440, 504]]) {
    const pose = t => scooterPose(t, width, size)
    const radius = size * TIRE_RADIUS / SCOOTER_WIDTH
    let previous = pose(0)
    assert.equal(previous.x, -size)
    for (const t of [0.13, 0.82, 0.22, 0, 1]) {
      const next = pose(t)
      const arc = (next.radians - previous.radians) * radius
      assert.ok(Math.abs(arc - (next.x - previous.x)) < 1e-9)
      previous = next
    }
    assert.ok(Math.abs(previous.x - width) < 1e-9)
  }
})
