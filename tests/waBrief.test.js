import test from 'node:test'
import assert from 'node:assert/strict'
import { workshop } from '../src/data/workshop.js'
import {
  buildWhatsAppMessage,
  formatPreferredVisitTime,
  getVisitScheduleNotice,
} from '../src/utils/waBrief.js'

test('formatPreferredVisitTime formats valid date and time combinations in Indonesian', () => {
  assert.equal(
    formatPreferredVisitTime('2026-12-26', '09:30'),
    'Sabtu, 26 Desember 2026 pukul 09.30 WIB'
  )
  assert.equal(
    formatPreferredVisitTime('2026-12-26', ''),
    'Sabtu, 26 Desember 2026'
  )
  assert.equal(
    formatPreferredVisitTime('', '14:05'),
    'Pukul 14.05 WIB'
  )
  assert.equal(formatPreferredVisitTime('', ''), '')
})

test('formatPreferredVisitTime rejects invalid dates and times safely', () => {
  assert.equal(formatPreferredVisitTime('2026-02-31', ''), '')
  assert.equal(formatPreferredVisitTime('not-a-date', ''), '')
  assert.equal(formatPreferredVisitTime('', '25:99'), '')
  assert.equal(formatPreferredVisitTime('', '9:30'), '')
  assert.equal(formatPreferredVisitTime('2026-02-31', '09:30'), 'Pukul 09.30 WIB')
  assert.equal(
    formatPreferredVisitTime('2026-12-26', '25:99'),
    'Sabtu, 26 Desember 2026'
  )
})

test('getVisitScheduleNotice returns null for valid operating hours and notices for break/closed', () => {
  assert.equal(getVisitScheduleNotice(workshop, '2026-12-26', '10:00'), null)
  assert.equal(getVisitScheduleNotice(workshop, '', '15:00'), null)
  assert.equal(getVisitScheduleNotice(workshop, '2026-12-25', '09:30'), null)
  assert.equal(getVisitScheduleNotice(workshop, '2026-12-25', '12:30'), null)
  assert.equal(getVisitScheduleNotice(workshop, '2026-12-26', ''), null)

  const fridayBreak = getVisitScheduleNotice(workshop, '2026-12-25', '12:00')
  assert.ok(fridayBreak)
  assert.match(fridayBreak, /Jumat/i)
  assert.match(fridayBreak, /istirahat/i)
  assert.ok(fridayBreak.includes('11.30'))
  assert.ok(fridayBreak.includes('12.30'))
  assert.ok(!fridayBreak.includes('—'))

  const afterClose = getVisitScheduleNotice(workshop, '2026-12-26', '21:00')
  assert.ok(afterClose)
  assert.match(afterClose, /di luar jam buka/i)
  assert.ok(afterClose.includes('08.00'))
  assert.ok(afterClose.includes('20.00'))

  const beforeOpen = getVisitScheduleNotice(workshop, '2026-12-26', '07:00')
  assert.ok(beforeOpen)
  assert.match(beforeOpen, /di luar jam buka/i)
  assert.ok(beforeOpen.includes('08.00'))
  assert.ok(beforeOpen.includes('20.00'))

  const closedDay = getVisitScheduleNotice(
    { hours: { 0: null, 1: { open: '08:00', close: '17:00' } } },
    '2026-12-27',
    '10:00'
  )
  assert.ok(closedDay)
  assert.match(closedDay, /Minggu/i)
  assert.match(closedDay, /tutup/i)

  assert.equal(getVisitScheduleNotice({}, '2026-12-26', '21:00'), null)
})

test('buildWhatsAppMessage includes formatted Rencana Datang line', () => {
  const preferredVisitTime = formatPreferredVisitTime('2026-12-26', '09:30')
  const msg = buildWhatsAppMessage({
    workshop,
    vehicleLabel: 'Honda Beat',
    preferredVisitTime,
  })
  assert.ok(msg.includes('• Rencana Datang: Sabtu, 26 Desember 2026 pukul 09.30 WIB'))
})
