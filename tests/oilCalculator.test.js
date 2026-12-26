import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateComponentStatus, calculateOilStatus } from '../src/utils/oilCalculator.js'

test('calculateOilStatus returns valid status for a valid past date', () => {
  const now = new Date(2026, 11, 26)
  const res = calculateOilStatus({
    vehicleType: 'matic',
    modelId: 'beat',
    lastChangeDate: '2026-11-11',
    dailyKm: 15,
    now,
  })
  assert.equal(res.valid, true)
  assert.equal(res.daysElapsed, 45)
  assert.equal(res.estimatedKm, 675)
  assert.equal(res.status, 'hijau')
})

test('calculateComponentStatus rejects empty string date', () => {
  const now = new Date(2026, 11, 26)
  const res = calculateComponentStatus({
    vehicleType: 'matic',
    modelId: 'beat',
    componentName: 'Oli Mesin',
    lastChangeDate: '',
    dailyKm: 15,
    now,
  })
  assert.equal(res.valid, false)
  assert.ok(res.error)
})

test('calculateOilStatus rejects future dates (tomorrow and next year)', () => {
  const now = new Date(2026, 11, 26)
  for (const futureDate of ['2026-12-27', '2027-06-15']) {
    const res = calculateOilStatus({
      vehicleType: 'matic',
      modelId: 'beat',
      lastChangeDate: futureDate,
      dailyKm: 15,
      now,
    })
    assert.equal(res.valid, false, futureDate)
    assert.equal(res.error, 'Tanggal terakhir tidak boleh di masa depan.', futureDate)
  }
})

test('calculateOilStatus handles today date with 0 days elapsed and hijau status', () => {
  const now = new Date(2026, 11, 26)
  const res = calculateOilStatus({
    vehicleType: 'matic',
    modelId: 'beat',
    lastChangeDate: '2026-12-26',
    dailyKm: 15,
    now,
  })
  assert.equal(res.valid, true)
  assert.equal(res.daysElapsed, 0)
  assert.equal(res.estimatedKm, 0)
  assert.equal(res.status, 'hijau')
})
