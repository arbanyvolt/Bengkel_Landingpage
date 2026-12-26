import test from 'node:test'
import assert from 'node:assert/strict'
import {
  computeCollageFrame,
  computeXrayFrame,
  scrollProgressForChapter,
} from '../src/utils/storyTimeline.js'

test('computeCollageFrame slides tiles in first, then zooms and swaps headline smoothly', () => {
  const start = computeCollageFrame(0)
  assert.equal(start.enter, 0)
  assert.equal(start.zoom, 0)

  const entered = computeCollageFrame(0.35)
  assert.equal(entered.enter, 1)
  assert.equal(entered.zoom, 0)
  assert.equal(entered.titleOut, 0)

  const midZoom = computeCollageFrame(0.6)
  assert.ok(midZoom.zoom > 0.4 && midZoom.zoom < 0.6)

  const end = computeCollageFrame(0.95)
  assert.equal(end.zoom, 1)
  assert.equal(end.titleOut, 1)
  assert.equal(end.subtitleIn, 1)
})

test('computeXrayFrame rises scan line from bottom (100%) to top (0%) and reveals next photo below it', () => {
  const start = computeXrayFrame(0, 4)
  assert.equal(start.activeChapter, 0)
  assert.equal(start.scanTopPct, 100)
  assert.equal(start.beamIntensity, 0)
  assert.deepEqual(start.wipes, [1, 0, 0, 0])

  // Halfway through transition 0 -> 1
  const midFirst = computeXrayFrame(0.05 + 0.9 * (0.5 / 3), 4)
  assert.ok(midFirst.scanTopPct > 45 && midFirst.scanTopPct < 55)
  assert.ok(midFirst.beamIntensity > 0.95)
  assert.equal(midFirst.wipes[0], 1)
  assert.ok(midFirst.wipes[1] > 0.45 && midFirst.wipes[1] < 0.55)
  assert.equal(midFirst.wipes[2], 0)

  // Settled on final chapter
  const end = computeXrayFrame(1, 4)
  assert.equal(end.activeChapter, 3)
  assert.equal(end.scanTopPct, 0)
  assert.equal(end.beamIntensity < 1e-12, true)
  assert.deepEqual(end.wipes, [1, 1, 1, 1])
})

test('scrollProgressForChapter maps each chapter to an increasing progress position', () => {
  const positions = [0, 1, 2, 3].map((i) => scrollProgressForChapter(i, 4))
  for (let i = 1; i < positions.length; i++) {
    assert.ok(positions[i] > positions[i - 1])
  }
  assert.equal(computeXrayFrame(positions[2], 4).activeChapter, 2)
})
