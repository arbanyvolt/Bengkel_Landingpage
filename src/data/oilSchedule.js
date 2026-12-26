/**
 * Acuan Umum Jadwal Ganti Oli Berdasarkan Tipe & Model Motor Populer Indonesia
 *
 * Catatan penting:
 * - Angka interval (km & hari) di bawah adalah ACUAN UMUM perawatan motor harian.
 * - Kondisi nyata (macet berat, medan menanjak, kualitas oli, serta rekomendasi mekanik)
 *   dapat mempercepat jadwal penggantian. Wajib diverifikasi bersama mekanik bengkel mitra.
 */
export const oilSchedules = {
  matic: {
    typeLabel: 'Motor Matic',
    defaultIntervalKm: 2000,
    defaultIntervalDays: 60,
    note: 'Untuk motor matic, mekanik juga umumnya menyarankan cek oli gardan secara berkala (sering kali setiap 2-3 kali ganti oli mesin).',
    models: [
      { id: 'beat', name: 'Honda Beat', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'vario', name: 'Honda Vario (125 / 150 / 160)', intervalKm: 2000, intervalDays: 60, liquidCooled: true },
      { id: 'vario-125', name: 'Honda Vario 125', intervalKm: 2000, intervalDays: 60, liquidCooled: true },
      { id: 'vario-160', name: 'Honda Vario 160', intervalKm: 2500, intervalDays: 75, liquidCooled: true },
      { id: 'scoopy', name: 'Honda Scoopy', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'pcx', name: 'Honda PCX', intervalKm: 2500, intervalDays: 75, liquidCooled: true },
      { id: 'genio', name: 'Honda Genio', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'mio', name: 'Yamaha Mio', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'nmax', name: 'Yamaha NMAX', intervalKm: 2500, intervalDays: 75, liquidCooled: true },
      { id: 'aerox', name: 'Yamaha Aerox', intervalKm: 2500, intervalDays: 75, liquidCooled: true },
      { id: 'fazzio', name: 'Yamaha Fazzio / Filano', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'nex', name: 'Suzuki Nex II / Address', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'matic-lainnya', name: 'Lainnya (Other)', intervalKm: 2000, intervalDays: 60, isOther: true, liquidCooled: null },
    ],
  },
  bebek: {
    typeLabel: 'Motor Gigi Tanpa Kopling (Bebek)',
    defaultIntervalKm: 2000,
    defaultIntervalDays: 60,
    note: 'Gunakan oli sesuai spesifikasi mesin motor bebek dan cek sekalian ketegangan rantai saat ganti oli.',
    models: [
      { id: 'supra-x', name: 'Honda Supra X 125', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'revo', name: 'Honda Revo', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'blade', name: 'Honda Blade', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'jupiter', name: 'Yamaha Jupiter Z / Z1', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'vega', name: 'Yamaha Vega (ZR / Force)', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'smash', name: 'Suzuki Smash', intervalKm: 2000, intervalDays: 60, liquidCooled: false },
      { id: 'bebek-lainnya', name: 'Lainnya (Other)', intervalKm: 2000, intervalDays: 60, isOther: true, liquidCooled: null },
    ],
  },
  sport: {
    typeLabel: 'Motor Gigi Dengan Kopling (Sport)',
    defaultIntervalKm: 2500,
    defaultIntervalDays: 75,
    note: 'Motor kopling basah memerlukan oli dengan spesifikasi sesuai agar kopling tidak selip; ikuti saran mekanik untuk pemakaian berat/touring.',
    models: [
      { id: 'cb150r', name: 'Honda CB150R', intervalKm: 2500, intervalDays: 75, liquidCooled: true },
      { id: 'cbr150r', name: 'Honda CBR150R', intervalKm: 2500, intervalDays: 75, liquidCooled: true },
      { id: 'verza', name: 'Honda CB150 Verza', intervalKm: 2500, intervalDays: 75, liquidCooled: false },
      { id: 'vixion', name: 'Yamaha Vixion', intervalKm: 2500, intervalDays: 75, liquidCooled: true },
      { id: 'r15', name: 'Yamaha R15', intervalKm: 2500, intervalDays: 75, liquidCooled: true },
      { id: 'mx-king', name: 'Yamaha MX King 150', intervalKm: 2500, intervalDays: 75, liquidCooled: true },
      { id: 'satria-f150', name: 'Suzuki Satria F150', intervalKm: 2500, intervalDays: 75, liquidCooled: true },
      { id: 'klx150', name: 'Kawasaki KLX 150', intervalKm: 2500, intervalDays: 75, liquidCooled: false },
      { id: 'sport-lainnya', name: 'Lainnya (Other)', intervalKm: 2500, intervalDays: 75, isOther: true, liquidCooled: null },
    ],
  },
}

export function resolveVehicleModelLabel(vehicleType, modelId, customModelName = '') {
  const schedule = oilSchedules[vehicleType] || oilSchedules.matic
  const model = schedule.models.find((m) => m.id === modelId) || schedule.models[0]
  if (model?.isOther) {
    const custom = String(customModelName || '').trim().slice(0, 60)
    if (custom) {
      const typeShort =
        vehicleType === 'matic'
          ? 'Matic'
          : vehicleType === 'bebek'
            ? 'Manual / Bebek'
            : 'Sport / Kopling'
      return `${custom} (${typeShort})`
    }
    return `${schedule.typeLabel} (Lainnya)`
  }
  return model?.name ?? schedule.typeLabel
}

export const usagePresetOptions = [
  { id: 'ringan', label: 'Pemakaian Santai (~5 km/hari)', kmPerDay: 5 },
  { id: 'normal', label: 'Harian Dekat (~15 km/hari)', kmPerDay: 15 },
  { id: 'padat', label: 'Komuter / Kerja (~30 km/hari)', kmPerDay: 30 },
  { id: 'ojol', label: 'Jarak Jauh / Intens (~50+ km/hari)', kmPerDay: 50 },
]
