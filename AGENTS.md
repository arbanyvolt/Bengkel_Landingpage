# AGENTS.md — Panduan Kerja AI & Tim (Landing Page UMKM Bengkel Motor)

File ini adalah **sumber kebenaran aturan proyek** agar setiap anggota **Tim Zhangg bebas katanya** (SMK Telkom Purwokerto, XI PPLG 2) dan setiap AI coding agent bekerja dengan konteks yang sama, rapi, dan patuh pada ketentuan **VIBEIT 2026 (Informatics Expo UII)**.

## 1. Urutan Baca Wajib Sebelum Mengubah Kode

1. `docs/PRD.md` — Masalah nyata UMKM bengkel, spesifikasi 5 fitur utama, prioritas MVP, dan status verifikasi data.
2. `docs/ARCHITECTURE.md` — Struktur folder, mekanisme *Zoom-In* Anatomi Motor 2D, algoritma Kalkulator Oli, dan **kontrak integrasi Chatbot**.
3. `docs/VIBECODING_LOG.md` — Log iterasi AI & validasi manusia (bukti penilaian **Implementasi VibeCoding 20%** dan materi Video Demo 3–5 menit).

## 2. Konteks Proyek & Bobot Penilaian VIBEIT 2026

* **Ajang:** VIBEIT 2026 — Vibe Coding Landing Page UMKM (Universitas Islam Indonesia).
* **Batas Pengumpulan:** **Kamis, 31 Desember 2026, pukul 23.00 WIB**.
* **Expo Wajib:** Kamis, 7 Januari 2027, UII Yogyakarta.
* **Tech Stack:** React 19 + Vite + Tailwind CSS v4 + `lucide-react` (100% *frontend*).
* **Bobot Penilaian Resmi:**
  * Fungsionalitas: **25%**
  * Kreativitas & Inovasi: **25%**
  * Implementasi VibeCoding: **20%**
  * Kesesuaian Tema & Ide: **15%**
  * UI/UX Design: **15%**

## 3. Aturan Wajib (*Hard Guardrails*)

1. **100% Frontend-Only (Tanpa Database / Payment Gateway):**
   Jangan membangun login, dashboard inventori/restock, database server, atau pembayaran QRIS langsung. Seluruh alur konversi berakhir di **draf pesan WhatsApp terstruktur** (`src/utils/waBrief.js`) dan **pengingat kalender lokal `.ics`**.
2. **Satu Sumber Data (*Single Source of Truth*):**
   * Identitas, alamat, jam buka, pola keramaian, komitmen kerja, FAQ, dan nomor WA **wajib** dibaca dari `src/data/workshop.js`.
   * Data edukasi komponen motor di `src/data/anatomy.js`, interval oli di `src/data/oilSchedule.js`, serta layanan/spare part di `src/data/services.js`.
   * **Dilarang** melakukan *hardcode* nama/harga/nomor WA bengkel di dalam komponen JSX.
3. **Dilarang Mengarang Data UMKM (Ketentuan Lomba #4 & Larangan #2):**
   Selama `verificationStatus === 'MENUNGGU_KONFIRMASI'`, jangan mengisi angka rupiah, testimoni, nama pemilik, atau alamat fiktif. Tampilkan label jujur seperti `"Konfirmasi via WA"`.
4. **Safety Disclaimer Wajib:**
   Fitur **Anatomi Motor 2D** dan **Kalkulator Ganti Oli** wajib menyertakan keterangan singkat bahwa hasilnya adalah **panduan edukasi & estimasi awal**, bukan pengganti diagnosa fisik mekanik.
5. **Batas Wilayah Fitur Chatbot / Asisten (Pencegahan Konflik Git):**
   Logika Asisten Konsultasi Motor dikerjakan oleh rekan tim secara terpisah di **`src/components/AssistantShell.jsx`** dan **`src/modules/assistant/`**. AI/developer yang mengerjakan bagian halaman utama **tidak boleh** menghapus props kontrak `{ workshop, activeContext, onApplySuggestion }`.
6. **Keamanan Repo GitHub Publik (Ketentuan Lomba #5 & Halaman 06):**
   Repositori ini **wajib `public`** saat penilaian. **DILARANG** menyimpan API key/secret di frontend atau commit `.env`. Jika fitur chatbot memakai AI eksternal, wajib melalui Vercel Serverless Function (`/api/chat.js`) dengan fallback lokal otomatis.
7. **Kualitas Visual & Responsivitas:**
   * Hindari gaya template AI generik (gradien ungu-biru/neon). Gunakan estetika *utilitarian workshop craft* (token warna di `src/index.css`).
   * Uji di ukuran **360×740**, **390×844**, dan **1440×900** tanpa horizontal scroll.
   * Hormati `prefers-reduced-motion` pada animasi *zoom-in* anatomi motor 2D.
8. **Catat Setiap Iterasi Penting:**
   Setiap selesai fitur/refactor, tambahkan entri baru di `docs/VIBECODING_LOG.md` sebelum *commit*.
