# PRD — Landing Page Interaktif UMKM Bengkel Motor

> **Status Dokumen:** `DRAFT v1.0` — 25 Desember 2026
> **Objek UMKM:** Bengkel motor resmi independen *(identitas spesifik sedang dikonfirmasi; arsitektur 100% brand-agnostic melalui `src/data/workshop.js`)*.
> **Tim:** Zhangg bebas katanya — SMK Telkom Purwokerto (XI PPLG 2)
> **Ajang:** VIBEIT 2026 — Vibe Coding Landing Page UMKM (UII Yogyakarta)
> **Deadline:** Kamis, 31 Desember 2026, pukul 23.00 WIB

---

## 1. Tujuan & Pemetaan Bobot Penilaian

Membangun landing page interaktif **100% frontend** yang tidak hanya memberi identitas digital profesional bagi UMKM bengkel motor lokal, tetapi juga **menghilangkan kebingungan pelanggan awam sebelum datang ke bengkel** dan **meringankan beban penjelasan berulang pemilik/mekanik**.

| Aspek Penilaian | Bobot | Strategi Karya |
| :--- | :-: | :--- |
| Kesesuaian Tema & Ide | **15%** | Mengatasi masalah nyata bengkel kecil (belum punya media digital, asimetri pengetahuan, stigma harga, lupa jadwal servis). |
| Fungsionalitas | **25%** | Anatomi motor interaktif, Kalkulator Ganti Oli (Hijau/Kuning/Merah + `.ics`), Estimasi Servis & Spare Part, Live Status WIB, & Brief WA terpadu. |
| UI/UX Design | **15%** | Arah visual bersih & ramah pemula (*utilitarian workshop craft*), navigasi jelas di HP, bebas jargon membingungkan. |
| Kreativitas & Inovasi | **25%** | Bodi motor terpisah ke empat arah, disertai ilustrasi 3D dan penjelasan bertahap sesuai zona yang dipilih. |
| Implementasi VibeCoding | **20%** | Workflow terarah (`AGENTS.md`, `PRD.md`, `ARCHITECTURE.md`, `VIBECODING_LOG.md`), kode modular, dan validasi manusia pada data mekanik. |

---

## 2. Studi Kasus: Masalah Nyata → Solusi Digital

| Kode | Masalah Nyata | Dampak | Solusi di Landing Page |
| :-: | :--- | :--- | :--- |
| **P-01** | Pengguna awam tidak mengenal bagian motor & sulit menjelaskan keluhan (*"bunyi aneh / macet"*). | Pelanggan canggung (*mechanic anxiety*); mekanik butuh waktu lama menggali kronologi. | **Anatomi Motor Interaktif** (empat zona dan detail komponen 3D). |
| **P-02** | Lupa jadwal ganti oli & tidak sadar perbedaan interval antar jenis motor (*matic, bebek, sport*). | Perawatan terlambat, oli kering, kerusakan merembet mahal; bengkel kehilangan servis berkala. | **Kalkulator Status Ganti Oli** (input tipe/model, tanggal terakhir, pemakaian harian/mingguan → status **Hijau / Kuning / Merah** + tombol pengingat kalender `.ics`). |
| **P-03** | Cemas biaya & stigma *"getok harga"*, bingung spare part apa yang tersedia. | Menunda ke bengkel atau curiga terhadap rekomendasi mekanik. | **Estimasi Servis & Katalog Spare Part Transparan** (memisahkan jasa vs pilihan part + durasi + konfirmasi via WA). |
| **P-04** | Pertanyaan dasar berulang di WhatsApp & tidak ada media konsultasi awal. | Pemilik/mekanik kewalahan menjawab chat hal dasar di tengah jam sibuk. | **Kerangka Asisten / Chatbot Konsultasi Motor** *(dikerjakan rekan tim)* + FAQ terstruktur. |
| **P-05** | Belum punya media digital (bahkan IG/Maps kurang lengkap); info jam buka & lokasi kabur. | Sulit menjangkau pelanggan baru & rawan datang saat bengkel tutup. | **Branding Bengkel Terpadu** (Live Status buka/tutup WIB, pola jam ramai, patokan lokasi, Google Maps, & profil komitmen jujur). |

---

## 3. Spesifikasi 5 Modul Fitur Utama

### Modul 1 — Eksplorasi Anatomi Motor
* Mulai dengan motor utuh dan pilihan enam motor matic serta enam motor manual melalui tombol gelembung di kiri.
* Setiap model memiliki empat zona interaktif. Memilih satu zona memisahkan kelompok komponen dan menampilkan fungsi serta gejala secara bertahap.
* Pengunjung dapat beralih zona, memutar komponen 360°, memperbesar detail, membuka katalog, dan menyimpan bagian yang ingin dikonsultasikan ke draf WhatsApp.
* Klik ruang kosong untuk merakit ulang. Pertahankan keterangan edukasi di detail, dukungan pengurangan gerak, dan akses tanpa WebGL.

### Modul 2 — Kalkulator Cek Jadwal Ganti Oli (Hijau / Kuning / Merah)
* **Input pengguna:**
  1. Tipe motor (`Matic` / `Bebek` / `Sport`) & model populer (contoh: Honda Beat, Vario, Supra X, Vixion, dll.).
  2. Tanggal terakhir ganti oli (`date picker`).
  3. Mode pemakaian: **Harian** (`km/hari` atau preset *Santai / Harian / Komuter / Intens*) **atau** **Mingguan** (`berapa kali seminggu × rata-rata km/perjalanan`).
* **Output otomatis:**
  * Estimasi total km ditempuh & hari berlalu sejak ganti terakhir.
  * Status warna **Lampu Lalu Lintas**:
    * **Hijau (`Aman`):** `< 80%` acuan interval dan sisa waktu `> 14 hari`.
    * **Kuning (`Persiapan Ganti`):** `≥ 80%` acuan atau sisa waktu `≤ 14 hari` *(saran jadwalkan minggu ini / 1–2 minggu lagi)*.
    * **Merah (`Sudah Saatnya Ganti`):** `≥ 100%` acuan km atau waktu.
  * Tombol **“Simpan Pengingat ke Kalender (`.ics`)”** (100% lokal via `icsGenerator.js`).
  * Tombol **“Tanya Stok Oli ke WhatsApp”** (otomatis menyisipkan model motor & hasil cek).
  * Menyimpan input terakhir secara lokal di `localStorage` agar tidak hilang saat halaman di-refresh.

### Modul 3 — Estimasi Servis & Katalog Spare Part Transparan
* Daftar layanan terfilter berdasarkan kategori (`Perawatan Rutin`, `CVT / Rantai`, `Rem & Ban`, `Aki & Lampu`) dan tipe motor.
* Pengguna mencentang beberapa layanan + opsi komponen (bila tersedia) → melihat **ringkasan estimasi durasi pengerjaan** & rentang biaya *(hanya tampil angka jika pemilik sudah mengonfirmasi tarif; jika belum, tampil jujur `"Konfirmasi via WA"`)*.
* Daftar ringkas **ketersediaan kategori spare part** yang disediakan bengkel (*Oli, Kampas Rem, Ban, CVT/Rantai, Aki/Lampu/Busi*).

### Modul 4 — Asisten / Chatbot Konsultasi Motor *(Ownership: Rekan Tim)*
* **Tahap ini:** Hanya disiapkan **kerangka UI & kontrak integrasi** (`src/components/AssistantShell.jsx`).
* **Target fungsi rekan tim:** Membantu menjawab keluhan mesin/motor secara *on-topic*, mengarahkan ke komponen di Anatomi motor, atau mengarahkan ke Kalkulator Oli / WhatsApp.
* **Aturan wajib:** Nol API key di kode frontend/GitHub publik; jika memakai LLM eksternal wajib lewat serverless proxy Vercel + fallback lokal.

### Modul 5 — Branding Bengkel, Live Status WIB & Unified WhatsApp Brief
* Hero profesional dengan identitas bengkel asli, **status buka/tutup otomatis berbasis WIB**, dan tombol aksi cepat (`Cek Anatomi Motor` & `Cek Ganti Oli`).
* Bagian **Komitmen Kejujuran Kerja**, **Pola Jam Lengang/Ramai** (dari keterangan pemilik), **Galeri Foto Asli**, **FAQ Akordeon**, **Patokan Lokasi + Google Maps**.
* **Sticky Bottom Summary Bar (mobile-first):** Menggabungkan konteks aktif (*area anatomi + status oli + layanan dipilih*) menjadi 1 klik pesan WhatsApp terstruktur via `src/utils/waBrief.js`.

---

## 4. Batasan Scope (*Out of Scope*)
* **Tidak ada** backend database, login akun pelanggan, atau dashboard admin/restock inventori.
* **Tidak ada** payment gateway / *generate* QRIS langsung.
* **Tidak ada** diagnosa otomatis berbasis klaim "pasti 100% rusak" — semua berbasis edukasi & estimasi awal.
* **Tidak ada** data fiktif (harga, testimoni, nama mekanik, atau alamat karangan).

---

## 5. Checklist Data Wajib Konfirmasi ke Pemilik Bengkel
* [ ] Nama resmi bengkel, tagline disukai, & izin tertulis/screenshot untuk lomba UII.
* [ ] Alamat lengkap, patokan lokasi, titik Google Maps, & nomor WhatsApp resmi.
* [ ] Jam buka harian & pola jam ramai/lengang.
* [ ] Tipe motor yang dilayani & daftar 6–10 layanan utama beserta tarif jasa/kisaran harga *part* asli.
* [ ] Kategori & merek *spare part* / oli yang benar-benar disediakan.
* [ ] Validasi mekanik atas interval oli (`oilSchedule.js`) & edukasi 48 zona serta ilustrasi komponen 3D.
* [ ] 4–6 foto asli bengkel, mekanik, dan area kerja.
* [ ] Jawaban jujur untuk FAQ (metode bayar, aturan antrean, garansi pengerjaan).
