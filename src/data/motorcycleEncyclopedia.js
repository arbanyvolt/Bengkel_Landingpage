/**
 * Ringkasan terstruktur dari ASSET IMAGE/ensiklopedia-bedah-motor-indonesia.md
 * Digunakan sebagai referensi konteks untuk Asisten AI (/api/chat) dan Panduan Lokal.
 */

export const motorcycleProfiles = [
  {
    id: 'beat',
    name: 'Honda BeAT 110 eSP',
    category: 'matic',
    pattern: /\bbeat\b/i,
    spec: '109,5cc SOHC 2V, udara (kipas), rangka eSAF, oli 0,65L',
    issues: [
      'CVT gredek/getar tarikan awal (debu mangkok, karet damper keras, kampas ganda; servis tiap 3.000-5.000 km).',
      'Rangka eSAF rawan korosi/karat di sambungan dek bawah (cek tiap 6 bulan, keringkan setelah hujan/cuci).',
      'Komstir oblak/bunyi tek-tek saat ngerem atau lewat lubang (cek tiap 12.000 km).',
      'PGM-FI brebet/boros (TB berkerak, injektor atau filter fuel pump kotor; servis tiap 10.000 km).',
      'Aki 12V-3Ah cepat drop jika ISS sering aktif di macet.',
    ],
  },
  {
    id: 'scoopy',
    name: 'Honda Scoopy 110 eSP',
    category: 'matic',
    pattern: /\bscoopy\b/i,
    spec: '109,5cc SOHC 2V, udara (kipas), rangka eSAF, velg 12 inci, Smart Key/ISS',
    issues: [
      'Aki soak lebih cepat karena beban Smart Key/SCU, ISS, dan charger (cek tiap 3-6 bulan, ganti baterai remote CR2032 tiap 1 tahun).',
      'Komstir dan bearing roda 12 inci lebih cepat oblak karena ban lebar/berat (jaga tekanan depan 29 psi).',
      'CVT gredek dan roller peyang (servis tiap 3.000-5.000 km).',
      'Rangka eSAF perlu dicek karat di sambungan dek bawah tiap 6 bulan.',
    ],
  },
  {
    id: 'vario',
    name: 'Honda Vario 125 / 160 eSP',
    category: 'matic',
    pattern: /\bvario\b/i,
    spec: 'Vario 125 (124,8cc pipa underbone, oli 0,8L) / Vario 160 (156,9cc 4V eSP+, eSAF); keduanya radiator',
    issues: [
      'Seal mechanical water pump bocor: coolant cepat habis, oli berubah seperti kopi susu, mesin overheat (wajib coolant asli, kuras tiap 24.000 km).',
      'CVT gredek terutama saat macet/panas karena box kedap (servis tiap 3.000-5.000 km).',
      'Komstir oblak dan sil shock depan rembes (cek tiap 10.000 km).',
      'Khusus Vario 160: cek karat rangka eSAF tiap 6 bulan dan kondisi aki Smart Key.',
    ],
  },
  {
    id: 'pcx',
    name: 'Honda PCX 160 eSP+',
    category: 'matic',
    pattern: /\bpcx\b/i,
    spec: '156,9cc SOHC 4V eSP+, radiator, rangka Double Cradle (bukan eSAF), tangki 8,1L',
    issues: [
      'CVT gredek saat mesin panas di macet karena box CVT kedap (servis tiap 3.000-4.000 km).',
      'Rembesan weep hole atau seal water pump aus memicu overheat/oli bercampur coolant.',
      'Aki GTZ6V/GTZ7V cepat drop karena beban Smart Key, ABS, HSTC, dan lampu LED.',
    ],
  },
  {
    id: 'nmax',
    name: 'Yamaha NMAX 155 & Aerox 155 VVA',
    category: 'matic',
    pattern: /\b(nmax|n-max|aerox)\b/i,
    spec: '155cc SOHC 4V VVA, radiator, DiASil/Forged Piston, SMG starter',
    issues: [
      'Kode Error 12 (motor mati mendadak, tidak bisa starter): paling sering karena soket 3-fase spul SMG meleleh/terbakar; cek soket dulu sebelum ganti sensor CKP.',
      'Tensioner dan rantai keteng lemah (>20.000 km) menimbulkan bunyi krik-krik/tek-tek di kanan atas mesin.',
      'Oli mesin mudah susut/menguap (cek dipstick tiap 1.000 km, ganti tiap 2.000-2.500 km pakai 10W-40 JASO MB).',
      'CVT gredek/slider aus dan seal water pump bocor (oli putih susu).',
    ],
  },
  {
    id: 'mio',
    name: 'Yamaha Mio M3 125 & Fazzio Hybrid',
    category: 'matic',
    pattern: /\b(mio|fazzio|filano)\b/i,
    spec: '124,9cc SOHC Blue Core, udara (kipas); Fazzio kompresi 11:1 + Hybrid SMG',
    issues: [
      'Slide piece CVT cepat aus dan roller peyang menimbulkan bunyi tek-tek/klatak di kiri saat langsam.',
      'Khusus Fazzio: aki drop membuat fitur Hybrid/SSS tidak aktif (pakai BBM RON 92 untuk kompresi 11:1).',
      'Throttle body berkerak dan filter udara tipe basah mampet (jangan disemprot angin kompresor).',
    ],
  },
  {
    id: 'supra-x',
    name: 'Honda Supra X 125 FI',
    category: 'bebek',
    pattern: /\bsupra\b/i,
    spec: '124,89cc SOHC 2V, udara, PGM-FI, 4-speed rotari semi-otomatis',
    issues: [
      'Sil oli persneling atau sil gir depan getas sehingga oli rembes di kolong kiri.',
      'Rantai dan gir set cepat kendur/berisik (lumasi tiap 500 km, jarak main 25-35 mm).',
      'Bodi plastik/batok lampu getar berderik karena klip kendor.',
      'Kampas kopling ganda selip di tanjakan (>25.000 km) dan injeksi brebet di putaran bawah.',
    ],
  },
  {
    id: 'mx-king',
    name: 'Yamaha MX King 150',
    category: 'sport',
    pattern: /\b(mx\s*king|mxking)\b/i,
    spec: '150cc SOHC 4V, radiator, 5-speed kopling manual',
    issues: [
      'Tensioner keteng lemah menimbulkan bunyi nglotok saat langsam (>15.000 km).',
      'Rantai roda cepat kendur tidak rata (boros rantai) karena torsi 150cc.',
      'TB berkerak bikin gas bawah nyendat di gigi 1-2; oli susut jika sering RPM tinggi (pakai JASO MA2).',
    ],
  },
  {
    id: 'cb150r',
    name: 'Honda CB150R & CBR150R',
    category: 'sport',
    pattern: /\b(cb150r|cbr150r|cb\s*150|cbr\s*150)\b/i,
    spec: '150cc DOHC 4V, radiator, 6-speed kopling manual, rangka Truss, Pro-Link',
    issues: [
      'Lifter tensioner keteng berbunyi klotok-klotok di kanan atas blok silinder saat dingin/langsam (penyakit khas DOHC 150).',
      'Bushing dan needle bearing Pro-Link oblak/karat (bunyi tek/kriet di kolong belakang; grease tiap 12.000 km).',
      'Komstir berat sebelah/ngancing, kabel kopling keras, dan kipas radiator macet setelah banjir.',
    ],
  },
  {
    id: 'vixion',
    name: 'Yamaha Vixion / Vixion R & R15 VVA',
    category: 'sport',
    pattern: /\b(vixion|r15)\b/i,
    spec: '150/155cc SOHC 4V (VVA di R/R15), radiator, rangka Deltabox, Monocross',
    issues: [
      'Komstir oblak/klotek saat ngerem depan atau lewat lubang (cek tiap 8.000-10.000 km).',
      'Seal water pump jebol (coolant turun, oli jadi cokelat/putih susu).',
      'Link monocross belakang berdecit cit-cit atau shock bocor (grease tiap 12.000 km).',
      'Oper gigi keras/susah netral saat panas jika telat ganti oli JASO MA2 atau free play kopling kurang tepat.',
    ],
  },
  {
    id: 'satria-f150',
    name: 'Suzuki Satria F150 FI',
    category: 'sport',
    pattern: /\b(satria|fu\s*fi|f150)\b/i,
    spec: '147,3cc DOHC 4V overbore, kompresi 11,5:1, radiator, 6-speed',
    issues: [
      'Tensioner dan rantai keteng kerja berat di RPM tinggi (cek tiap 12.000 km, BBM min. RON 92/95).',
      'Radiator terekspos rawan penyok/bocor kena kerikil (disarankan pasang radiator guard).',
      'Komstir cepat oblak dan rantai roda cepat melar jika sering tarik RPM atas.',
    ],
  },
  {
    id: 'klx150',
    name: 'Kawasaki KLX 150',
    category: 'sport',
    pattern: /\bklx\b/i,
    spec: '144cc SOHC 2V, pendingin udara (tanpa radiator), Karburator Keihin NCV24, 5-speed',
    issues: [
      'Komstir oblak dan sil shock depan jebol setelah medan lumpur/trabas (cek tiap 5.000 km atau habis trabas).',
      'Karburator Keihin NCV24 kotor/jarum pelampung macet sehingga banjir bensin dari selang bawah atau brebet.',
      'Mesin mudah overheat saat macet panjang/tanjakan pelan karena tanpa radiator (ganti oli tiap 1.500-2.000 km jika trabas).',
    ],
  },
]

export const diagnosticCodes = [
  {
    id: 'yamaha-12',
    label: 'Yamaha Kode 12',
    pattern: /\bkode\s*12\b|\berror\s*12\b/i,
    meaning: 'Hilang sinyal sensor posisi kruk as (CKP/CPS).',
    action: 'Cek soket 3-fase spul SMG dulu karena sering meleleh di NMAX/Aerox sebelum mengganti sensor CKP.',
  },
  {
    id: 'yamaha-37',
    label: 'Yamaha Kode 37',
    pattern: /\bkode\s*37\b|\berror\s*37\b/i,
    meaning: 'Katup ISC (Idle Speed Control) macet atau langsam terlalu tinggi.',
    action: 'Bersihkan jalur bypass dan katup ISC di throttle body.',
  },
  {
    id: 'yamaha-42',
    label: 'Yamaha Kode 42',
    pattern: /\bkode\s*42\b|\berror\s*42\b/i,
    meaning: 'Sinyal sensor kecepatan roda (speed sensor) hilang.',
    action: 'Periksa kabel dan sensor kecepatan di area roda depan atau girboks.',
  },
  {
    id: 'yamaha-46',
    label: 'Yamaha Kode 46',
    pattern: /\bkode\s*46\b|\berror\s*46\b/i,
    meaning: 'Tegangan pengisian aki tidak normal.',
    action: 'Cek kondisi aki, soket kiprok/SGCU, dan jalur spul.',
  },
  {
    id: 'honda-mil',
    label: 'Honda Kedipan MIL',
    pattern: /\bmil\b|kedip(an)?\s*(lampu\s*)?(injeksi|mesin|mil)/i,
    meaning: 'Indikator gangguan sistem injeksi Honda (misal 7=ECT/suhu, 8=TPS, 12=Injektor, 52=CKP).',
    action: 'Hitung pola kedipan panjang (puluhan) dan pendek (satuan), periksa komponen terkait lalu reset ECM di bengkel.',
  },
  {
    id: 'oli-kopi-susu',
    label: 'Oli Putih / Kopi Susu',
    pattern: /kopi\s*susu|oli\s*(putih|susu|campur\s*air|nyampur\s*coolant)/i,
    meaning: 'Cairan radiator (coolant) bercampur ke dalam oli mesin.',
    action: 'Segera matikan mesin dan jangan lanjut berkendara. Minta mekanik cek dan ganti 1 set seal mechanical water pump serta flushing oli.',
    urgent: true,
  },
  {
    id: 'asap-putih',
    label: 'Asap Knalpot Putih Pekat',
    pattern: /asap\s*putih|ngebul\s*putih/i,
    meaning: 'Oli ikut terbakar di ruang bakar.',
    action: 'Periksa sil klep, ring piston, dan kondisi dinding silinder di bengkel.',
  },
  {
    id: 'asap-hitam',
    label: 'Asap Knalpot Hitam Pekat',
    pattern: /asap\s*hitam|ngebul\s*hitam/i,
    meaning: 'Campuran bahan bakar terlalu kaya (boros).',
    action: 'Cek filter udara yang mampet, injektor bocor, atau setelan karburator.',
  },
]

export const maintenanceChecklist = {
  matic: 'Tiap 500 km cek angin ban & oli/coolant; 2.000-2.500 km ganti oli mesin (JASO MB); 4.000-5.000 km servis CVT & oli gardan (tiap 2x oli mesin); 8.000-12.000 km bersihkan TB/injektor, filter udara, busi, cek aki; 20.000-24.000 km ganti V-belt/roller & kuras coolant.',
  manual: 'Tiap 500 km bersihkan & lumasi rantai; 2.000-2.500 km ganti oli mesin (JASO MA2) & cek rantai; 4.000-5.000 km cek rem, busi, free play kopling; 8.000-12.000 km bersihkan TB/karbu, filter udara, cek komstir; 20.000-24.000 km kuras coolant, oli shock, cek keteng, kopling, gir set.',
}

export function findMotorcycleProfile(text = '', modelId = '') {
  if (text) {
    const byText = motorcycleProfiles.find(p => p.pattern.test(text))
    if (byText) return byText
  }
  if (modelId) {
    const normalized = String(modelId).toLowerCase()
    const byId = motorcycleProfiles.find(
      p => p.id === normalized || (normalized === 'aerox' && p.id === 'nmax') ||
        (normalized === 'fazzio' && p.id === 'mio') || (normalized === 'cbr150r' && p.id === 'cb150r') ||
        (normalized === 'r15' && p.id === 'vixion')
    )
    if (byId) return byId
  }
  return null
}

export function findDiagnosticCode(text = '') {
  if (!text) return null
  return diagnosticCodes.find(c => c.pattern.test(text)) || null
}
