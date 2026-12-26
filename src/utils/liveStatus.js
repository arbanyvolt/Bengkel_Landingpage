const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

function toMinutes(hhmm) {
  const [h, m] = String(hhmm).split(':').map(Number)
  return h * 60 + m
}

/**
 * Menghitung status buka/tutup bengkel saat ini dalam zona waktu WIB (Asia/Jakarta).
 */
export function getLiveWorkshopStatus(workshop, now = new Date()) {
  const tz = workshop?.timezone || 'Asia/Jakarta'
  let dayIndex, hour, minute
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now)
    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
    const dayKey = parts.find((p) => p.type === 'weekday')?.value || 'Mon'
    dayIndex = weekdayMap[dayKey] ?? now.getDay()
    hour = Number(parts.find((p) => p.type === 'hour')?.value ?? now.getHours())
    minute = Number(parts.find((p) => p.type === 'minute')?.value ?? now.getMinutes())
  } catch {
    const wib = new Date(now.getTime() + 7 * 60 * 60 * 1000)
    dayIndex = wib.getUTCDay()
    hour = wib.getUTCHours()
    minute = wib.getUTCMinutes()
  }
  const currentMins = hour * 60 + minute

  const todayHours = workshop?.hours?.[dayIndex]
  if (todayHours) {
    const openMins = toMinutes(todayHours.open)
    const closeMins = toMinutes(todayHours.close)

    if (currentMins >= openMins && currentMins < closeMins) {
      return {
        isOpen: true,
        label: 'Sedang Buka',
        detail: `Tutup pukul ${todayHours.close.replace(':', '.')} WIB`,
        todayWindow: `${todayHours.open.replace(':', '.')} – ${todayHours.close.replace(':', '.')} WIB`,
        dayName: DAY_NAMES[dayIndex],
      }
    }

    if (currentMins < openMins) {
      return {
        isOpen: false,
        label: 'Belum Buka',
        detail: `Buka hari ini ${todayHours.open.replace(':', '.')} WIB`,
        todayWindow: `${todayHours.open.replace(':', '.')} – ${todayHours.close.replace(':', '.')} WIB`,
        dayName: DAY_NAMES[dayIndex],
      }
    }
  }

  // Cari hari buka berikutnya
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextIdx = (dayIndex + offset) % 7
    const nextHours = workshop?.hours?.[nextIdx]
    if (nextHours) {
      return {
        isOpen: false,
        label: 'Sedang Tutup',
        detail: `Buka ${offset === 1 ? 'besok' : DAY_NAMES[nextIdx]} ${nextHours.open.replace(':', '.')} WIB`,
        todayWindow: todayHours
          ? `${todayHours.open.replace(':', '.')} – ${todayHours.close.replace(':', '.')} WIB`
          : 'Libur',
        dayName: DAY_NAMES[dayIndex],
      }
    }
  }

  return {
    isOpen: false,
    label: 'Tutup',
    detail: 'Cek jadwal operasional',
    todayWindow: '-',
    dayName: DAY_NAMES[dayIndex],
  }
}
