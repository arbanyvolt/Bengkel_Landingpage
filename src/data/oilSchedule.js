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
      { id: 'beat', name: 'Honda Beat', intervalKm: 2000, intervalDays: 60 },
      { id: 'vario', name: 'Honda Vario (125 / 150 / 160)', intervalKm: 2000, intervalDays: 60 },
      { id: 'scoopy', name: 'Honda Scoopy', intervalKm: 2000, intervalDays: 60 },
      { id: 'pcx', name: 'Honda PCX', intervalKm: 2500, intervalDays: 75 },
      { id: 'nmax', name: 'Yamaha NMAX', intervalKm: 2500, intervalDays: 75 },
      { id: 'aerox', name: 'Yamaha Aerox', intervalKm: 2500, intervalDays: 75 },
      { id: 'mio', name: 'Yamaha Mio', intervalKm: 2000, intervalDays: 60 },
      { id: 'matic-lainnya', name: 'Matic Lainnya', intervalKm: 2000, intervalDays: 60 },
    ],
  },
  bebek: {
    typeLabel: 'Motor Gigi Tanpa Kopling (Bebek)',
    defaultIntervalKm: 2000,
    defaultIntervalDays: 60,
    note: 'Gunakan oli sesuai spesifikasi mesin motor bebek dan cek sekalian ketegangan rantai saat ganti oli.',
    models: [
      { id: 'supra-x', name: 'Honda Supra X 125', intervalKm: 2000, intervalDays: 60 },
      { id: 'revo', name: 'Honda Revo', intervalKm: 2000, intervalDays: 60 },
      { id: 'jupiter', name: 'Yamaha Jupiter Z / MX', intervalKm: 2000, intervalDays: 60 },
      { id: 'vega', name: 'Yamaha Vega', intervalKm: 2000, intervalDays: 60 },
      { id: 'bebek-lainnya', name: 'Bebek Lainnya', intervalKm: 2000, intervalDays: 60 },
    ],
  },
  sport: {
    typeLabel: 'Motor Gigi Dengan Kopling (Sport)',
    defaultIntervalKm: 2500,
    defaultIntervalDays: 75,
    note: 'Motor kopling basah memerlukan oli dengan spesifikasi sesuai agar kopling tidak selip; ikuti saran mekanik untuk pemakaian berat/touring.',
    models: [
      { id: 'cb150r', name: 'Honda CB150R', intervalKm: 2500, intervalDays: 75 },
      { id: 'cbr150r', name: 'Honda CBR150R', intervalKm: 2500, intervalDays: 75 },
      { id: 'vixion', name: 'Yamaha Vixion', intervalKm: 2500, intervalDays: 75 },
      { id: 'r15', name: 'Yamaha R15', intervalKm: 2500, intervalDays: 75 },
      { id: 'mx-king', name: 'Yamaha MX King', intervalKm: 2500, intervalDays: 75 },
      { id: 'sport-lainnya', name: 'Sport / Kopling Lainnya', intervalKm: 2500, intervalDays: 75 },
    ],
  },
}

export const usagePresetOptions = [
  { id: 'ringan', label: 'Pemakaian Santai (~5 km/hari)', kmPerDay: 5 },
  { id: 'normal', label: 'Harian Dekat (~15 km/hari)', kmPerDay: 15 },
  { id: 'padat', label: 'Komuter / Kerja (~30 km/hari)', kmPerDay: 30 },
  { id: 'ojol', label: 'Jarak Jauh / Intens (~50+ km/hari)', kmPerDay: 50 },
]
