/**
 * Skema Katalog Layanan & Spare Part Bengkel
 *
 * ATURAN KETAT:
 * - Selama harga resmi belum dikonfirmasi pemilik bengkel, biarkan priceStatus: 'MENUNGGU_KONFIRMASI'
 *   dan nilai harga bernilai null. UI wajib menampilkan label jujur "Konfirmasi via WA"
 *   (DILARANG mengarang angka rupiah!).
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
    priceStatus: 'MENUNGGU_KONFIRMASI',
    serviceFeeMin: null,
    serviceFeeMax: null,
    description: 'Penggantian oli mesin sesuai spesifikasi tipe motor, termasuk pemeriksaan volume & baut pembuangan.',
    partOptions: [
      { id: 'oli-standar', label: 'Oli Standar / Rekomendasi Harian', priceMin: null, priceMax: null },
      { id: 'oli-premium', label: 'Oli Sintetik / Performa Lebih Stabil', priceMin: null, priceMax: null },
    ],
  },
  {
    id: 'servis-penggerak',
    category: 'penggerak',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Servis CVT / Setel & Lumasi Rantai',
    durationMinutes: 45,
    priceStatus: 'MENUNGGU_KONFIRMASI',
    serviceFeeMin: null,
    serviceFeeMax: null,
    description: 'Pembersihan & cek komponen CVT untuk matic, atau pembersihan, pelumasan, & penyetelan rantai-gir untuk bebek/sport.',
    partOptions: [
      { id: 'jasa-saja', label: 'Pembersihan / Penyetelan Saja', priceMin: null, priceMax: null },
      { id: 'cek-part', label: 'Dengan Penggantian Part (jika aus)', priceMin: null, priceMax: null },
    ],
  },
  {
    id: 'cek-ganti-rem',
    category: 'kaki',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Cek & Ganti Kampas / Minyak Rem',
    durationMinutes: 30,
    priceStatus: 'MENUNGGU_KONFIRMASI',
    serviceFeeMin: null,
    serviceFeeMax: null,
    description: 'Pemeriksaan ketebalan kampas rem depan/belakang, kondisi cakram/tromol, dan ketinggian minyak rem.',
    partOptions: [
      { id: 'kampas-std', label: 'Kampas Rem Standar', priceMin: null, priceMax: null },
      { id: 'minyak-rem', label: 'Tambah / Kuras Minyak Rem', priceMin: null, priceMax: null },
    ],
  },
  {
    id: 'cek-ganti-ban',
    category: 'kaki',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Pemeriksaan / Tambal / Ganti Ban',
    durationMinutes: 25,
    priceStatus: 'MENUNGGU_KONFIRMASI',
    serviceFeeMin: null,
    serviceFeeMax: null,
    description: 'Cek keausan alur TWI, tekanan angin, tambal ban, atau pemasangan ban baru.',
    partOptions: [
      { id: 'tambal-cek', label: 'Cek & Tambal / Angin', priceMin: null, priceMax: null },
      { id: 'ganti-ban', label: 'Penggantian Ban Baru (sesuai ukuran)', priceMin: null, priceMax: null },
    ],
  },
  {
    id: 'cek-kelistrikan-lampu',
    category: 'kelistrikan',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Cek & Ganti Lampu / Bohlam / Sein',
    durationMinutes: 20,
    priceStatus: 'MENUNGGU_KONFIRMASI',
    serviceFeeMin: null,
    serviceFeeMax: null,
    description: 'Pemeriksaan lampu utama, lampu rem belakang, sein, sakelar, dan soket kelistrikan.',
    partOptions: [
      { id: 'bohlam-std', label: 'Bohlam Standar', priceMin: null, priceMax: null },
      { id: 'lampu-led', label: 'Opsi LED (cek kecocokan motor)', priceMin: null, priceMax: null },
    ],
  },
  {
    id: 'cek-ganti-aki',
    category: 'kelistrikan',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Cek Tegangan & Ganti Aki',
    durationMinutes: 20,
    priceStatus: 'MENUNGGU_KONFIRMASI',
    serviceFeeMin: null,
    serviceFeeMax: null,
    description: 'Pengecekan voltase aki & pengisian untuk memastikan penyebab starter/kelistrikan melemah.',
    partOptions: [
      { id: 'cek-saja', label: 'Pengecekan & Bersih Terminal', priceMin: null, priceMax: null },
      { id: 'aki-baru', label: 'Ganti Aki Kering / Sesuai Tipe', priceMin: null, priceMax: null },
    ],
  },
]

export const sparePartCatalog = [
  { id: 'part-oli', category: 'Oli & Cairan', name: 'Oli Mesin (Matic / Bebek / Sport)', stockNote: 'Konfirmasi stok via WA' },
  { id: 'part-gardan', category: 'Oli & Cairan', name: 'Oli Gardan (Matic)', stockNote: 'Konfirmasi stok via WA' },
  { id: 'part-kampas', category: 'Rem & Kaki-kaki', name: 'Kampas Rem Depan / Belakang', stockNote: 'Konfirmasi stok via WA' },
  { id: 'part-minyak-rem', category: 'Rem & Kaki-kaki', name: 'Minyak Rem', stockNote: 'Konfirmasi stok via WA' },
  { id: 'part-ban', category: 'Rem & Kaki-kaki', name: 'Ban Luar / Ban Dalam', stockNote: 'Konfirmasi ukuran & stok' },
  { id: 'part-cvt', category: 'Penggerak', name: 'V-Belt, Roller & Kampas Ganda', stockNote: 'Konfirmasi tipe motor' },
  { id: 'part-rantai', category: 'Penggerak', name: 'Rantai & Paket Gir', stockNote: 'Konfirmasi tipe motor' },
  { id: 'part-aki-lampu', category: 'Kelistrikan', name: 'Aki, Bohlam Lampu & Busi', stockNote: 'Konfirmasi stok via WA' },
]
