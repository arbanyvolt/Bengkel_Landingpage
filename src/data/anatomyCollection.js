import { catalogFor } from './anatomy.js'

// Order, pin locations and model-specific summaries follow the two local sources:
// ASSET IMAGE/ensiklopedia-bedah-motor-indonesia.md and Asset Anatomi/PLANNING_BEDAH_ANATOMI.md.
// Points are percentages of the original transparent 16:9 frame, before optical sizing.
function zone(x, y, name, parts, role, symptom) {
  return { x, y, name, parts: parts.split(' '), role, symptom }
}
function bike(id, name, type, scale, baseline, engine, zones) {
  return { id, name, type, scale, baseline, engine, zones }
}
export const collection = [
  bike('01', 'Honda BeAT', 'matic', 1, 89, '109,5 cc · eSP · 2 klep', [
    zone(
      63,
      73,
      'Transmisi CVT',
      'primary roller belt clutch',
      'Dua puli mengatur rasio sabuk agar BeAT bisa melaju tanpa oper gigi.',
      'Getaran saat mulai jalan bisa berasal dari debu kampas ganda atau mangkuk yang licin.',
    ),
    zone(
      44,
      72,
      'Rangka eSAF & aki',
      'chassis battery ecu stator',
      'Rangka menopang dek, tempat aki memasok listrik ke starter dan ISS.',
      'Area sambungan di bawah dek perlu diperiksa bila tampak karat atau air menggenang.',
    ),
    zone(
      52,
      57,
      'Mesin eSP & PGM-FI',
      'head throttle injector plug',
      'Injektor mengatur pasokan bensin untuk mesin berpendingin kipas.',
      'Tarikan tersendat dan bensin lebih boros bisa berkaitan dengan kotoran di jalur masuk.',
    ),
    zone(
      26,
      71,
      'Kemudi & rem CBS',
      'disc caliper bearing drum',
      'Sistem CBS membagi gaya pengereman ke roda depan dan belakang.',
      'Bunyi ketukan saat melewati lubang bisa berasal dari kelonggaran bantalan kemudi.',
    ),
  ]),
  bike('02', 'Honda Scoopy', 'matic', 0.94, 94, '109,5 cc · eSP · 2 klep', [
    zone(
      64,
      76,
      'Transmisi CVT',
      'clutch roller primary belt',
      'Roller menggeser puli depan untuk mengubah rasio saat putaran mesin naik.',
      'Roller aus bisa membuat tarikan awal terasa berat dan dek ikut bergetar.',
    ),
    zone(
      36,
      39,
      'Smart Key & ISS',
      'battery ecu coil stator',
      'Pada varian Smart Key, aki juga melayani penerima sinyal kunci dan sistem stop otomatis.',
      'Saat daya melemah, starter dapat terasa berat atau ISS berhenti aktif.',
    ),
    zone(
      24,
      77,
      'Roda 12 inci',
      'tire rim bearing fork',
      'Ban lebar dan pelek kecil menjadi ciri Scoopy. Bantalan menjaga roda berputar lancar.',
      'Jika kemudi terasa goyah, kondisi bantalan roda dan komstir perlu diperiksa.',
    ),
    zone(
      45,
      75,
      'Rangka eSAF & rem',
      'chassis disc caliper drum',
      'Pada generasi eSAF, pelat baja yang disatukan membentuk struktur di bawah dek.',
      'Kelembapan bisa tertahan di sambungan dek. Periksa juga kondisi pengereman bila muncul decit.',
    ),
  ]),
  bike('03', 'Honda Vario 125', 'matic', 1.04, 89, '124,8 cc · eSP · 2 klep', [
    zone(
      64,
      73,
      'Transmisi CVT',
      'primary belt roller clutch',
      'Sabuk membawa putaran mesin dari puli depan ke puli belakang.',
      'Debu kampas dan panas dalam rumah CVT dapat memicu getaran di kecepatan rendah.',
    ),
    zone(
      52,
      62,
      'Radiator & pompa air',
      'radiator impeller seal head',
      'Pompa mengedarkan cairan dari mesin ke radiator untuk melepas panas.',
      'Cairan yang cepat berkurang atau oli yang keruh perlu ditelusuri bersama mekanik.',
    ),
    zone(
      30,
      48,
      'Kemudi & suspensi',
      'fork bearing seal bars',
      'Garpu teleskopik menyerap benturan. Sil menahan oli di dalam tabungnya.',
      'Jejak oli pada as garpu atau setang yang terasa berat bisa menandakan masalah di bagian depan.',
    ),
    zone(
      43,
      73,
      'Soket & aki ISS',
      'battery ecu stator coil',
      'Aki mendukung starter dan ISS. Soket menghubungkan sensor ke pengendali mesin.',
      'Kotoran pada sambungan listrik bisa membuat starter tersendat atau lampu indikator menyala.',
    ),
  ]),
  bike('04', 'Honda Vario 160', 'matic', 1.1, 88, '156,9 cc · eSP+ · 4 klep', [
    zone(
      62,
      70,
      'CVT eSP+',
      'secondary belt clutch primary',
      'Puli belakang dan pegas menjaga tegangan sabuk saat beban berubah.',
      'Saat macet, panas dalam rumah CVT dapat membuat getaran awal makin terasa.',
    ),
    zone(
      51,
      59,
      'Mesin empat klep',
      'head impeller seal radiator',
      'Empat klep mengatur aliran gas. Pompa air menjaga sirkulasi pendingin mesin.',
      'Rembesan di lubang pembuangan pompa bisa menjadi tanda sil mulai aus.',
    ),
    zone(
      43,
      73,
      'Rangka eSAF',
      'chassis swing shock bars',
      'Pelat baja yang dibentuk dan dilas menopang bagian bawah Vario 160.',
      'Perhatikan titik sambungan dan saluran air di bawah dek setelah sering melewati genangan.',
    ),
    zone(
      32,
      43,
      'Smart Key & aki',
      'battery ecu stator disc',
      'Aki memasok sistem kunci dan lampu. Varian ABS juga memiliki pengendali rem elektronik.',
      'Tegangan yang turun dapat mengganggu starter atau respons kunci.',
    ),
  ]),
  bike('05', 'Yamaha NMAX 155', 'matic', 0.97, 91, '155 cc · VVA · 4 klep', [
    zone(
      53,
      68,
      'Spul SMG',
      'stator ecu coil battery',
      'SMG memadukan tugas starter dan generator. Soketnya meneruskan arus dan sinyal.',
      'Kode 12 dapat berkaitan dengan sambungan spul. Kode saja belum menentukan komponen yang rusak.',
    ),
    zone(
      51,
      48,
      'Mesin VVA',
      'head piston cam valve',
      'VVA mengubah kerja klep masuk sesuai rentang putaran mesin.',
      'Bunyi ketukan dari atas mesin bisa berkaitan dengan rantai keteng atau penegangnya.',
    ),
    zone(
      68,
      72,
      'CVT Maxi',
      'primary secondary belt clutch',
      'Puli dan sabuk menyesuaikan rasio penggerak skuter Maxi saat berakselerasi.',
      'Suara ketukan di puli depan dapat muncul saat komponen penggeser mulai aus.',
    ),
    zone(
      25,
      73,
      'Pendingin & rem',
      'disc radiator impeller caliper',
      'Pompa menjaga suhu mesin. Pada versi ABS, sensor memantau putaran roda saat mengerem.',
      'Coolant yang cepat berkurang perlu diperiksa. Untuk rem, perhatikan ketebalan kampas.',
    ),
  ]),
  bike('06', 'Yamaha Mio M3', 'matic', 0.94, 92, '124,9 cc · Blue Core · 2 klep', [
    zone(
      65,
      72,
      'CVT Blue Core',
      'roller primary belt clutch',
      'Roller dan penggeser variator mengubah jalur sabuk pada puli depan.',
      'Bunyi berulang saat putaran rendah bisa muncul ketika roller atau penggeser aus.',
    ),
    zone(
      54,
      54,
      'Udara & injeksi',
      'throttle injector head plug',
      'Katup gas mengatur udara yang bertemu semprotan bensin dari injektor.',
      'Kerak di saluran udara bisa membuat putaran mesin naik turun saat berhenti.',
    ),
    zone(
      32,
      42,
      'Kemudi & roda',
      'fork bearing bars rim',
      'Bantalan kemudi memandu putaran setang dan garpu depan.',
      'Bunyi saat melewati jalan bergelombang dapat berkaitan dengan kelonggaran bantalan.',
    ),
    zone(
      26,
      74,
      'Kelistrikan & rem',
      'disc battery caliper drum',
      'Aki melayani starter. Roda depan memakai cakram dan roda belakang memakai tromol.',
      'Starter yang berat dan rem yang berdecit perlu diperiksa secara terpisah.',
    ),
  ]),
  bike('07', 'Honda Supra X 125 FI', 'bebek', 1.16, 86, '124,89 cc · SOHC · 4 gigi', [
    zone(
      49,
      70,
      'Mesin & sil oli',
      'auto seal head frontGear',
      'Sil menjaga oli tetap di dalam mesin. Kopling otomatis menyambungkan tenaga saat putaran naik.',
      'Rembesan di sisi kiri bisa muncul dari sil persneling atau sil gir depan.',
    ),
    zone(
      65,
      76,
      'Rantai & gir',
      'rearGear chain frontGear swing',
      'Rantai meneruskan tenaga dari gir depan ke roda belakang.',
      'Tarikan yang menyentak atau suara berulang dapat muncul saat rantai kendur.',
    ),
    zone(
      48,
      53,
      'Injeksi PGM-FI',
      'throttle injector plug piston',
      'Injektor memasok bensin dan busi menyalakan campuran di dalam silinder.',
      'Mesin yang tersendat saat gas dibuka bisa berkaitan dengan injeksi atau pengapian.',
    ),
    zone(
      62,
      49,
      'Bodi & kaki-kaki',
      'shock chassis disc caliper',
      'Sepasang sok belakang membantu menahan beban pengendara di atas rangka bebek.',
      'Bunyi getar di putaran tertentu juga bisa berasal dari klip penahan bodi yang longgar.',
    ),
  ]),
  bike('08', 'Yamaha MX King 150', 'sport', 0.92, 92, '150 cc · SOHC · 5 gigi', [
    zone(
      49,
      68,
      'Mesin & kopling',
      'head manual cam valve',
      'Mesin empat klep meneruskan putaran melalui kopling basah yang dikendalikan pengendara.',
      'Saat mesin langsam, ketukan bisa berasal dari penegang rantai keteng.',
    ),
    zone(
      68,
      75,
      'Rantai terbuka',
      'chain rearGear frontGear swing',
      'Rantai bergerak di antara dua gir tanpa penutup penuh.',
      'Kotoran dan keausan tidak merata dapat membuat tegangan rantai berubah saat roda berputar.',
    ),
    zone(
      48,
      47,
      'Injeksi',
      'injector throttle plug ecu',
      'ECU mengatur semprotan injektor sesuai kebutuhan mesin.',
      'Kerak di katup gas bisa membuat motor menyentak ketika merayap di gigi rendah.',
    ),
    zone(
      24,
      74,
      'Radiator & cakram',
      'disc radiator caliper pads',
      'Sirip radiator melepas panas mesin. Kedua roda menggunakan rem cakram.',
      'Perhatikan sirip tersumbat serta bunyi gesekan pada cakram saat mengerem.',
    ),
  ]),
  bike('09', 'Honda CB150R StreetFire', 'sport', 1.06, 87, '150 cc · DOHC · 6 gigi', [
    zone(
      48,
      57,
      'Mesin DOHC',
      'head cam valve piston',
      'Dua poros nok mengatur empat klep pada kepala silinder CB150R.',
      'Ketukan saat mesin dingin bisa berasal dari penegang rantai keteng.',
    ),
    zone(
      64,
      72,
      'Kopling & rantai',
      'manual chain rearGear gearbox',
      'Kopling basah menyambungkan putaran mesin ke transmisi enam percepatan.',
      'Putaran naik tanpa kenaikan kecepatan yang sebanding bisa menandakan kopling selip.',
    ),
    zone(
      33,
      44,
      'Garpu & Pro-Link',
      'fork shock bearing swing',
      'Garpu depan memandu kemudi. Sistem Pro-Link menghubungkan lengan ayun dengan sok belakang.',
      'Bunyi dari kolong saat melewati lubang bisa berasal dari bushing atau bantalan Pro-Link.',
    ),
    zone(
      40,
      58,
      'Radiator & kipas',
      'radiator fan ecu battery',
      'Kipas menarik udara melewati kisi radiator saat laju motor rendah.',
      'Jika suhu naik saat macet, kerja kipas dan sambungan listriknya perlu diperiksa.',
    ),
  ]),
  bike('10', 'Yamaha Vixion', 'sport', 0.94, 92, '150 cc · SOHC · 5 gigi', [
    zone(
      32,
      43,
      'Kemudi & komstir',
      'bearing bars fork seal',
      'Bantalan di kepala rangka menjaga gerakan setang tetap halus.',
      'Ketukan saat mengerem depan dapat berkaitan dengan kelonggaran komstir.',
    ),
    zone(
      49,
      65,
      'Girboks & kopling',
      'gearbox manual head frontGear',
      'Pasangan gir menyediakan lima pilihan rasio. Kopling memutus tenaga saat oper gigi.',
      'Gigi netral yang sulit ditemukan ketika panas dapat berkaitan dengan setelan kopling.',
    ),
    zone(
      40,
      52,
      'Radiator & pompa air',
      'impeller seal radiator fan',
      'Baling-baling pompa mengalirkan pendingin melalui blok mesin dan radiator.',
      'Penurunan cairan pendingin disertai oli keruh perlu diperiksa di bengkel.',
    ),
    zone(
      62,
      56,
      'Deltabox & Monocross',
      'chassis shock swing bearing',
      'Rangka Deltabox menopang mesin. Lengan ayun terhubung ke sok tunggal di belakang.',
      'Derit dari belakang bisa muncul ketika sambungan suspensi mulai kering atau aus.',
    ),
  ]),
  bike('11', 'Suzuki Satria F150', 'sport', 1.39, 76, '147,3 cc · DOHC · 6 gigi', [
    zone(
      50,
      61,
      'Mesin DOHC',
      'head piston cam valve',
      'Diameter silinder lebih besar dari langkah piston. Dua poros nok mengatur kerja klep.',
      'Bunyi di kepala silinder perlu ditelusuri pada penegang rantai dan celah klep.',
    ),
    zone(
      44,
      54,
      'Radiator',
      'radiator impeller fan seal',
      'Kisi di belakang roda depan melepas panas ke udara yang lewat.',
      'Sirip yang terbuka dapat terkena kerikil. Periksa jika tampak penyok atau ada rembesan.',
    ),
    zone(
      63,
      67,
      'Rantai & gir',
      'rearGear chain frontGear swing',
      'Gir belakang menerima tarikan rantai untuk memutar roda.',
      'Bunyi dari lengan ayun bisa muncul saat rantai terlalu kendur.',
    ),
    zone(
      39,
      45,
      'Kemudi',
      'fork bearing bars seal',
      'Garpu teleskopik dan bantalan kemudi membantu mengarahkan roda depan.',
      'Ketukan di kemudi saat melewati jalan rusak bisa menandakan bantalan longgar.',
    ),
  ]),
  bike('12', 'Kawasaki KLX 150', 'sport', 1.04, 87, '144 cc · SOHC · 5 gigi', [
    zone(
      30,
      51,
      'Garpu depan',
      'fork seal bearing bars',
      'Garpu berlangkah panjang meredam benturan saat motor melewati medan tidak rata.',
      'Lumpur yang menempel pada as bisa mempercepat keausan sil dan memicu rembesan.',
    ),
    zone(
      53,
      47,
      'Karburator Keihin',
      'carb plug coil piston',
      'Karburator NCV24 mencampur bensin dan udara secara mekanis sebelum masuk ke silinder.',
      'Kotoran pada jarum pelampung bisa membuat bensin meluap atau mesin tersendat.',
    ),
    zone(
      47,
      61,
      'Mesin pendingin udara',
      'head barrel piston cam',
      'Sirip pada silinder membantu melepas panas langsung ke udara tanpa radiator.',
      'Lumpur di sela sirip dapat menghambat pelepasan panas saat menanjak.',
    ),
    zone(
      65,
      70,
      'Rangka & gir',
      'rearGear chassis chain swing',
      'Rangka bawah melindungi area mesin. Gir belakang besar membantu tarikan di medan berat.',
      'Benturan batu dan lumpur bisa merusak pelindung bawah atau mempercepat keausan rantai.',
    ),
  ]),
]

const special = {
  head: ['Kepala silinder', 'Kepala silinder menutup ruang bakar dan menjadi tempat klep serta poros nok.'],
  radiator: [
    'Radiator',
    'Cairan panas mengalir melalui saluran kecil. Sirip logam membantu memindahkan panas ke udara.',
  ],
  impeller: [
    'Impeler pompa air',
    'Sudu yang berputar menjaga cairan pendingin mengalir di antara blok mesin dan radiator.',
  ],
  seal: ['Sil', 'Bibir sil membantu menahan cairan dan mencegah kotoran masuk di sekitar poros.'],
  fan: ['Kipas radiator', 'Kipas menjaga aliran udara melalui radiator saat motor melaju pelan.'],
  stator: ['Spul', 'Kumparan yang diam bekerja bersama rotor untuk menghasilkan arus listrik.'],
  carb: [
    'Karburator',
    'Aliran udara melalui penyempitan saluran menarik bensin dari ruang pelampung melalui spuyer.',
  ],
}
export const extraParts = Object.entries(special).map(([id, [label, overview]]) => ({ id, label, overview }))

// Include internal components even if the four primary hotspots focus on other systems.
export function partsForModel(model) {
  const excluded = new Set()
  if (model.id === '12') for (const id of ['injector', 'throttle', 'ecu']) excluded.add(id)
  if (model.id === '05') excluded.add('drum')
  const ids = new Set(model.zones.flatMap((z) => z.parts))
  ids.add('head')
  if (['03', '04', '05', '08', '09', '10', '11'].includes(model.id)) {
    for (const id of ['radiator', 'impeller', 'fan']) ids.add(id)
  }
  return [
    ...catalogFor(model.type)
      .flatMap((g) => g.parts)
      .filter((p) => !excluded.has(p.id)),
    ...extraParts.filter((p) => ids.has(p.id)),
  ]
}
