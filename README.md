# Landing Page Interaktif UMKM Bengkel Motor — VIBEIT 2026

Proyek landing page interaktif berbasis **100% frontend** untuk membantu UMKM bengkel motor independen membangun identitas digital profesional sekaligus mengedukasi pelanggan awam sebelum datang ke bengkel.

Dikembangkan oleh **Tim Zhangg bebas katanya** (SMK Telkom Purwokerto, XI PPLG 2) untuk kompetisi **VIBEIT 2026: Vibe Coding Landing Page UMKM — Informatics Expo Universitas Islam Indonesia (UII)**.

> Panduan workflow AI & tim: baca [AGENTS.md](AGENTS.md), [docs/PRD.md](docs/PRD.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), dan [docs/VIBECODING_LOG.md](docs/VIBECODING_LOG.md).  
> Ringkasan spesifikasi fitur (format PDF ramah HP): [docs/Spesifikasi-Fitur-Landing-Page-Bengkel.pdf](docs/Spesifikasi-Fitur-Landing-Page-Bengkel.pdf).

## Status Saat Ini

* **Tahap:** `Tahap 1 — Fondasi Repo, Workflow VibeCoding, & Skema Data` (sedang menunggu konfirmasi final identitas, tarif asli, & foto dari pemilik bengkel).
* **Status Data Bengkel:** `MENUNGGU_KONFIRMASI` — seluruh informasi spesifik toko dipusatkan di `src/data/workshop.js` dan `src/data/services.js` tanpa data fiktif.

## Rencana Fitur Utama

1. **Anatomi Motor 2D Interaktif (*Side-View Zoom-In*):** Pilih tipe motor (*Matic, Bebek, Sport*), klik 6 komponen (*Rem, Ban, Lampu, Oli Mesin, Penggerak, Aki*), lihat *zoom-in* & garis penunjuk beserta kerusakan umum, tanda ganti, dan cara perawatan.
2. **Kalkulator Cek Jadwal Ganti Oli (Hijau / Kuning / Merah):** Hitung perkiraan pemakaian dari model motor, tanggal ganti terakhir, dan intensitas pemakaian → lengkap dengan unduhan pengingat kalender `.ics`.
3. **Estimasi Servis & Katalog Spare Part Transparan:** Rincian layanan, durasi, dan opsi komponen dengan konfirmasi harga akhir sebelum pengerjaan.
4. **Asisten / Chatbot Konsultasi Motor:** Kerangka *plug-and-play* (`src/components/AssistantShell.jsx`) siap diintegrasikan rekan tim di `src/modules/assistant/`.
5. **Branding Bengkel, Live Status WIB & Unified WhatsApp Brief:** Status buka/tutup otomatis, pola jam ramai/lengang, lokasi Google Maps, FAQ, dan generator pesan WhatsApp terstruktur.

## Tech Stack

* **React 19** + **Vite 6**
* **Tailwind CSS v4** (`@tailwindcss/vite`)
* **Lucide React** (ikon berlisensi ISC)
* Target Deploy: **Vercel** (statis `dist/`)

## Menjalankan Secara Lokal

```bash
npm install      # install dependency
npm run dev      # jalankan server development
npm run build    # build produksi ke folder dist/
npm run preview  # pratinjau hasil build produksi
```

## Disclaimer Keselamatan & Data

Seluruh panduan teknis, tanda kerusakan, dan interval ganti oli di website bersifat **edukasi & estimasi awal**, bukan pengganti diagnosa fisik oleh mekanik profesional.

## Tanya Motor di Vercel

Buat kunci di [Google AI Studio](https://aistudio.google.com/apikey) pada proyek Free Tier. Di Vercel → Settings → Environment Variables, simpan sebagai `GEMINI_API_KEY` untuk Production (dan Preview jika diperlukan), lalu deploy ulang. Jangan gunakan awalan VITE_. Model bawaan `gemini-3.5-flash-lite` bisa diganti melalui `GEMINI_MODEL`. Jika kuota habis, chatbot menggunakan panduan lokal.

`npm run dev` hanya menjalankan antarmuka dengan panduan lokal. Untuk menguji function gunakan Vercel Dev atau deployment Preview. Buka Tanya Motor, kirim pertanyaan dan cek label Asisten AI. Panduan lokal muncul jika kunci belum tersedia, permintaan gagal atau waktu tunggu habis.

Hingga tujuh pesan terakhir dan pilihan motor, komponen serta status oli dikirim ke Google Gemini untuk menjawab pertanyaan. Hindari data pribadi. Sebelum publikasi, verifikasi data contoh di src/data/workshop.js dan atur pembatasan permintaan untuk /api/chat di Vercel agar pemakaian API terkendali.

### Kunci cadangan

Tambahkan `GEMINI_API_KEY_2`, `GEMINI_API_KEY_3` dan seterusnya di Vercel lalu deploy ulang. Server mencoba kunci utama dahulu, lalu nomor terkecil berikutnya jika kunci ditolak (401, 403 atau 400 karena kunci tidak valid). Nomor boleh terlewat. Nilai kosong dan duplikat diabaikan.

Kuota Gemini berlaku per proyek. Saat menerima 429 dengan Retry-After dalam detik hingga dua detik, server mencoba sekali lagi dengan kunci yang sama. Jika tetap gagal atau waktu tunggu tidak tersedia atau terlalu lama, chatbot menggunakan panduan lokal. Semua percobaan berbagi batas 12 detik. Untuk biaya nol, gunakan hanya proyek Free Tier. Jalankan `node --test tests/chat.test.js` untuk menguji tanpa menghubungi Google.
