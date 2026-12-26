import test from 'node:test'
import assert from 'node:assert/strict'
import { workshop } from '../src/data/workshop.js'
import { getLiveWorkshopStatus } from '../src/utils/liveStatus.js'

test('BJM changes state at the exact WIB opening, Friday break and closing boundaries', () => {
  for (const [time, label, isOpen] of [
    ['07:59:59', 'Belum Buka', false],
    ['08:00:00', 'Sedang Buka', true],
    ['11:29:59', 'Sedang Buka', true],
    ['11:30:00', 'Sedang Istirahat', false],
    ['12:29:59', 'Sedang Istirahat', false],
    ['12:30:00', 'Sedang Buka', true],
    ['19:59:59', 'Sedang Buka', true],
    ['20:00:00', 'Sedang Tutup', false],
  ]) {
    const status = getLiveWorkshopStatus(workshop, new Date(`2026-12-25T${time}+07:00`))
    assert.equal(status.label, label, time)
    assert.equal(status.isOpen, isOpen, time)
  }
})

test('BJM stays open at noon outside Friday, including weekends', () => {
  for (const day of [21, 22, 23, 24, 26, 27]) {
    const status = getLiveWorkshopStatus(workshop, new Date(`2026-12-${day}T05:00:00Z`))
    assert.equal(status.isOpen, true, status.dayName)
  }
})
