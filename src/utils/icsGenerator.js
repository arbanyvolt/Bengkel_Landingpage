function formatDateICS(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}${m}${d}`
}

function escapeICS(text = '') {
  return String(text).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
}

/**
 * Menghasilkan file .ics pengingat ganti oli untuk diimpor ke Google/Apple Calendar
 * 100% client-side tanpa server atau akun.
 */
export function buildOilReminderICS({ brandName, modelName, recommendedDate, estimatedKm, intervalKm }) {
  const startStr = formatDateICS(recommendedDate)
  const nextDay = new Date(recommendedDate.getTime() + 24 * 60 * 60 * 1000)
  const endStr = formatDateICS(nextDay)
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const uid = `oli-${startStr}-${Math.random().toString(36).slice(2, 9)}@bengkel-landingpage`

  const summary = `Pengingat Ganti Oli — ${modelName}`
  const description = [
    `Perkiraan jadwal ganti oli berikutnya untuk ${modelName}.`,
    `Estimasi pemakaian saat dicek: ~${estimatedKm} km dari acuan ${intervalKm} km.`,
    `Bengkel rujukan: ${brandName}.`,
    'Catatan: ini pengingat perkiraan, tetap sesuaikan dengan kondisi nyata motor.',
  ].join('\n')

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//VIBEIT2026//Bengkel UMKM Reminder//ID',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${startStr}`,
    `DTEND;VALUE=DATE:${endStr}`,
    `SUMMARY:${escapeICS(summary)}`,
    `DESCRIPTION:${escapeICS(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export function downloadOilReminderICS(params) {
  const content = buildOilReminderICS(params)
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `pengingat-ganti-oli-${params.modelName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
