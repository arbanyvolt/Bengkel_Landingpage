/**
 * Data Anatomi Motor 2D Interaktif (Side-View Zoom-In + Callout Lines)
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
