/**
 * SINGLE SOURCE OF TRUTH — Identitas & Data Operasional Bengkel
 *
 * STATUS SAAT INI: GAMBARAN_UMUM (data sementara untuk prototipe/demo fungsional).
 * Sebelum pengumpulan final VIBEIT 2026, ganti seluruh field bertanda gambaran umum
 * dengan data resmi hasil konfirmasi langsung pemilik bengkel, lalu ubah:
 *   isSampleData: false
 *   verificationStatus: 'TERVERIFIKASI'
 */
export const workshop = {
  isSampleData: true,
  verificationStatus: 'GAMBARAN_UMUM', // 'GAMBARAN_UMUM' | 'TERVERIFIKASI'
  brandName: 'Bengkel Motor Mandiri',
  shortName: 'Motor Mandiri',
  tagline: 'Perawatan motor harian yang jujur, transparan, dan mudah dipahami sejak dari rumah.',
  area: 'Purwokerto, Banyumas',
  whatsappNumber: '6281200000000', // Nomor placeholder — ganti ke WA resmi bengkel
  phoneDisplay: '0812-0000-0000 (contoh)',
  address: 'Jl. Utama Purwokerto (alamat resmi menyusul konfirmasi pemilik)',
  landmark: 'Patokan lokasi & titik koordinat akan diperbarui sesuai alamat resmi',
  mapsUrl: 'https://www.google.com/maps/search/bengkel+motor+purwokerto',
  instagramUrl: '',
  timezone: 'Asia/Jakarta',
  // Jadwal 0 = Minggu ... 6 = Sabtu (null berarti libur)
  hours: {
    0: { open: '09:00', close: '15:00' },
    1: { open: '08:00', close: '17:00' },
    2: { open: '08:00', close: '17:00' },
    3: { open: '08:00', close: '17:00' },
    4: { open: '08:00', close: '17:00' },
    5: { open: '08:00', close: '17:00' },
    6: { open: '08:00', close: '17:00' },
  },
  hoursSummary: [
    { days: 'Senin – Sabtu', time: '08.00 – 17.00 WIB' },
    { days: 'Minggu', time: '09.00 – 15.00 WIB' },
  ],
  crowdPattern: [
    { window: '08.00 – 10.30', level: 'lengang', percent: 32, note: 'Waktu nyaman untuk servis rutin tanpa antre panjang.' },
    { window: '10.30 – 14.00', level: 'sedang', percent: 60, note: 'Arus kedatangan stabil, estimasi tunggu sedang.' },
    { window: '14.00 – 17.00', level: 'ramai', percent: 88, note: 'Biasanya padat sepulang kerja/kuliah, disarankan chat dulu.' },
  ],
  commitments: [
    {
      title: 'Konfirmasi Sebelum Ganti Part',
      description: 'Mekanik selalu menjelaskan kondisi komponen dan meminta persetujuan sebelum mengganti part tambahan.',
    },
    {
      title: 'Rincian Jasa & Komponen Jelas',
      description: 'Estimasi dipisahkan antara biaya jasa pengerjaan dan harga komponen agar mudah dibandingkan sesuai budget.',
    },
    {
      title: 'Transparansi Komponen Bekas',
      description: 'Part lama yang diganti dapat diperlihatkan atau dibawa pulang kembali sesuai permintaan pelanggan.',
    },
    {
      title: 'Ramah untuk Pengguna Awam',
      description: 'Bebas bertanya dengan bahasa sehari-hari tanpa rasa sungkan meski belum mengenal istilah otomotif.',
    },
  ],
  paymentMethods: ['Tunai', 'Transfer Bank', 'QRIS Resmi di Kasir'],
  faqs: [
    {
      category: 'Pengerjaan',
      question: 'Apakah harus booking dulu atau bisa langsung datang?',
      answer: 'Anda bisa langsung datang (walk-in). Untuk menghemat waktu saat jam ramai sore hari atau cek ketersediaan spare part tertentu, disarankan kirim ringkasan dari halaman ini ke WhatsApp terlebih dahulu.',
    },
    {
      category: 'Biaya & Bayar',
      question: 'Apakah estimasi biaya di website sudah harga final?',
      answer: 'Angka di website merupakan estimasi gambaran umum. Harga pasti selalu diinformasikan dan disetujui terlebih dahulu setelah mekanik memeriksa kondisi fisik motor.',
    },
    {
      category: 'Pengerjaan',
      question: 'Motor jenis apa saja yang bisa diservis?',
      answer: 'Melayani motor harian jenis matic, gigi tanpa kopling (bebek), dan gigi dengan kopling (sport) untuk perawatan rutin, rem, ban, kelistrikan dasar, serta servis CVT/rantai.',
    },
    {
      category: 'Biaya & Bayar',
      question: 'Kenapa tidak ada pembayaran QRIS langsung di website?',
      answer: 'Pada servis kendaraan, kondisi tambahan sering baru terlihat setelah komponen dibongkar. Pembayaran dilakukan setelah servis selesai dan disetujui agar terhindar dari salah transfer atau refund.',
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
