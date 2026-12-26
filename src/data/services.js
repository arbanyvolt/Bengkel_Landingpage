import { oilSchedules } from './oilSchedule.js'

/**
 * Katalog Paket Servis, Layanan Spesialis Injeksi & Perbaikan (Data Gambaran Umum)
 *
 * Pemisahan peran:
 * - Seksi 02 (`maintenanceSchedule.js`): jadwal perawatan berkala preventif per komponen.
 * - Seksi 03 (`services.js`): paket servis komplet, spesialis injeksi/ECU, perbaikan mesin,
 *   kaki-kaki, kelistrikan, serta inspeksi & penanganan khusus.
 *
 * STATUS: GAMBARAN_UMUM - rentang harga representatif pasar bengkel independen Indonesia.
 * Wajib diperbarui sesuai tarif resmi pemilik bengkel sebelum publikasi final.
 */
export const serviceCategories = [
  { id: 'all', label: 'Semua' },
  { id: 'paket', label: 'Paket Servis' },
  { id: 'injeksi', label: 'Injeksi & ECU' },
  { id: 'mesin', label: 'Mesin & Pendingin' },
  { id: 'kaki-listrik', label: 'Kaki-Kaki & Kelistrikan' },
  { id: 'khusus', label: 'Inspeksi & Khusus' },
]

export const services = [
  {
    id: 'paket-tune-up',
    category: 'paket',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Paket Tune-Up / Servis Komplet',
    durationMinutes: 60,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 50000,
    serviceFeeMax: 95000,
    description: 'Pemeriksaan menyeluruh mesin, throttle body atau karburator, filter udara, busi, setelan rem, aki, klep atau rantai, dan pengencangan baut.',
    symptomHint: 'Servis menyeluruh berkala sekaligus sebelum motor dipakai padat harian.',
    partOptions: [
      { id: 'jasa-saja', label: 'Jasa Tune-Up Saja', priceMin: 0, priceMax: 0 },
      { id: 'plus-oli-ringan', label: 'Tune-Up + Oli & Part Ringan', priceMin: 75000, priceMax: 165000 },
    ],
  },
  {
    id: 'paket-injeksi-komplet',
    category: 'paket',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Paket Servis Injeksi Komplet',
    durationMinutes: 75,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 100000,
    serviceFeeMax: 175000,
    description: 'Bundling infus injektor, pembersihan throttle body, gurah ruang bakar, serta scan dan reset ECU agar pembakaran kembali bersih.',
    symptomHint: 'Tarikan berat, brebet, BBM terasa boros, atau lampu injeksi sempat berkedip.',
    partOptions: [
      { id: 'paket-standar', label: 'Paket Injeksi Standar', priceMin: 0, priceMax: 0 },
      { id: 'plus-busi-filter', label: 'Paket Injeksi + Busi / Filter Baru', priceMin: 65000, priceMax: 140000 },
    ],
  },
  {
    id: 'paket-cvt-anti-gredek',
    category: 'paket',
    vehicleTypes: ['matic'],
    name: 'Paket CVT Anti-Gredek (Khusus Matic)',
    durationMinutes: 50,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 35000,
    serviceFeeMax: 75000,
    description: 'Pembongkaran dan pembersihan total area CVT, pengecekan roller, V-belt, kampas ganda, dan opsi perbaikan getaran tarikan awal.',
    symptomHint: 'Tarikan awal bergetar (gredek), selip di tanjakan, atau bunyi decit dari box CVT.',
    partOptions: [
      { id: 'bersih-setting', label: 'Bersih Total & Setting CVT', priceMin: 0, priceMax: 0 },
      { id: 'plus-anti-gredek', label: 'Paket + Ganti Part Aus / Anti-Gredek', priceMin: 150000, priceMax: 450000 },
    ],
  },
  {
    id: 'scan-reset-ecu',
    category: 'injeksi',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Diagnosa Scanner & Reset ECU / Kode MIL',
    durationMinutes: 25,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 25000,
    serviceFeeMax: 50000,
    description: 'Pembacaan kode kerusakan (DTC) memakai scanner injeksi, pengecekan nilai sensor utama, serta penghapusan kode error setelah perbaikan.',
    symptomHint: 'Indikator injeksi/MIL menyala, langsam tidak stabil, atau pasca ganti sensor.',
    partOptions: [
      { id: 'scan-reset', label: 'Scan & Reset ECU Saja', priceMin: 0, priceMax: 0 },
      { id: 'plus-cek-sensor', label: 'Scan + Cek Jalur Sensor', priceMin: 25000, priceMax: 60000 },
    ],
  },
  {
    id: 'infus-injektor',
    category: 'injeksi',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Infus Injektor & Bersih Throttle Body',
    durationMinutes: 40,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 40000,
    serviceFeeMax: 75000,
    description: 'Pembersihan lubang injektor memakai cairan bertekanan tanpa bongkar total untuk melancarkan semprotan bensin serta kerak udara di throttle body.',
    symptomHint: 'Mesin tersendat saat buka gas awal, susah hidup pagi hari, atau boros bensin.',
    partOptions: [
      { id: 'infus-saja', label: 'Infus Injektor Saja', priceMin: 0, priceMax: 0 },
      { id: 'infus-tb', label: 'Infus Injektor + Bersih Throttle Body', priceMin: 30000, priceMax: 55000 },
    ],
  },
  {
    id: 'gurah-ruang-bakar',
    category: 'injeksi',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Gurah Ruang Bakar (Carbon Clean)',
    durationMinutes: 40,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 45000,
    serviceFeeMax: 95000,
    description: 'Pembersihan kerak karbon di kepala piston dan area klep melalui lubang busi untuk mengembalikan efisiensi pembakaran.',
    symptomHint: 'Mesin ngelitik, tenaga berkurang di RPM menengah, atau motor jarang diservis besar.',
    partOptions: [
      { id: 'gurah-saja', label: 'Gurah Ruang Bakar Saja', priceMin: 0, priceMax: 0 },
      { id: 'gurah-busi', label: 'Gurah + Ganti Busi Baru', priceMin: 25000, priceMax: 65000 },
    ],
  },
  {
    id: 'remap-ecu-harian',
    category: 'injeksi',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Remap ECU Standar (Optimalisasi Harian)',
    durationMinutes: 60,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 120000,
    serviceFeeMax: 250000,
    description: 'Penyetelan ulang peta bahan bakar, pengapian, dan respons gas pada ECU bawaan untuk karakter berkendara harian yang lebih halus.',
    symptomHint: 'Ingin respons tarikan bawah lebih padat tanpa mengganti ECU aftermarket.',
    partOptions: [
      { id: 'remap-110-125', label: 'Matic / Bebek 110-125cc', priceMin: 0, priceMax: 0 },
      { id: 'remap-150-160', label: 'Maxi / Sport 150-160cc', priceMin: 80000, priceMax: 200000 },
    ],
  },
  {
    id: 'atasi-overheat-waterpump',
    category: 'mesin',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    requiresLiquidCooling: true,
    name: 'Atasi Overheat & Ganti Seal Water Pump',
    durationMinutes: 120,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 100000,
    serviceFeeMax: 200000,
    description: 'Pemeriksaan sistem pendingin radiator, penggantian mechanical seal water pump yang bocor, serta kuras dan isi ulang cairan coolant.',
    symptomHint: 'Suhu mesin cepat naik, coolant berkurang cepat, atau oli berubah putih seperti kopi susu.',
    partOptions: [
      { id: 'cek-kuras-coolant', label: 'Cek Radiator & Kuras Coolant', priceMin: 45000, priceMax: 90000 },
      { id: 'ganti-seal-wp', label: 'Ganti Seal Water Pump + Coolant & Oli', priceMin: 150000, priceMax: 320000 },
    ],
  },
  {
    id: 'top-overhaul',
    category: 'mesin',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Servis Besar / Turun Mesin Ringan (Top Overhaul)',
    durationMinutes: 300,
    durationLabel: '4-8 jam (1 hari)',
    isMultiDay: true,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 200000,
    serviceFeeMax: 400000,
    description: 'Pembongkaran kepala silinder tanpa membelah mesin bawah untuk pembersihan kerak tebal, skir klep, ganti seal klep, dan paking atas.',
    symptomHint: 'Kompresi bocor, susah hidup, suara mesin atas kasar, atau asap tipis saat pagi.',
    partOptions: [
      { id: 'paking-seal-klep', label: 'Jasa + Paking & Seal Klep', priceMin: 150000, priceMax: 350000 },
      { id: 'plus-keteng', label: 'Dengan Ganti Rantai Keteng / Tensioner', priceMin: 300000, priceMax: 550000 },
    ],
  },
  {
    id: 'full-overhaul',
    category: 'mesin',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Turun Mesin Berat (Full Overhaul / Belah Mesin)',
    durationMinutes: 0,
    durationLabel: '2-4 hari kerja',
    isMultiDay: true,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 400000,
    serviceFeeMax: 750000,
    description: 'Pembongkaran mesin menyeluruh termasuk pemeriksaan kruk as, stang seher, blok silinder, piston set, dan paking set lengkap.',
    symptomHint: 'Asap putih pekat, bunyi ketukan keras di mesin bawah, atau mesin macet akibat telat oli.',
    partOptions: [
      { id: 'overhaul-110-125', label: 'Motor 110-125cc (Estimasi Part Umum)', priceMin: 450000, priceMax: 900000 },
      { id: 'overhaul-150-160', label: 'Motor 150-160cc (Estimasi Part Umum)', priceMin: 900000, priceMax: 2200000 },
    ],
  },
  {
    id: 'rebuild-shock-depan',
    category: 'kaki-listrik',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Rebuild / Servis Shockbreaker Depan',
    durationMinutes: 60,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 50000,
    serviceFeeMax: 120000,
    description: 'Pembongkaran tabung shock depan, pembersihan komponen dalam, penggantian seal bocor, serta kuras dan takar ulang oli shock sepasang.',
    symptomHint: 'Shock depan rembes oli, bantingan terlalu keras, atau sering mentok di jalan rusak.',
    partOptions: [
      { id: 'kuras-oli-shock', label: 'Kuras & Ganti Oli Shock Saja', priceMin: 25000, priceMax: 50000 },
      { id: 'seal-oli-shock', label: 'Ganti Seal + Oli Shock Sepasang', priceMin: 65000, priceMax: 130000 },
    ],
  },
  {
    id: 'kaki-kaki-handling',
    category: 'kaki-listrik',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Perbaikan Komstir, Laher Roda & Bushing',
    durationMinutes: 60,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 35000,
    serviceFeeMax: 85000,
    description: 'Penyetelan atau penggantian komstir, laher (bearing) roda, serta bushing swing arm atau engine mounting agar motor kembali stabil.',
    symptomHint: 'Setang terasa kaku/bunyi tek-tek, roda oleng, atau belakang motor geol saat menikung.',
    partOptions: [
      { id: 'setel-laher', label: 'Setel Komstir / Ganti Laher Roda', priceMin: 35000, priceMax: 95000 },
      { id: 'komstir-bushing', label: 'Ganti Komstir Set / Bushing Engine Mounting', priceMin: 90000, priceMax: 210000 },
    ],
  },
  {
    id: 'perbaikan-kelistrikan-spul',
    category: 'kaki-listrik',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Troubleshooting Kelistrikan, Soket Spul & Kiprok',
    durationMinutes: 90,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 45000,
    serviceFeeMax: 120000,
    description: 'Pelacakan jalur kabel korsleting, pengecekan pengisian spul dan kiprok, serta perbaikan soket 3-fase spul yang hangus atau meleleh.',
    symptomHint: 'Aki cepat tekor meski baru, sekring putus terus, atau muncul kode error 12 / 46.',
    partOptions: [
      { id: 'soket-pengisian', label: 'Cek Pengisian / Perbaikan Soket Spul', priceMin: 35000, priceMax: 100000 },
      { id: 'urut-kiprok', label: 'Urut Kabel / Ganti Kiprok', priceMin: 100000, priceMax: 350000 },
    ],
  },
  {
    id: 'servis-dinamo-starter',
    category: 'kaki-listrik',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Servis Dinamo Starter (Ganti Arang)',
    durationMinutes: 45,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 30000,
    serviceFeeMax: 65000,
    description: 'Pembongkaran dan pembersihan dinamo starter, pengecekan komutator, serta penggantian arang starter yang sudah tipis atau macet.',
    symptomHint: 'Tombol starter hanya bunyi cetek atau putaran lemah padahal tegangan aki normal.',
    partOptions: [
      { id: 'arang-starter', label: 'Bersihkan & Ganti Arang Starter', priceMin: 25000, priceMax: 55000 },
      { id: 'ganti-dinamo', label: 'Perbaikan / Ganti Dinamo Starter', priceMin: 120000, priceMax: 260000 },
    ],
  },
  {
    id: 'checkup-pra-touring',
    category: 'khusus',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'General Check-Up Pra-Touring / Mudik',
    durationMinutes: 50,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 50000,
    serviceFeeMax: 120000,
    description: 'Pengecekan menyeluruh sistem rem, ban, kaki-kaki, CVT atau rantai, aki, lampu, coolant, dan cairan utama sebelum perjalanan jauh.',
    symptomHint: 'Persiapan aman sebelum perjalanan luar kota, touring, atau mudik jarak jauh.',
    partOptions: [
      { id: 'cek-menyeluruh', label: 'Cek Menyeluruh Saja', priceMin: 0, priceMax: 0 },
      { id: 'plus-setel-pelumas', label: 'Check-Up + Penyetelan & Pelumasan', priceMin: 35000, priceMax: 85000 },
    ],
  },
  {
    id: 'penanganan-pasca-banjir',
    category: 'khusus',
    vehicleTypes: ['matic', 'bebek', 'sport'],
    name: 'Penanganan Motor Pasca-Banjir',
    durationMinutes: 180,
    durationLabel: '2 jam - 1 hari',
    isMultiDay: true,
    priceStatus: 'GAMBARAN_UMUM',
    serviceFeeMin: 120000,
    serviceFeeMax: 300000,
    description: 'Evakuasi air dari knalpot, ruang CVT atau filter, kuras oli mesin, pembersihan injektor, serta pengeringan soket kelistrikan utama.',
    symptomHint: 'Motor terendam banjir atau mogok setelah menerobos genangan dalam.',
    partOptions: [
      { id: 'banjir-ringan', label: 'Ringan (Kuras Oli, CVT/Filter & Soket)', priceMin: 100000, priceMax: 300000 },
      { id: 'banjir-berat', label: 'Berat (Indikasi Air Masuk Ruang Bakar)', priceMin: 450000, priceMax: 1200000 },
    ],
  },
]

export function isServiceAvailableForVehicle(svc, vehicleType, modelId) {
  if (!svc || !Array.isArray(svc.vehicleTypes) || !svc.vehicleTypes.includes(vehicleType)) {
    return false
  }
  if (svc.requiresLiquidCooling) {
    const schedule = oilSchedules[vehicleType] || oilSchedules.matic
    const model = schedule.models.find((m) => m.id === modelId) || schedule.models[0]
    if (model?.liquidCooled === false) return false
  }
  return true
}

export const sparePartCatalog = [
  { id: 'part-oli', category: 'Oli & Cairan', name: 'Oli Mesin (Matic / Bebek / Sport)', note: 'Beragam tingkat kekentalan' },
  { id: 'part-coolant', category: 'Oli & Cairan', name: 'Coolant & Seal Water Pump', note: 'Motor berpendingin cairan' },
  { id: 'part-kampas', category: 'Rem & Kaki-kaki', name: 'Kampas & Minyak Rem DOT 3 / 4', note: 'Cakram & tromol' },
  { id: 'part-kaki', category: 'Rem & Kaki-kaki', name: 'Bearing, Komstir & Seal Shock', note: 'Konfirmasi tipe motor' },
  { id: 'part-ban', category: 'Rem & Kaki-kaki', name: 'Ban Luar & Ban Dalam', note: 'Konfirmasi ukuran ban' },
  { id: 'part-cvt', category: 'Penggerak', name: 'V-Belt, Roller & Kampas Ganda', note: 'Tersedia tipe populer' },
  { id: 'part-rantai', category: 'Penggerak', name: 'Rantai & Paket Gir', note: 'Motor bebek & sport' },
  { id: 'part-aki-lampu', category: 'Kelistrikan', name: 'Aki Kering, Busi, Soket & Kiprok', note: 'Cek stok via WA' },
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
  return `${formatRupiah(min)} - ${formatRupiah(max)}`
}
