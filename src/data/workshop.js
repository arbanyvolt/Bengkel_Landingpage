/**
 * SINGLE SOURCE OF TRUTH — Identitas & Data Operasional Bengkel
 *
 * Identitas, alamat, jam buka, kontak, & tautan lokasi mengikuti listing Google Maps resmi:
 * Berkah Jaya Motor Purwokerto (https://maps.app.goo.gl/wQEaHJAi3Vb8DFCb6).
 * Catatan: kisaran tarif pada src/data/services.js tetap diberi label Estimasi Gambaran Umum
 * sampai dikonfirmasi langsung oleh mekanik/pemilik.
 */
export const workshop = {
  isSampleData: false,
  verificationStatus: 'TERVERIFIKASI', // 'GAMBARAN_UMUM' | 'TERVERIFIKASI'
  brandName: 'Berkah Jaya Motor Purwokerto',
  shortName: 'Berkah Jaya Motor',
  tagline: 'Spesialis injeksi & matic — servis cepat, jujur, transparan, dan mudah dipahami sejak dari rumah.',
  area: 'Bancarkembar, Purwokerto Utara',
  whatsappNumber: '62812959777',
  phoneDisplay: '0812-959-777',
  address: 'Jl. Prof. Dr. HR Boenyamin No. 117, Pakembaran, Bancarkembar, Kec. Purwokerto Utara, Kab. Banyumas, Jawa Tengah 53125',
  landmark: 'Sebelah selatan Honda Surya Agung Motor, seberang Jl. Gunung Muria (Grendeng), dekat Stadion Unsoed & Taman Mas Kemambang',
  mapsUrl: 'https://maps.app.goo.gl/wQEaHJAi3Vb8DFCb6',
  instagramUrl: '',
  timezone: 'Asia/Jakarta',
  // Jadwal 0 = Minggu ... 6 = Sabtu (mendukung sesi tunggal atau array sesi seperti istirahat Jumat)
  hours: {
    0: { open: '08:00', close: '20:00' },
    1: { open: '08:00', close: '20:00' },
    2: { open: '08:00', close: '20:00' },
    3: { open: '08:00', close: '20:00' },
    4: { open: '08:00', close: '20:00' },
    5: [
      { open: '08:00', close: '11:30' },
      { open: '12:30', close: '20:00' },
    ],
    6: { open: '08:00', close: '20:00' },
  },
  hoursSummary: [
    { days: 'Senin – Kamis, Sabtu – Minggu', time: '08.00 – 20.00 WIB' },
    { days: 'Jumat', time: '08.00 – 11.30 & 12.30 – 20.00 WIB' },
  ],
  crowdPattern: [
    { window: '08.00 – 11.00', level: 'lengang', percent: 32, note: 'Waktu nyaman untuk servis rutin, cek injeksi, atau ganti oli tanpa antre panjang.' },
    { window: '11.00 – 15.00', level: 'sedang', percent: 60, note: 'Arus kedatangan stabil; khusus Jumat ada jeda istirahat 11.30 – 12.30 WIB.' },
    { window: '15.00 – 20.00', level: 'ramai', percent: 85, note: 'Cukup padat sepulang kuliah/kerja hingga malam, disarankan kirim brief WA dulu.' },
  ],
  commitments: [
    {
      icon: 'shield-check',
      title: 'Konfirmasi Sebelum Ganti Part',
      description: 'Mekanik selalu menjelaskan kondisi komponen dan meminta persetujuan sebelum mengganti part tambahan.',
    },
    {
      icon: 'receipt-text',
      title: 'Rincian Jasa & Komponen Jelas',
      description: 'Estimasi dipisahkan antara biaya jasa pengerjaan dan harga komponen agar mudah dibandingkan sesuai budget.',
    },
    {
      icon: 'package-check',
      title: 'Transparansi Komponen Bekas',
      description: 'Part lama yang diganti dapat diperlihatkan atau dibawa pulang kembali sesuai permintaan pelanggan.',
    },
    {
      icon: 'messages-square',
      title: 'Ramah untuk Pengguna Awam',
      description: 'Bebas bertanya dengan bahasa sehari-hari tanpa rasa sungkan meski belum mengenal istilah otomotif.',
    },
  ],
  paymentMethods: ['Tunai', 'Transfer Bank', 'QRIS Resmi di Kasir'],
  faqs: [
    {
      category: 'Pengerjaan',
      question: 'Apakah harus booking dulu atau bisa langsung datang?',
      answer: 'Anda bisa langsung datang (walk-in) pukul 08.00 – 20.00 WIB. Untuk menghemat waktu saat jam ramai sore/malam atau cek ketersediaan spare part tertentu, disarankan kirim ringkasan dari halaman ini ke WhatsApp terlebih dahulu.',
    },
    {
      category: 'Biaya & Bayar',
      question: 'Apakah estimasi biaya di website sudah harga final?',
      answer: 'Angka di website merupakan estimasi gambaran umum. Harga pasti selalu diinformasikan dan disetujui terlebih dahulu setelah mekanik memeriksa kondisi fisik motor.',
    },
    {
      category: 'Pengerjaan',
      question: 'Motor jenis apa saja yang bisa diservis?',
      answer: 'Melayani motor harian jenis matic, bebek, maupun sport — mulai dari ganti oli, tune up, diagnosa & infus injeksi, remap/reset ECU, servis CVT/rantai, rem, ban, kelistrikan dasar, hingga turun mesin.',
    },
    {
      category: 'Biaya & Bayar',
      question: 'Kenapa tidak ada pembayaran QRIS langsung di website?',
      answer: 'Pada servis kendaraan, kondisi tambahan sering baru terlihat setelah komponen dibongkar. Pembayaran dilakukan di bengkel setelah servis selesai dan disetujui agar terhindar dari salah transfer atau refund.',
    },
    {
      category: 'Pengerjaan',
      question: 'Apakah hasil cek anatomi 2D dan kalkulator oli bisa dijadikan patokan pasti?',
      answer: 'Kedua fitur tersebut adalah panduan edukasi dan perkiraan awal agar Anda lebih siap sebelum datang. Kondisi nyata komponen tetap dipastikan oleh mekanik di bengkel.',
    },
    {
      category: 'Pengerjaan',
      question: 'Apakah suku cadang bekas yang diganti boleh diminta?',
      answer: 'Boleh. Sampaikan ke mekanik sebelum pengerjaan dimulai agar part bekas disimpan dan dapat Anda lihat atau bawa pulang.',
    },
  ],
}
