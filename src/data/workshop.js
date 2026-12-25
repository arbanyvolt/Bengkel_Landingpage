/**
 * SINGLE SOURCE OF TRUTH — Identitas & Data Operasional Bengkel
 *
 * ATURAN KETAT (Lomba VIBEIT 2026):
 * - JANGAN mengarang nama bengkel, alamat, nomor WhatsApp, jam buka, ulasan, atau harga.
 * - Ganti nilai placeholder di bawah hanya dengan data hasil konfirmasi langsung
 *   dari pemilik bengkel, lalu ubah verificationStatus menjadi 'TERVERIFIKASI'.
 */
export const workshop = {
  verificationStatus: 'MENUNGGU_KONFIRMASI', // 'MENUNGGU_KONFIRMASI' | 'TERVERIFIKASI'
  brandName: '[Nama Bengkel Motor]',
  tagline: 'Perawatan motor harian yang jujur, transparan, dan mudah dipahami sejak dari rumah.',
  whatsappNumber: '', // Format internasional tanpa '+', contoh: '6281234567890'
  address: '[Alamat Lengkap Bengkel — Menunggu Konfirmasi]',
  landmark: '[Patokan Lokasi — Menunggu Konfirmasi]',
  mapsUrl: '',
  instagramUrl: '',
  timezone: 'Asia/Jakarta',
  // Jadwal 0 = Minggu ... 6 = Sabtu (null berarti libur)
  hours: {
    0: null,
    1: { open: '08:00', close: '17:00' },
    2: { open: '08:00', close: '17:00' },
    3: { open: '08:00', close: '17:00' },
    4: { open: '08:00', close: '17:00' },
    5: { open: '08:00', close: '17:00' },
    6: { open: '08:00', close: '17:00' },
  },
  crowdPattern: [
    // Diisi berdasarkan keterangan pemilik bengkel (bukan sensor real-time palsu)
    { window: '08:00 - 10:30', level: 'lengang', note: 'Waktu ideal jika ingin ditunggu santai (perlu konfirmasi pemilik).' },
    { window: '10:30 - 14:00', level: 'sedang', note: 'Pola umum tengah hari (perlu konfirmasi pemilik).' },
    { window: '14:00 - 17:00', level: 'ramai', note: 'Biasanya ramai menjelang sore/pulang kerja (perlu konfirmasi pemilik).' },
  ],
  commitments: [
    {
      title: 'Konfirmasi Sebelum Ganti Part',
      description: 'Mekanik menjelaskan kondisi komponen dan meminta persetujuan sebelum penggantian.',
      verified: false,
    },
    {
      title: 'Rincian Jasa & Komponen Jelas',
      description: 'Biaya dipisahkan antara jasa pengerjaan dan harga spare part sesuai kesepakatan.',
      verified: false,
    },
    {
      title: 'Transparansi Komponen Bekas',
      description: 'Komponen lama dapat diperlihatkan atau dibawa pulang bila pelanggan meminta.',
      verified: false,
    },
    {
      title: 'Ramah untuk Pengguna Awam',
      description: 'Bebas bertanya tanpa rasa sungkan meski belum memahami istilah teknis motor.',
      verified: false,
    },
  ],
  paymentMethods: [], // Contoh setelah konfirmasi: ['Tunai', 'Transfer Bank', 'QRIS di Kasir']
  testimonials: [], // HANYA isi ulasan asli dengan izin / dari Google Maps terverifikasi
  faqs: [
    {
      category: 'Pengerjaan',
      question: 'Apakah harus booking dulu atau bisa langsung datang?',
      answer: '[Menunggu konfirmasi pemilik bengkel mengenai aturan antrean walk-in & janji temu.]',
    },
    {
      category: 'Biaya & Bayar',
      question: 'Apakah estimasi biaya di website sudah harga final?',
      answer: 'Belum. Angka di website hanya estimasi awal. Harga pasti selalu dikonfirmasi mekanik setelah pemeriksaan fisik sebelum pengerjaan dimulai.',
    },
    {
      category: 'Pengerjaan',
      question: 'Motor tipe apa saja yang bisa diservis?',
      answer: '[Menunggu konfirmasi pemilik bengkel: matic, bebek, sport, merek tertentu, dll.]',
    },
    {
      category: 'Biaya & Bayar',
      question: 'Metode pembayaran apa saja yang tersedia?',
      answer: '[Menunggu konfirmasi pemilik bengkel: tunai, transfer, atau QRIS resmi di tempat.]',
    },
  ],
}
