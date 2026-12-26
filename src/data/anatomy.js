/**
 * Data anatomi 3D dan enam topik bersama untuk tampilan 2D dan asisten.
 *
 * Catatan Validasi:
 * - Seluruh poin edukasi di bawah adalah panduan umum mekanik roda dua untuk pengguna awam.
 * - Tetap wajib ditinjau ulang bersama mekanik bengkel mitra sebelum publikasi lomba.
 */
export const ANATOMY_SAFETY_DISCLAIMER =
  'Panduan visual ini bersifat edukasi dan pemeriksaan awal bagi pengguna awam, bukan pengganti diagnosa fisik oleh mekanik.'

export const motorcycleTypes = [
  {
    id: 'matic',
    label: 'Motor Matic',
    shortLabel: 'Matic',
    drivetrainLabel: 'CVT (V-Belt & Roller)',
    description: 'Transmisi otomatis tanpa oper gigi (contoh: Beat, Vario, Scoopy, NMAX, Mio).',
  },
  {
    id: 'bebek',
    label: 'Gigi Tanpa Kopling',
    shortLabel: 'Bebek',
    drivetrainLabel: 'Rantai & Gir',
    description: 'Motor gigi semi-otomatis tanpa tuas kopling tangan (contoh: Supra X, Revo, Jupiter).',
  },
  {
    id: 'sport',
    label: 'Gigi Dengan Kopling',
    shortLabel: 'Sport / Kopling',
    drivetrainLabel: 'Rantai, Gir & Kopling',
    description: 'Motor dengan tuas kopling manual di stang kiri (contoh: CB150R, Vixion, CBR150R, R15).',
  },
]

/**
 * Koordinat zoomTarget & calloutAnchor menggunakan persentase relatif terhadap
 * kanvas SVG side-view motor (0–100) agar responsif di layar HP maupun Desktop.
 */
export const anatomyHotspots = [
  {
    id: 'rem',
    label: 'Sistem Rem',
    overview: 'Rem memperlambat putaran roda. Saat kampas menipis, tarikan tuas bisa terasa lebih dalam atau muncul bunyi decit.',
    shortLabel: 'Rem',
    zoomTarget: { x: 24, y: 68, scale: 2.35 },
    calloutAnchor: { x: 24, y: 68 },
    urgencyHint: 'kuning',
    commonIssues: [
      'Kampas rem menipis sehingga tuas rem terasa makin dalam atau muncul bunyi decit/besi bergesekan.',
      'Minyak rem berkurang, keruh, atau kemasukan angin palsu sehingga pengereman kurang pakem.',
      'Kaliper atau piston rem kotor/seret sehingga rem terasa macet atau roda berat diputar.',
      'Piringan cakram (atau tromol belakang) mulai aus atau bergelombang.',
    ],
    replacementSigns: [
      'Bunyi gesekan tajam atau logam saat mengerem.',
      'Tuas/pedal rem harus ditarik sangat dalam baru terasa berhenti.',
      'Jarak pengereman terasa lebih panjang dari biasanya.',
      'Ketinggian minyak rem di tabung dekat stang mendekati garis batas bawah.',
    ],
    careTips: [
      'Biasakan mengerem depan dan belakang secara bertahap, tidak mendadak saat kondisi jalan licin.',
      'Cek ketebalan kampas dan kebersihan kaliper secara rutin, terutama setelah musim hujan.',
      'Ganti minyak rem sesuai rekomendasi pabrikan atau saran mekanik.',
    ],
    suggestedServiceId: 'cek-ganti-rem',
  },
  {
    id: 'ban',
    label: 'Ban & Pelek',
    overview: 'Ban menjaga cengkeraman motor di jalan. Alur yang mulai rata membuat air lebih sulit mengalir saat hujan.',
    shortLabel: 'Ban',
    zoomTarget: { x: 76, y: 74, scale: 2.15 },
    calloutAnchor: { x: 76, y: 74 },
    urgencyHint: 'merah',
    commonIssues: [
      'Telapak ban gundul (batas TWI sejajar) sehingga licin di aspal basah.',
      'Tekanan angin terlalu kurang (ban cepat makan samping) atau terlalu keras (licin & bantingan keras).',
      'Retak halus di dinding samping ban akibat usia karet yang sudah mengeras.',
      'Pentil rembes atau paku halus yang membuat angin turun perlahan.',
    ],
    replacementSigns: [
      'Alur kembang ban sudah rata atau menyentuh segitiga penanda keausan (TWI).',
      'Karet ban terasa keras atau terlihat retak-retak walau alur masih ada.',
      'Ban pernah ditambal berkali-kali atau mengalami benjol di bagian samping.',
      'Motor terasa goyang/licin saat berbelok di jalan basah.',
    ],
    careTips: [
      'Periksa tekanan angin rutin 1–2 minggu sekali sesuai ukuran ban & beban pemakaian.',
      'Hindari menghantam lubang atau polisi tidur dalam kecepatan tinggi agar pelek tidak penyok.',
      'Bersihkan pasir atau kerikil tajam yang menempel di sela alur ban.',
    ],
    suggestedServiceId: 'cek-ganti-ban',
  },
  {
    id: 'lampu',
    label: 'Lampu & Pencahayaan',
    overview: 'Lampu menerangi jalan dan memberi isyarat kepada pengendara lain. Perhatikan bila cahayanya meredup atau berkedip.',
    shortLabel: 'Lampu',
    zoomTarget: { x: 26, y: 31, scale: 2.2 },
    calloutAnchor: { x: 26, y: 31 },
    urgencyHint: 'kuning',
    commonIssues: [
      'Bohlam/modul LED meredup atau putus salah satu sisi (lampu dekat/jauh).',
      'Mika lampu menguning atau berembun sehingga sorotan cahaya menyebar dan silau.',
      'Lampu sein berkedip terlalu cepat atau tidak menyala akibat bohlam/flasher bermasalah.',
      'Lampu rem belakang mati tanpa disadari pengendara (rawan ditabrak dari belakang).',
    ],
    replacementSigns: [
      'Sorotan lampu malam hari terasa redup meski jarak pandang dekat.',
      'Salah satu lampu sein, senja, atau lampu rem tidak merespons sakelar/tuas.',
      'Kabel atau soket lampu terlihat longgar, berbau hangat, atau kerap berkedip.',
    ],
    careTips: [
      'Lakukan cek cepat 10 detik (lampu utama, sein kiri/kanan, lampu rem) sebelum berkendara malam.',
      'Lap mika lampu menggunakan kain lembut agar tidak cepat kusam tergores.',
      'Hindari memodifikasi daya lampu berlebihan yang bisa membebani aki dan kelistrikan.',
    ],
    suggestedServiceId: 'cek-kelistrikan-lampu',
  },
  {
    id: 'oli_mesin',
    label: 'Oli Mesin',
    overview: 'Oli melumasi bagian mesin yang bergerak. Saat volumenya berkurang, gesekan antarbagian mesin bisa meningkat.',
    shortLabel: 'Oli Mesin',
    zoomTarget: { x: 52, y: 63, scale: 2.3 },
    calloutAnchor: { x: 52, y: 63 },
    urgencyHint: 'merah',
    commonIssues: [
      'Volume oli berkurang karena penguapan atau rembesan seal sehingga pelumasan kurang optimal.',
      'Oli menghitam pekat dan encer akibat lewat batas kilometer/waktu pakai.',
      'Salah spesifikasi kekentalan oli atau tidak sesuai jenis transmisi (matic vs kopling basah).',
      'Pada motor matic, pemilik sering lupa bahwa oli gardan juga perlu diganti berkala.',
    ],
    replacementSigns: [
      'Mesin terasa lebih cepat panas, bunyi mesin lebih kasar, atau tarikan terasa berat.',
      'Tanggal atau estimasi kilometer sudah mendekati/melewati batas jadwal ganti oli.',
      'Warna oli pada dipstick sangat hitam pekat atau volumenya di bawah tanda batas bawah.',
    ],
    careTips: [
      'Catat selalu tanggal dan angka kilometer terakhir setiap kali selesai ganti oli.',
      'Gunakan spesifikasi oli yang cocok untuk tipe motor (khusus matic/kopling) sesuai rekomendasi mekanik.',
      'Panaskan motor seperlunya sebelum jalan tanpa menggeber gas berlebihan.',
    ],
    suggestedServiceId: 'ganti-oli-mesin',
  },
  {
    id: 'penggerak',
    label: 'Sistem Penggerak',
    shortLabel: 'Penggerak',
    byVehicleType: {
      matic: {
        label: 'Area CVT (V-Belt & Roller)',
        overview: 'CVT menyalurkan tenaga mesin ke roda belakang secara otomatis. Debu di ruang CVT bisa memicu getaran saat motor mulai melaju.',
        commonIssues: [
          'Debu menumpuk di ruang CVT memicu getar/"gredek" saat tarikan awal.',
          'Roller peyang atau kampas ganda aus sehingga akselerasi terasa lambat dan boros bensin.',
          'V-belt mulai retak halus; jika dibiarkan berisiko putus mendadak di jalan.',
          'Lupa mengganti oli gardan (transmisi akhir) sehingga muncul bunyi dengung dari roda belakang.',
        ],
        replacementSigns: [
          'Getaran kasar saat baru membuka gas dari posisi berhenti.',
          'Muncul bunyi cit-cit atau gesekan dari box CVT sebelah kiri.',
          'Sudah menempuh jarak servis CVT atau penggantian v-belt sesuai anjuran mekanik.',
        ],
        careTips: [
          'Lakukan servis/pembersihan CVT berkala agar debu tidak menumpuk.',
          'Hindari kebiasaan menarik gas sambil menahan rem terlalu lama saat macet.',
          'Cek kondisi oli gardan bersamaan dengan setiap beberapa kali ganti oli mesin.',
        ],
      },
      bebek: {
        label: 'Rantai & Gir',
        overview: 'Rantai menghubungkan gir depan dan belakang. Rantai yang kendur bisa berbunyi dan membuat tarikan motor tersentak.',
        commonIssues: [
          'Rantai kendur karena pemakaian harian sehingga menimbulkan bunyi berisik atau risiko lepas.',
          'Rantai kering/berkarat akibat jarang dilumasi, terutama saat sering kehujanan.',
          'Mata gir sudah lancip/tajam sehingga tarikan terasa menyentak dan tenaga berkurang.',
        ],
        replacementSigns: [
          'Bunyi kletek-kletek saat gas dilepas atau melintas jalan tidak rata.',
          'Rantai tetap cepat kendur kembali meski baru saja disetel.',
          'Gigi gir terlihat runcing seperti sirip hiu atau miring.',
        ],
        careTips: [
          'Bersihkan dan lumasi rantai secara berkala dengan pelumas khusus rantai (hindari oli bekas kotor).',
          'Pastikan ketegangan rantai sesuai jarak main aman, tidak terlalu kencang maupun terlalu kendur.',
          'Ganti gir dan rantai satu paket jika keduanya sudah aus agar tidak saling merusak.',
        ],
      },
      sport: {
        label: 'Rantai, Gir & Kopling',
        overview: 'Kopling mengatur aliran tenaga saat berpindah gigi. Rantai dan gir meneruskan tenaga itu ke roda belakang.',
        commonIssues: [
          'Setelan kabel kopling terlalu longgar atau keras sehingga oper gigi terasa kasar.',
          'Kampas kopling mulai aus/selip sehingga mesin meraung tetapi laju motor kurang responsif.',
          'Rantai dan gir aus akibat torsi besar atau kurang pelumasan rutin.',
        ],
        replacementSigns: [
          'Motor terasa kurang bertenaga saat menanjak meski putaran mesin tinggi.',
          'Posisi pindah gigi terasa keras atau sulit menemukan posisi netral.',
          'Rantai berisik atau terlihat tidak rata ketegangannya saat roda diputar.',
        ],
        careTips: [
          'Rawat pelumasan rantai lebih rutin jika motor dipakai jarak jauh atau musim hujan.',
          'Hindari menggantung tangan di tuas kopling terus-menerus saat berkendara.',
          'Cek jarak main bebas tuas kopling agar perpindahan gigi tetap halus.',
        ],
      },
    },
    zoomTarget: { x: 64, y: 69, scale: 2.35 },
    calloutAnchor: { x: 64, y: 69 },
    urgencyHint: 'kuning',
    suggestedServiceId: 'servis-penggerak',
  },
  {
    id: 'aki_kelistrikan',
    label: 'Aki & Kelistrikan',
    overview: 'Aki menyimpan energi untuk starter dan kelistrikan motor. Saat dayanya melemah, starter bisa terasa berat.',
    shortLabel: 'Aki',
    zoomTarget: { x: 47, y: 47, scale: 2.2 },
    calloutAnchor: { x: 47, y: 47 },
    urgencyHint: 'kuning',
    commonIssues: [
      'Aki melemah atau soak sehingga starter elektrik sulit berputar di pagi hari.',
      'Terminal aki berkerak/longgar membuat aliran listrik terputus-putus.',
      'Sistem pengisian (kiprok/spul) melemah sehingga aki baru pun cepat tekor.',
      'Aksesoris tambahan (lampu variasi/charger) menyedot daya berlebih saat mesin mati.',
    ],
    replacementSigns: [
      'Bunyi klakson melemah atau layar panel instrumen berkedip saat distarter.',
      'Starter elektrik hanya berbunyi "tek" atau tidak merespons sama sekali.',
      'Motor sulit dihidupkan setelah didiamkan beberapa hari.',
    ],
    careTips: [
      'Panaskan/gunakan motor secara rutin agar aki tetap terisi.',
      'Pastikan lampu, kontak, dan aksesoris tambahan benar-benar mati saat parkir.',
      'Periksa tegangan aki secara berkala saat servis rutin.',
    ],
    suggestedServiceId: 'cek-ganti-aki',
  },
]

// The catalogue is independent of the legacy six SVG anchors. Each ID also
// identifies a named assembly in the GLBs and stays stable across quality levels.
export const referenceModels = {
  matic: 'BeAT 110 eSP', bebek: 'Supra X 125 FI', sport: 'CB150R StreetFire',
}
const sections = [
  ['engine', 'Mesin', 'Gerak piston diteruskan oleh batang piston ke poros engkol. Pilih bagian mesin untuk melihatnya dari dekat.', [
    ['piston', 'Piston', 'Piston bergerak naik turun di dalam silinder. Saat campuran terbakar, tekanan gas mendorongnya dan memutar poros engkol lewat batang piston.'],
    ['barrel', 'Silinder', 'Dinding silinder memandu gerak piston. Permukaannya bersentuhan dengan ring piston dan dilapisi lapisan tipis oli.'],
    ['valve', 'Klep', 'Klep masuk membuka jalur udara dan bahan bakar. Klep buang membuka jalur gas sisa pembakaran.'],
    ['cam', 'Poros nok', 'Tonjolan pada poros nok mengatur kapan klep terbuka. Pegas mengembalikan klep ke posisi tertutup.'],
    ['crank', 'Poros engkol', 'Poros engkol mengubah gerak lurus piston menjadi putaran yang diteruskan ke sistem penggerak.'],
    ['rod', 'Batang piston', 'Batang ini menghubungkan pin piston dengan poros engkol. Kedua ujungnya bisa berayun saat piston bergerak.'],
    ['plug', 'Busi', 'Percikan listrik di celah elektroda busi menyalakan campuran udara dan bahan bakar di ruang bakar.'],
  ]],
  ['wheels', 'Roda', 'Lihat bagaimana ban, pelek, dan bantalan bekerja bersama saat motor melaju.', [
    ['tire', 'Ban', 'Karet ban mencengkeram permukaan jalan. Alur pada telapak membantu mengalirkan air dari bidang kontak.', 'ban'],
    ['rim', 'Pelek', 'Pelek menopang ban dan menghubungkannya dengan pusat roda melalui palang.', 'ban'],
    ['bearing', 'Bantalan roda', 'Bola baja menggelinding di antara dua cincin agar roda bisa berputar dengan sedikit gesekan pada porosnya.', 'ban'],
  ]],
  ['brakes', 'Pengereman', 'Amati bagian yang mengubah energi gerak roda menjadi panas melalui gesekan.', [
    ['disc', 'Cakram', 'Piringan ini ikut berputar dengan roda. Kampas menjepit kedua sisinya saat rem bekerja.', 'rem'],
    ['caliper', 'Kaliper', 'Tekanan minyak rem menggerakkan piston kecil di dalam kaliper sehingga kampas menekan cakram.', 'rem'],
    ['pads', 'Kampas rem', 'Lapisan gesek pada kampas bersentuhan dengan cakram untuk memperlambat roda. Lapisan ini menipis seiring pemakaian.', 'rem'],
    ['drum', 'Tromol', 'Sepatu rem menekan permukaan bagian dalam tromol untuk memperlambat putaran roda belakang.', 'rem', ['matic','bebek']],
  ]],
  ['electric', 'Kelistrikan', 'Telusuri sumber listrik, pengendali mesin, pengapian, dan penerangan.', [
    ['battery', 'Aki', 'Aki menyimpan energi listrik untuk menghidupkan mesin dan memasok perangkat listrik saat dibutuhkan.', 'aki_kelistrikan'],
    ['ecu', 'ECU', 'Komputer kecil ini membaca data sensor dan mengatur waktu pengapian serta jumlah bahan bakar yang disemprotkan.','aki_kelistrikan'],
    ['coil', 'Koil', 'Koil menghasilkan tegangan tinggi yang diperlukan busi untuk membuat percikan listrik.', 'aki_kelistrikan'],
    ['headlight', 'Lampu depan', 'Reflektor dan lensa mengarahkan cahaya ke permukaan jalan di depan motor.', 'lampu'],
    ['tail', 'Lampu belakang', 'Lampu ini menandai posisi motor dari belakang. Cahaya rem memberi tanda saat pengendara mengerem.', 'lampu'],
  ]],
  ['suspension', 'Suspensi', 'Pegas menopang beban, sedangkan peredam mengendalikan pantulan setelah roda melewati jalan bergelombang.', [
    ['fork', 'Garpu depan', 'Tabung garpu bergerak naik turun mengikuti permukaan jalan sambil menjaga arah roda depan.'],
    ['shock', 'Sok belakang', 'Pegas menahan beban motor dan peredam di dalamnya memperlambat gerak pantul roda belakang.'],
  ]],
  ['oil', 'Pelumasan', 'Ikuti jalur oli yang melindungi bagian mesin yang saling bergesekan.', [
    ['pump', 'Pompa oli', 'Putaran rotor mendorong oli dari penampung ke saluran pelumasan di dalam mesin.', 'oli_mesin'],
    ['filter', 'Saringan oli', 'Saringan menahan partikel agar tidak ikut beredar bersama oli ke bagian mesin lainnya.', 'oli_mesin'],
    ['cap', 'Tutup pengisian oli', 'Tutup berulir menutup lubang pengisian oli pada rumah mesin agar oli tidak keluar dan kotoran tidak masuk.', 'oli_mesin'],
  ]],
  ['fuel', 'Bahan bakar', 'Dari tangki ke saluran masuk, bahan bakar bertemu udara sebelum masuk ke ruang bakar.', [
    ['tank', 'Tangki', 'Tangki menyimpan bensin yang akan dipasok ke injektor. Bentuknya mengikuti ruang yang tersedia di rangka.'],
    ['injector', 'Injektor', 'Injektor menyemprotkan bensin dalam butiran halus. Durasi semprotan diatur secara elektronik oleh ECU.'],
    ['throttle', 'Throttle body', 'Saat gas diputar, katup di dalam saluran ini mengatur banyaknya udara yang masuk ke mesin.'],
  ]],
  ['exhaust', 'Knalpot', 'Telusuri aliran gas dari mesin menuju ujung knalpot.', [
    ['pipe', 'Leher knalpot', 'Pipa melengkung ini menyalurkan gas panas dari lubang buang di kepala silinder ke peredam.'],
    ['muffler', 'Peredam suara', 'Ruang di dalam tabung knalpot mengurangi suara denyut gas buang sebelum keluar.'],
  ]],
  ['frame', 'Rangka & kemudi', 'Kenali struktur yang menyatukan mesin, roda, dan pengendali arah motor.', [
    ['chassis', 'Rangka', 'Rangka menopang mesin dan pengendara serta menjaga posisi kemudi dan suspensi.'],
    ['swing', 'Lengan ayun', 'Lengan ini menuntun roda belakang saat suspensi bergerak. Pada skuter, unit mesin dan transmisi ikut mengayun.'],
    ['bars', 'Setang', 'Setang meneruskan gerakan tangan ke kemudi dan garpu depan untuk mengarahkan roda.'],
  ]],
]
const cvt = [
  ['belt', 'V-belt', 'Sabuk lentur meneruskan putaran antara kedua puli. Posisinya berubah seiring perubahan rasio CVT.'],
  ['roller', 'Roller', 'Saat putaran meningkat, roller bergerak keluar dan mendorong sisi puli depan sehingga jalur sabuk bergeser.'],
  ['primary', 'Puli depan', 'Dua bidang tirus pada puli depan mendekat atau menjauh sehingga diameter lintasan sabuk berubah.'],
  ['secondary', 'Puli belakang', 'Puli belakang menyesuaikan lintasan sabuk dengan bantuan pegas dan meneruskan putaran ke kopling.'],
  ['clutch', 'Kampas ganda', 'Saat putaran naik, sepatu kopling bergerak keluar dan mencengkeram mangkuk untuk menyalurkan tenaga ke roda.'],
]
const chain = [
  ['chain', 'Rantai', 'Mata rantai mengait pada gigi kedua gir untuk menyalurkan putaran mesin ke roda belakang.'],
  ['frontGear', 'Gir depan', 'Gir kecil pada poros keluaran transmisi menarik rantai saat motor bergerak.'],
  ['rearGear', 'Gir belakang', 'Gir besar terpasang pada roda belakang dan menerima tarikan rantai dari gir depan.'],
  ['gearbox', 'Transmisi', 'Pasangan roda gigi dengan ukuran berbeda mengubah perbandingan putaran dan torsi yang diteruskan ke roda.'],
]
export function catalogFor(type) {
  const drive = type === 'matic' ? cvt : [...chain, type === 'sport'
    ? ['manual', 'Kopling manual', 'Tuas di setang mengatur tekanan pada susunan pelat kopling untuk menyambung atau memutus tenaga mesin.']
    : ['auto', 'Kopling sentrifugal', 'Kopling ini menghubungkan tenaga mesin secara otomatis saat putaran naik, tanpa tuas kopling tangan.']]
  return [...sections, ['drive', type === 'matic' ? 'CVT' : 'Penggerak',
    motorcycleTypes.find(t => t.id === type).drivetrainLabel, drive]]
    .map(([id, label, overview, items]) => ({
      id, label, overview,
      parts: items.filter(row => !row[4] || row[4].includes(type))
        .map(([key, name, text, topic]) => ({
          id: key, label: name, overview: text, group: id, topic: id === 'drive' ? 'penggerak' : topic,
        })),
    }))
}

export function findPart(groups, id) {
  const all = groups.flatMap(g => g.parts)
  return all.find(p => p.id === id) ?? all.find(p => p.topic === id)
}

const suspensionGuide = {
  label: 'Suspensi & Peredam',
  commonIssues: [
    'Seal oli garpu depan mulai rembes sehingga bantingan terasa keras atau jedug saat melewati lubang.',
    'Per sok belakang melemah atau oli peredam habis sehingga motor memantul berlebihan saat berboncengan.',
    'As garpu tergores kotoran atau pasir kering yang membuat karet seal cepat sobek.',
  ],
  replacementSigns: [
    'Terlihat basah oli dan debu menempel pekat di tabung as garpu depan atau tabung sok belakang.',
    'Bagian depan motor terasa amblas dalam saat mengerem atau berbunyi jedug di polisi tidur.',
    'Bagian belakang terasa limbung atau bergoyang saat menikung di jalan bergelombang.',
  ],
  careTips: [
    'Bilas kotoran dan lumpur di sekitar tabung as sok setelah melewati jalan hujan atau berpasir.',
    'Hindari menghantam lubang atau polisi tidur pada kecepatan tinggi agar as garpu tidak bengkok.',
    'Ganti oli sok depan secara berkala agar redaman tetap seimbang kiri dan kanan.',
  ],
}

/**
 * Enam komponen utama untuk tur anatomi 3D berbasis gulir (scroll-driven tour).
 * Setiap entri menunjuk langsung ke rakitan 3D nyata di GLB serta grup detailnya,
 * sementara seluruh 36–37 komponen lain tetap dapat diklik dan dibedah kapan saja.
 */
export function mainTourFor(type) {
  const isMatic = type === 'matic'
  const isSport = type === 'sport'
  return [
    {
      id: 'engine',
      group: 'engine',
      label: 'Mesin',
      subtitle: 'Jantung Penggerak',
      focusNodes: isSport ? ['engine', 'cooler'] : ['engine'],
      overview:
        'Jantung penggerak motor yang mengubah pembakaran bahan bakar menjadi putaran. Di dalamnya piston, klep, dan poros engkol bekerja cepat dengan lapisan tipis oli pelumas.',
      ctaLabel: 'Bedah isi mesin',
      topic: 'oli_mesin',
    },
    {
      id: 'drive',
      group: 'drive',
      label: isMatic ? 'Sistem CVT' : isSport ? 'Rantai & Kopling' : 'Rantai & Gir',
      subtitle: 'Penyalur Tenaga',
      focusNodes: ['drive'],
      overview: isMatic
        ? 'CVT menyalurkan tenaga mesin ke roda belakang secara otomatis lewat puli, roller, dan v-belt. Debu yang menumpuk di ruang CVT sering memicu getaran saat tarikan awal.'
        : isSport
          ? 'Kopling manual mengatur aliran tenaga saat perpindahan gigi, lalu rantai dan gir meneruskannya ke roda belakang. Pelumasan rutin menjaga tarikan tetap halus dan responsif.'
          : 'Rantai dan gir meneruskan putaran mesin ke roda belakang sambil menjaga keseimbangan torsi. Rantai yang kering atau kendur membuat tarikan tersentak dan gir cepat aus.',
      ctaLabel: isMatic ? 'Bedah komponen CVT' : 'Bedah sistem penggerak',
      topic: 'penggerak',
    },
    {
      id: 'brakes',
      group: 'brakes',
      label: 'Sistem Rem',
      subtitle: 'Cakram, Kaliper & Kampas',
      focusNodes: ['disc', 'caliper', 'pads'],
      overview:
        'Piringan cakram berputar bersama roda, sementara kaliper mendorong kampas untuk menjepitnya saat tuas ditekan. Kampas yang menipis membuat pengereman terasa dalam atau berdecit.',
      ctaLabel: 'Bedah sistem rem',
      topic: 'rem',
    },
    {
      id: 'wheels',
      group: 'wheels',
      label: 'Ban & Pelek',
      subtitle: 'Tapak, Pelek & Bantalan',
      focusNodes: ['tire', 'rim', 'bearing'],
      overview:
        'Ban menjaga cengkeraman motor di aspal kering maupun basah, ditopang pelek dan bantalan roda. Alur telapak yang mulai rata membuat air sulit mengalir saat jalan hujan.',
      ctaLabel: 'Bedah komponen roda',
      topic: 'ban',
    },
    {
      id: 'electric',
      group: 'electric',
      label: 'Kelistrikan',
      subtitle: 'Aki, ECU & Koil Pengapian',
      focusNodes: ['battery', 'ecu', 'coil'],
      overview:
        'Aki menyimpan daya untuk starter dan penerangan, ECU mengatur semprotan bahan bakar, dan koil memantik percikan busi. Saat daya aki melemah, starter elektrik terasa berat.',
      ctaLabel: 'Bedah kelistrikan',
      topic: 'aki_kelistrikan',
    },
    {
      id: 'suspension',
      group: 'suspension',
      label: 'Suspensi',
      subtitle: 'Garpu Depan & Sok Belakang',
      focusNodes: ['fork', 'shock'],
      overview:
        'Garpu depan dan sok belakang meredam benturan jalan agar roda tetap menapak stabil. Seal oli yang bocor atau per melemah membuat motor memantul berlebihan dan terasa limbung.',
      ctaLabel: 'Bedah suspensi',
      topic: null,
      guide: suspensionGuide,
    },
  ]
}
