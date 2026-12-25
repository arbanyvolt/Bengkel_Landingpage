/**
 * Katalog Layanan & Spare Part Bengkel (Data Gambaran Umum)
 *
 * STATUS: GAMBARAN_UMUM — rentang harga representatif bengkel independen Indonesia.
 * Wajib diperbarui sesuai tarif resmi pemilik bengkel sebelum publikasi final.
 */
export const serviceCategories = [
  { id: 'all', label: 'Semua' },
  { id: 'rutin', label: 'Perawatan Rutin' },
  { id: 'penggerak', label: 'CVT / Rantai' },
  { id: 'kaki', label: 'Rem & Ban' },
  { id: 'kelistrikan', label: 'Aki & Lampu' },
]

export const services = [
  {
    id: 'ganti-oli-mesin',
    category: 'rutin',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Ganti Oli Mesin',
    durationMinutes: 15,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 10000,
    serviceFeeMax: 15000,
    description: 'Penggantian oli mesin sesuai spesifikasi tipe motor, termasuk pengecekan volume dan baut pembuangan.',
    partOptions: [
      { id: 'oli-standar', label: 'Oli Standar Harian', priceMin: 45000, priceMax: 60000 },
      { id: 'oli-sintetik', label: 'Oli Sintetik', priceMin: 65000, priceMax: 95000 },
    ],
  },
  {
    id: 'servis-penggerak',
    category: 'penggerak',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Servis CVT / Setel & Lumasi Rantai',
    durationMinutes: 45,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 25000,
    serviceFeeMax: 45000,
    description: 'Pembersihan ruang CVT, cek roller & v-belt (matic), atau pembersihan, pelumasan, & setel rantai-gir (bebek/sport).',
    partOptions: [
      { id: 'jasa-saja', label: 'Pembersihan / Setel Saja', priceMin: 0, priceMax: 0 },
      { id: 'cek-ganti-part', label: 'Dengan Penggantian Part Umum', priceMin: 35000, priceMax: 135000 },
    ],
  },
  {
    id: 'cek-ganti-rem',
    category: 'kaki',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Cek & Ganti Kampas / Minyak Rem',
    durationMinutes: 30,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 15000,
    serviceFeeMax: 30000,
    description: 'Pemeriksaan ketebalan kampas depan/belakang, kondisi cakram atau tromol, dan ketinggian minyak rem.',
    partOptions: [
      { id: 'kampas-std', label: 'Kampas Rem Standar', priceMin: 30000, priceMax: 55000 },
      { id: 'minyak-rem', label: 'Tambah / Kuras Minyak Rem', priceMin: 15000, priceMax: 30000 },
    ],
  },
  {
    id: 'cek-ganti-ban',
    category: 'kaki',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Cek / Tambal / Ganti Ban',
    durationMinutes: 25,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 15000,
    serviceFeeMax: 25000,
    description: 'Pengecekan batas keausan TWI, tekanan angin, tambal tubeless/dalam, atau pemasangan ban baru.',
    partOptions: [
      { id: 'tambal-cek', label: 'Cek & Tambal / Angin', priceMin: 0, priceMax: 15000 },
      { id: 'ganti-ban', label: 'Ban Luar Baru (menyesuaikan ukuran)', priceMin: 160000, priceMax: 320000 },
    ],
  },
  {
    id: 'cek-kelistrikan-lampu',
    category: 'kelistrikan',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Cek & Ganti Lampu / Bohlam / Sein',
    durationMinutes: 20,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 10000,
    serviceFeeMax: 20000,
    description: 'Pemeriksaan lampu utama, lampu rem belakang, sein kiri/kanan, sakelar, dan soket kabel.',
    partOptions: [
      { id: 'bohlam-std', label: 'Bohlam Standar', priceMin: 15000, priceMax: 30000 },
      { id: 'lampu-led', label: 'Opsi LED (cek kecocokan)', priceMin: 45000, priceMax: 95000 },
    ],
  },
  {
    id: 'cek-ganti-aki',
    category: 'kelistrikan',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Cek Tegangan & Ganti Aki',
    durationMinutes: 20,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 10000,
    serviceFeeMax: 20000,
    description: 'Pengukuran voltase aki, sistem pengisian, serta pembersihan terminal agar starter kembali lancar.',
    partOptions: [
      { id: 'cek-saja', label: 'Cek & Bersih Terminal', priceMin: 0, priceMax: 0 },
      { id: 'aki-baru', label: 'Ganti Aki Kering (sesuai tipe)', priceMin: 170000, priceMax: 290000 },
    ],
  },
]

export const sparePartCatalog = [
  { id: 'part-oli', category: 'Oli & Cairan', name: 'Oli Mesin (Matic / Bebek / Sport)', note: 'Beragam tingkat kekentalan' },
  { id: 'part-gardan', category: 'Oli & Cairan', name: 'Oli Gardan (Khusus Matic)', note: 'Disarankan berkala' },
  { id: 'part-kampas', category: 'Rem & Kaki-kaki', name: 'Kampas Rem Depan / Belakang', note: 'Cakram & tromol' },
  { id: 'part-minyak-rem', category: 'Rem & Kaki-kaki', name: 'Minyak Rem DOT 3 / DOT 4', note: 'Sesuai spesifikasi' },
  { id: 'part-ban', category: 'Rem & Kaki-kaki', name: 'Ban Luar & Ban Dalam', note: 'Konfirmasi ukuran ban' },
  { id: 'part-cvt', category: 'Penggerak', name: 'V-Belt, Roller & Kampas Ganda', note: 'Tersedia tipe populer' },
  { id: 'part-rantai', category: 'Penggerak', name: 'Rantai & Paket Gir', note: 'Motor bebek & sport' },
  { id: 'part-aki-lampu', category: 'Kelistrikan', name: 'Aki Kering, Bohlam & Busi', note: 'Cek stok via WA' },
]

export function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatRupiahRange(min, max) {
  if (min === 0 && max === 0) return 'Rp0 (hanya jasa)'
  if (min === max) return formatRupiah(min)
  return `${formatRupiah(min)} – ${formatRupiah(max)}`
}
