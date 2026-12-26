const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

function parseValidDate(visitDate) {
  if (typeof visitDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(visitDate)) {
    return null
  }
  const [y, m, d] = visitDate.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d))
  if (
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    return null
  }
  return { date, dayIdx: date.getUTCDay() }
}

function parseValidTime(visitTime) {
  if (typeof visitTime !== 'string' || !/^\d{2}:\d{2}$/.test(visitTime)) {
    return null
  }
  const [h, m] = visitTime.split(':').map(Number)
  if (h < 0 || h > 23 || m < 0 || m > 59) {
    return null
  }
  return { hhmm: visitTime, h, m, minutes: h * 60 + m }
}

function formatMinutesToWib(totalMinutes) {
  const h = String(Math.floor(totalMinutes / 60)).padStart(2, '0')
  const m = String(totalMinutes % 60).padStart(2, '0')
  return `${h}.${m}`
}

/**
 * Memformat tanggal (YYYY-MM-DD) dan jam (HH:MM) rencana datang ke bahasa Indonesia.
 */
export function formatPreferredVisitTime(visitDate, visitTime) {
  const parsedDate = parseValidDate(visitDate)
  const parsedTime = parseValidTime(visitTime)

  let formattedDate = ''
  if (parsedDate) {
    formattedDate = new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(parsedDate.date)
  }

  const formattedTime = parsedTime
    ? `${parsedTime.hhmm.replace(':', '.')} WIB`
    : ''

  if (formattedDate && formattedTime) return `${formattedDate} pukul ${formattedTime}`
  if (formattedDate) return formattedDate
  if (formattedTime) return `Pukul ${formattedTime}`
  return ''
}

/**
 * Memberi catatan ramah jika rencana jam datang berada di luar jam operasional
 * atau saat jeda istirahat (misal istirahat Jumat) berdasarkan src/data/workshop.js.
 */
export function getVisitScheduleNotice(workshop, visitDate, visitTime) {
  const parsedTime = parseValidTime(visitTime)
  if (!parsedTime || !workshop?.hours) return null

  const parsedDate = parseValidDate(visitDate)
  const dayIdx = parsedDate ? parsedDate.dayIdx : 1
  const dayName = DAY_NAMES[dayIdx]
  const dayHours = workshop.hours[dayIdx]

  if (dayHours === null) {
    return `Catatan: Pada hari ${dayName} bengkel tutup.`
  }
  if (dayHours === undefined) return null

  const rawList = Array.isArray(dayHours) ? dayHours : [dayHours]
  const sessions = rawList
    .map((s) => {
      const open = parseValidTime(s?.open)
      const close = parseValidTime(s?.close)
      if (!open || !close || close.minutes <= open.minutes) return null
      return { open: open.minutes, close: close.minutes }
    })
    .filter(Boolean)
    .sort((a, b) => a.open - b.open)

  if (sessions.length === 0) {
    return Array.isArray(dayHours) ? `Catatan: Pada hari ${dayName} bengkel tutup.` : null
  }

  const earliestOpen = sessions[0].open
  const latestClose = sessions.reduce((max, s) => Math.max(max, s.close), sessions[0].close)
  const t = parsedTime.minutes

  if (parsedDate) {
    for (let i = 0; i < sessions.length - 1; i += 1) {
      const prev = sessions[i]
      const next = sessions[i + 1]
      if (prev.close <= t && t < next.open) {
        return `Catatan: Pada hari ${dayName} bengkel istirahat pukul ${formatMinutesToWib(prev.close)} - ${formatMinutesToWib(next.open)} WIB.`
      }
    }
  }

  if (t < earliestOpen || t >= latestClose) {
    return `Catatan: Di luar jam buka bengkel (${formatMinutesToWib(earliestOpen)} - ${formatMinutesToWib(latestClose)} WIB).`
  }

  return null
}

function sanitizeBriefText(text, maxLen) {
  return String(text || '')
    .replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen)
}

/**
 * Menyusun pesan WhatsApp terstruktur dari seluruh modul interaktif
 * (Anatomi Motor 2D + Kalkulator Ganti Oli + Estimasi Servis/Spare Part).
 */
export function buildWhatsAppMessage({
  workshop,
  vehicleLabel,
  selectedPart,
  oilResult,
  selectedMaintenance = [],
  selectedServices = [],
  preferredVisitTime = '',
  extraNote = '',
}) {
  const safeVehicle = sanitizeBriefText(vehicleLabel, 80)
  const safePartLabel = sanitizeBriefText(selectedPart?.label, 80)
  const safeVisitTime = sanitizeBriefText(preferredVisitTime, 80)
  const safeExtraNote = sanitizeBriefText(extraNote, 250)

  const lines = [`Halo ${workshop.brandName}, saya ingin konsultasi servis motor:`]

  if (safeVehicle) lines.push(`• Tipe/Model Motor: ${safeVehicle}`)
  if (safePartLabel) {
    lines.push(`• Area yang Diperiksa (Anatomi 2D): ${safePartLabel}`)
  }
  if (oilResult?.valid) {
    lines.push(
      `• Hasil Cek Oli: ${oilResult.statusLabel} (~${oilResult.estimatedKm} km / ${oilResult.daysElapsed} hari sejak ganti terakhir)`
    )
  }
  if (selectedMaintenance.length > 0) {
    lines.push('• Cek Perawatan Berkala:')
    for (const item of selectedMaintenance) {
      const cleanItem = sanitizeBriefText(item, 80)
      if (cleanItem) lines.push(`  - ${cleanItem}`)
    }
  }
  if (selectedServices.length > 0) {
    lines.push('• Rencana Layanan / Cek:')
    for (const svc of selectedServices) {
      lines.push(`  - ${svc.name}${svc.optionLabel ? ` (${svc.optionLabel})` : ''}`)
    }
  }
  if (safeVisitTime) lines.push(`• Rencana Datang: ${safeVisitTime}`)
  if (safeExtraNote) lines.push(`• Keluhan Tambahan: ${safeExtraNote}`)

  lines.push('')
  lines.push('Mohon info jadwal, stok part, dan konfirmasi biaya (estimasi web bersifat perkiraan awal). Terima kasih.')
  return lines.join('\n')
}

export function buildWhatsAppUrl(whatsappNumber, message) {
  const cleanNumber = String(whatsappNumber || '').replace(/[^\d]/g, '')
  const encoded = encodeURIComponent(message)
  if (!cleanNumber) return null
  return `https://wa.me/${cleanNumber}?text=${encoded}`
}
