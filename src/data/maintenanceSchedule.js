import { oilSchedules } from './oilSchedule.js'

export const MAINTENANCE_DISCLAIMER =
  'Jadwal di atas merupakan acuan umum perawatan berkala motor harian di Indonesia. Tetap utamakan buku pedoman pemilik dan pemeriksaan fisik mekanik, terutama jika motor sering dipakai di kemacetan berat, hujan, atau jalan berdebu.'

export const maintenanceByVehicleType = {
  matic: [
    {
      id: 'oli-gardan',
      name: 'Oli Gardan / Transmisi',
      shortLabel: 'Oli Gardan',
      action: 'Ganti berkala',
      intervalKm: 8000,
      intervalDays: 240,
      defaultDaysAgo: 120,
      intervalLabel: 'Tiap 8.000 km atau 8 bulan (tiap 2-3x ganti oli mesin)',
      whyItMatters: 'Melumasi gir rasio di roda belakang matic agar tidak dengung atau aus.',
      warningSign: 'Muncul suara dengung halus dari area roda belakang saat melaju.',
    },
    {
      id: 'cvt-vbelt',
      name: 'Servis CVT, V-Belt & Roller',
      shortLabel: 'CVT & V-Belt',
      action: 'Cek & bersihkan',
      intervalKm: 8000,
      intervalDays: 240,
      defaultDaysAgo: 150,
      replaceKm: 24000,
      intervalLabel: 'Bersihkan tiap 8.000 km, ganti V-belt & roller tiap 20.000-24.000 km',
      whyItMatters: 'Debu CVT memicu getaran tarikan awal dan V-belt aus berisiko putus di jalan.',
      warningSign: 'Tarikan awal terasa bergetar (gredek), akselerasi berat, atau bunyi decit dari box CVT kiri.',
    },
    {
      id: 'busi-matic',
      name: 'Busi',
      shortLabel: 'Busi',
      action: 'Cek / ganti',
      intervalKm: 8000,
      intervalDays: 365,
      defaultDaysAgo: 180,
      intervalLabel: 'Cek tiap 4.000-6.000 km, ganti tiap 8.000-12.000 km (1 tahun)',
      whyItMatters: 'Menjaga pengapian stabil agar starter lancar dan konsumsi bahan bakar efisien.',
      warningSign: 'Starter panjang di pagi hari, mesin brebet, atau BBM terasa lebih boros.',
    },
    {
      id: 'filter-udara-matic',
      name: 'Filter Udara',
      shortLabel: 'Filter Udara',
      action: 'Cek / ganti',
      intervalKm: 12000,
      intervalDays: 365,
      defaultDaysAgo: 200,
      intervalLabel: 'Cek tiap 4.000-8.000 km, ganti tiap 12.000-16.000 km',
      whyItMatters: 'Menyaring debu sebelum masuk ke ruang bakar (tipe kertas modern langsung ganti bila hitam pekat).',
      warningSign: 'Tarikan terasa berat (ngempos) terutama di jalan berdebu.',
    },
    {
      id: 'rem-matic',
      name: 'Kampas & Minyak Rem',
      shortLabel: 'Rem',
      action: 'Cek rutin',
      intervalKm: 4000,
      intervalDays: 120,
      defaultDaysAgo: 75,
      intervalLabel: 'Cek tiap 2.000-4.000 km, ganti kampas saat tipis (~15.000-25.000 km), kuras minyak rem tiap 2 tahun',
      whyItMatters: 'Motor matic minim engine brake sehingga kerja rem depan dan belakang lebih berat.',
      warningSign: 'Tuas rem terasa makin dalam, muncul bunyi decit, atau jarak berhenti memanjang.',
    },
    {
      id: 'coolant-matic',
      name: 'Air Radiator (Coolant)',
      shortLabel: 'Air Radiator',
      action: 'Cek level / kuras',
      intervalKm: 12000,
      intervalDays: 365,
      defaultDaysAgo: 180,
      requiresLiquidCooling: true,
      intervalLabel: 'Cek tabung reservoir tiap 4.000 km, kuras & ganti tiap 12.000-24.000 km (1-2 tahun)',
      whyItMatters: 'Menjaga suhu mesin matic berpendingin cairan tetap stabil agar tidak overheat di kemacetan.',
      warningSign: 'Air di tabung cadangan di bawah garis Lower atau lampu indikator suhu menyala.',
    },
    {
      id: 'ban-aki-matic',
      name: 'Tekanan Ban & Tegangan Aki',
      shortLabel: 'Ban & Aki',
      action: 'Cek rutin',
      intervalKm: 4000,
      intervalDays: 90,
      defaultDaysAgo: 45,
      intervalLabel: 'Cek angin ban tiap 1-2 minggu, cek aki tiap 4.000 km',
      whyItMatters: 'Sebagian matic baru tidak memiliki kick starter sehingga kesehatan aki dan alur ban sangat penting.',
      warningSign: 'Starter elektrik lemah, klakson mengecil, atau alur ban rata menyentuh batas TWI.',
    },
  ],
  bebek: [
    {
      id: 'rantai-gir-bebek',
      name: 'Rantai & Gir (Setel & Lumasi)',
      shortLabel: 'Rantai & Gir',
      action: 'Setel & lumasi',
      intervalKm: 1000,
      intervalDays: 30,
      defaultDaysAgo: 21,
      replaceKm: 20000,
      intervalLabel: 'Setel & lumasi tiap 1.000 km (1 bulan), ganti 1 set tiap 15.000-25.000 km',
      whyItMatters: 'Rantai terbuka cepat kering dan kendur karena debu serta hujan; rawan lepas jika dibiarkan.',
      warningSign: 'Bunyi kletek-kletek, rantai cepat kendur lagi, atau gigi gir terlihat lancip.',
    },
    {
      id: 'busi-bebek',
      name: 'Busi',
      shortLabel: 'Busi',
      action: 'Cek / ganti',
      intervalKm: 8000,
      intervalDays: 365,
      defaultDaysAgo: 180,
      intervalLabel: 'Cek & bersihkan tiap 4.000 km, ganti tiap 8.000-10.000 km (1 tahun)',
      whyItMatters: 'Menjaga pengapian bersih agar mesin bebek tetap irit dan responsif.',
      warningSign: 'Mesin susah hidup saat dingin atau tarikan terasa tersendat.',
    },
    {
      id: 'filter-udara-bebek',
      name: 'Filter Udara',
      shortLabel: 'Filter Udara',
      action: 'Cek / ganti',
      intervalKm: 12000,
      intervalDays: 365,
      defaultDaysAgo: 200,
      intervalLabel: 'Cek tiap 4.000 km, ganti tiap 12.000-16.000 km',
      whyItMatters: 'Melindungi ruang bakar dari debu agar tarikan tetap ringan.',
      warningSign: 'Tarikan melemah di tanjakan dan bensin lebih cepat habis.',
    },
    {
      id: 'rem-bebek',
      name: 'Kampas Rem (Cakram & Tromol)',
      shortLabel: 'Rem',
      action: 'Cek & setel',
      intervalKm: 4000,
      intervalDays: 120,
      defaultDaysAgo: 75,
      intervalLabel: 'Cek tiap 2.000-4.000 km, ganti saat tipis (~15.000-25.000 km)',
      whyItMatters: 'Rem tromol belakang perlu penyetelan jarak main secara berkala agar pengereman tetap pakem.',
      warningSign: 'Pedal rem belakang terlalu dalam atau rem depan berbunyi gesekan saat ditekan.',
    },
    {
      id: 'klep-kopling-bebek',
      name: 'Cek Celah Klep & Kopling Ganda',
      shortLabel: 'Klep & Kopling',
      action: 'Cek mekanik',
      intervalKm: 8000,
      intervalDays: 240,
      defaultDaysAgo: 140,
      intervalLabel: 'Cek tiap 8.000-12.000 km (6-12 bulan)',
      whyItMatters: 'Motor bebek memakai kopling sentrifugal tanpa tuas tangan dan celah klep dapat berubah seiring pemakaian.',
      warningSign: 'Suara kepala mesin menggelitik kasar atau perpindahan gigi terasa menyentak.',
    },
    {
      id: 'ban-aki-bebek',
      name: 'Tekanan Ban & Tegangan Aki',
      shortLabel: 'Ban & Aki',
      action: 'Cek rutin',
      intervalKm: 4000,
      intervalDays: 90,
      defaultDaysAgo: 45,
      intervalLabel: 'Cek angin ban tiap 1-2 minggu, cek aki tiap 4.000 km',
      whyItMatters: 'Tekanan angin yang tepat menjaga kestabilan saat membawa beban harian dan mencegah ban aus sebelah.',
      warningSign: 'Alur ban menyentuh batas TWI, karet retak halus, atau lampu/klakson redup.',
    },
  ],
  sport: [
    {
      id: 'rantai-gir-sport',
      name: 'Rantai & Gir (Torsi Besar)',
      shortLabel: 'Rantai & Gir',
      action: 'Lumasi & setel',
      intervalKm: 1000,
      intervalDays: 30,
      defaultDaysAgo: 21,
      replaceKm: 20000,
      intervalLabel: 'Bersihkan & lumasi tiap 500-1.000 km, setel tiap 2.000-4.000 km, ganti 1 set tiap 20.000-25.000 km',
      whyItMatters: 'Torsi motor sport lebih tinggi sehingga rantai lebih cepat kering dan melar, terutama setelah hujan.',
      warningSign: 'Rantai berisik saat lepas gas, ketegangan tidak rata, atau mata gir meruncing.',
    },
    {
      id: 'filter-oli-sport',
      name: 'Filter Oli Mesin',
      shortLabel: 'Filter Oli',
      action: 'Ganti / bersihkan',
      intervalKm: 12000,
      intervalDays: 240,
      defaultDaysAgo: 150,
      intervalLabel: 'Ganti tiap 12.000-16.000 km atau tiap 3x ganti oli (tipe kasa dibersihkan)',
      whyItMatters: 'Menyaring gram logam halus agar sirkulasi oli mesin putaran tinggi tetap bersih.',
      warningSign: 'Belum pernah dicek/diganti setelah 3x ganti oli mesin.',
    },
    {
      id: 'kopling-sport',
      name: 'Kabel & Kampas Kopling Manual',
      shortLabel: 'Kopling',
      action: 'Cek & setel',
      intervalKm: 4000,
      intervalDays: 120,
      defaultDaysAgo: 75,
      replaceKm: 30000,
      intervalLabel: 'Cek jarak main tuas tiap 4.000 km, kampas rata-rata 20.000-40.000 km sesuai pemakaian',
      whyItMatters: 'Menjaga oper gigi tetap halus dan penyaluran tenaga ke roda belakang tidak selip.',
      warningSign: 'Tuas kopling terasa keras/longgar, susah masuk netral, atau mesin meraung namun laju lambat.',
    },
    {
      id: 'coolant-sport',
      name: 'Air Radiator (Coolant)',
      shortLabel: 'Air Radiator',
      action: 'Cek level / kuras',
      intervalKm: 12000,
      intervalDays: 365,
      defaultDaysAgo: 180,
      requiresLiquidCooling: true,
      intervalLabel: 'Cek level tiap 4.000 km, kuras & ganti tiap 12.000-24.000 km (1-2 tahun)',
      whyItMatters: 'Menjaga pendinginan mesin 150cc tetap optimal saat macet atau perjalanan jauh.',
      warningSign: 'Air di tabung reservoir di bawah garis Low atau indikator suhu sering naik.',
    },
    {
      id: 'busi-filter-sport',
      name: 'Busi & Filter Udara',
      shortLabel: 'Busi & Filter',
      action: 'Cek / ganti',
      intervalKm: 8000,
      intervalDays: 365,
      defaultDaysAgo: 180,
      intervalLabel: 'Busi: ganti tiap 8.000-12.000 km. Filter udara: ganti tiap 16.000-24.000 km',
      whyItMatters: 'Pembakaran presisi menjaga akselerasi stabil pada putaran mesin menengah hingga tinggi.',
      warningSign: 'Tarikan tersendat di RPM atas atau mesin sulit dinyalakan di pagi hari.',
    },
    {
      id: 'rem-sport',
      name: 'Kampas & Minyak Rem (Depan/Belakang)',
      shortLabel: 'Rem',
      action: 'Cek rutin',
      intervalKm: 4000,
      intervalDays: 120,
      defaultDaysAgo: 75,
      intervalLabel: 'Cek tiap 2.000-4.000 km, kuras minyak rem tiap 2 tahun',
      whyItMatters: 'Kecepatan jelajah lebih tinggi membutuhkan daya cengkeram rem dan minyak rem yang prima.',
      warningSign: 'Tuas/pedal terasa empuk (ngempos), rem berdecit, atau piringan cakram tergores.',
    },
    {
      id: 'ban-aki-sport',
      name: 'Tekanan Ban & Tegangan Aki',
      shortLabel: 'Ban & Aki',
      action: 'Cek rutin',
      intervalKm: 4000,
      intervalDays: 90,
      defaultDaysAgo: 45,
      intervalLabel: 'Cek angin ban tiap 1-2 minggu, cek aki tiap 4.000 km',
      whyItMatters: 'Tekanan ban tepat menjaga traksi saat bermanuver dan aki stabil menjaga sistem injeksi.',
      warningSign: 'Ban terasa licin di tikungan, alur rata batas TWI, atau starter melemah.',
    },
  ],
}

export function getMaintenanceItems(vehicleType, modelId) {
  const schedule = oilSchedules[vehicleType] || oilSchedules.matic
  const model = schedule.models.find((m) => m.id === modelId) || schedule.models[0]
  const rawItems = maintenanceByVehicleType[vehicleType] || maintenanceByVehicleType.matic

  const items = rawItems.reduce((acc, item) => {
    if (item.requiresLiquidCooling) {
      if (model?.liquidCooled === false) return acc
      if (model?.liquidCooled === null) {
        acc.push({
          ...item,
          conditionalNote: 'Berlaku jika motor memakai radiator / pendingin cairan.',
        })
        return acc
      }
    }
    acc.push(item)
    return acc
  }, [])

  let coolingSummary = 'Tipe pendinginan menyesuaikan model'
  if (model?.liquidCooled === true) coolingSummary = 'Berpendingin cairan (radiator)'
  else if (model?.liquidCooled === false) coolingSummary = 'Pendingin udara (tanpa radiator)'

  return { items, coolingSummary }
}

export function getMaintenanceSlides(vehicleType, modelId) {
  const schedule = oilSchedules[vehicleType] || oilSchedules.matic
  const model = schedule.models.find((m) => m.id === modelId) || schedule.models[0]
  const oilKm = model?.intervalKm ?? schedule.defaultIntervalKm
  const oilDays = model?.intervalDays ?? schedule.defaultIntervalDays
  const { items, coolingSummary } = getMaintenanceItems(vehicleType, modelId)

  const oilSlide = {
    id: 'oli-mesin',
    isOil: true,
    name: 'Oli Mesin',
    shortLabel: 'Oli Mesin',
    action: 'Ganti rutin',
    intervalKm: oilKm,
    intervalDays: oilDays,
    defaultDaysAgo: 45,
    intervalLabel: `Sekitar ${oilKm.toLocaleString('id-ID')} km atau ${oilDays} hari`,
    whyItMatters: schedule.note,
    warningSign: 'Suara mesin lebih kasar, cepat panas, atau tarikan terasa berat.',
  }

  return {
    slides: [oilSlide, ...items],
    coolingSummary,
  }
}

export function evaluateMaintenanceByOdometer(item, odometerKm) {
  if (!item || odometerKm === '' || odometerKm === null || odometerKm === undefined) return null
  const km = Number(odometerKm)
  if (!Number.isFinite(km) || km <= 0) return null

  const safeKm = Math.min(500000, Math.round(km))
  const step = Math.max(500, Number(item.intervalKm) || 4000)
  const remainder = safeKm % step
  const distanceToNext = remainder === 0 ? 0 : step - remainder
  const nextMilestone = safeKm + distanceToNext

  if (item.replaceKm && safeKm >= item.replaceKm - 1000) {
    const rStep = item.replaceKm
    const rRem = safeKm % rStep
    const distToReplace = rRem === 0 ? 0 : rStep - rRem
    if (rRem <= 1000 || distToReplace <= 1000) {
      const nextReplaceMilestone = rRem <= 1000 && rRem > 0 ? safeKm - rRem : safeKm + distToReplace
      return {
        tone: 'due',
        label: `Mendekati jadwal ganti (${nextReplaceMilestone.toLocaleString('id-ID')} km)`,
      }
    }
  }

  if (distanceToNext <= Math.min(1000, Math.round(step * 0.25))) {
    return {
      tone: 'due',
      label:
        distanceToNext === 0
          ? `Pas jadwal cek (${safeKm.toLocaleString('id-ID')} km)`
          : `Mendekati jadwal cek (${nextMilestone.toLocaleString('id-ID')} km)`,
    }
  }

  return {
    tone: 'ok',
    label: `Jadwal cek berikut sekitar ${nextMilestone.toLocaleString('id-ID')} km`,
  }
}
