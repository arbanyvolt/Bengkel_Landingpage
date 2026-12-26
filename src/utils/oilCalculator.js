import { oilSchedules, resolveVehicleModelLabel } from '../data/oilSchedule.js'

const MS_PER_DAY = 1000 * 60 * 60 * 24

function clampFinite(value, min, max, fallback) {
  const n = Number(value)
  if (!Number.isFinite(n)) return fallback
  return Math.min(max, Math.max(min, n))
}

/**
 * Menghitung perkiraan jarak tempuh, sisa waktu, dan status ganti oli (Hijau / Kuning / Merah).
 *
 * @param {Object} params
 * @param {'matic'|'bebek'|'sport'} params.vehicleType
 * @param {string} params.modelId
 * @param {string} [params.customModelName='']
 * @param {string} params.lastChangeDate - Format YYYY-MM-DD
 * @param {'daily'|'weekly'} [params.usageMode='daily']
 * @param {number} [params.dailyKm=15]
 * @param {number} [params.weeklyTrips=5]
 * @param {number} [params.kmPerTrip=10]
 * @param {Date} [params.now=new Date()]
 */
export function calculateOilStatus({
  vehicleType = 'matic',
  modelId = '',
  customModelName = '',
  lastChangeDate,
  usageMode = 'daily',
  dailyKm = 15,
  weeklyTrips = 5,
  kmPerTrip = 10,
  now = new Date(),
}) {
  const schedule = oilSchedules[vehicleType] || oilSchedules.matic
  const model = schedule.models.find((m) => m.id === modelId)
  const intervalKm = model?.intervalKm ?? schedule.defaultIntervalKm
  const intervalDays = model?.intervalDays ?? schedule.defaultIntervalDays

  const lastDate = new Date(lastChangeDate)
  if (
    Number.isNaN(lastDate.getTime()) ||
    lastDate.getFullYear() < 2000 ||
    lastDate.getFullYear() > now.getFullYear() + 1
  ) {
    return { valid: false, error: 'Tanggal terakhir ganti oli belum valid.' }
  }

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const start = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate())
  const daysElapsed = Math.max(0, Math.floor((today - start) / MS_PER_DAY))

  const safeWeeklyTrips = clampFinite(weeklyTrips, 1, 30, 5)
  const safeKmPerTrip = clampFinite(kmPerTrip, 1, 200, 10)
  const safeDailyInput = clampFinite(dailyKm, 0.5, 300, 15)
  const safeDailyKm =
    usageMode === 'weekly'
      ? Math.max(0.5, (safeWeeklyTrips * safeKmPerTrip) / 7)
      : safeDailyInput

  const estimatedKm = Math.round(daysElapsed * safeDailyKm)
  const kmRatio = estimatedKm / intervalKm
  const timeRatio = daysElapsed / intervalDays
  const wearRatio = Math.max(kmRatio, timeRatio)

  const remainingKm = Math.max(0, intervalKm - estimatedKm)
  const remainingDaysByKm = Math.ceil(remainingKm / safeDailyKm)
  const remainingDaysByTime = Math.max(0, intervalDays - daysElapsed)
  const remainingDays = Math.min(remainingDaysByKm, remainingDaysByTime)

  const rawRecommendedDate = new Date(today.getTime() + remainingDays * MS_PER_DAY)
  const recommendedDate = Number.isNaN(rawRecommendedDate.getTime()) ? today : rawRecommendedDate

  let status = 'hijau'
  let statusLabel = 'Aman'
  let headline = 'Kondisi oli diperkirakan masih aman untuk pemakaian harian.'
  let advice = 'Tetap pantau suara mesin dan cek ulang secara berkala.'

  if (wearRatio >= 1) {
    status = 'merah'
    statusLabel = 'Sudah Saatnya Ganti'
    headline = 'Perkiraan pemakaian oli sudah mencapai atau melewati batas aman.'
    advice = 'Disarankan segera ganti oli agar pelumasan mesin tetap optimal dan tidak merembet ke komponen lain.'
  } else if (wearRatio >= 0.8 || remainingDays <= 14) {
    status = 'kuning'
    statusLabel = 'Persiapan Ganti'
    headline = `Disarankan menjadwalkan ganti oli sekitar ${
      remainingDays <= 7 ? 'minggu ini' : '1–2 minggu lagi'
    }.`
    advice = 'Oli mulai mendekati batas pakai. Siapkan waktu mampir bengkel atau konfirmasi stok oli via WhatsApp.'
  }

  return {
    valid: true,
    vehicleType,
    vehicleTypeLabel: schedule.typeLabel,
    modelName: resolveVehicleModelLabel(vehicleType, modelId, customModelName),
    intervalKm,
    intervalDays,
    daysElapsed,
    dailyKmEstimate: Number(safeDailyKm.toFixed(1)),
    estimatedKm,
    remainingKm,
    remainingDays,
    wearPercent: Math.min(100, Math.round(wearRatio * 100)),
    recommendedDate,
    status, // 'hijau' | 'kuning' | 'merah'
    statusLabel,
    headline,
    advice,
    note: schedule.note,
  }
}
