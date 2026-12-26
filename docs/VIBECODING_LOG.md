# VIBECODING_LOG.md — Catatan Iterasi AI & Validasi Manusia

Dokumen ini menjadi bukti proses untuk aspek **Implementasi VibeCoding (20%)** di **VIBEIT 2026 (UII Yogyakarta)** sekaligus bahan narasi pada Video Demo 3–5 menit.

Tujuannya mencatat **bagaimana tim mengarahkan AI secara terstruktur untuk memecahkan masalah nyata UMKM**, dilengkapi **keputusan & verifikasi manusia**.

---

## Riwayat Iterasi

### [2026-12-25] Tahap 1 — Problem Discovery, Setup Repo Baru, Workflow & Spesifikasi PDF
- **PIC:** Tim *Zhangg bebas katanya* (Arbany & tim, AI-assisted)
- **Masalah / Target:** Mengalihkan eksplorasi ke proyek **UMKM Bengkel Motor Independen** dalam repositori baru terpisah dari proyek florist sebelumnya. Perlu fondasi proyek, aturan AI, spesifikasi fitur rinci, dan pembagian kerja chatbot sebelum mulai coding UI penuh.
- **Strategi AI / Ringkasan Keputusan:**
  - Melakukan *problem mapping* dua arah (Pemilik Bengkel vs Pelanggan Awam), *5 Whys*, *Cross-Stakeholder Mapping*, dan *Prioritization Matrix*.
  - Memilih **React + Vite + Tailwind CSS v4** (100% *frontend-only*, tanpa backend/database/payment gateway) agar bebas biaya server bagi bengkel kecil dan minim risiko error saat dijuri.
  - Memilih **SVG Side-View 2D Zoom-In** daripada 3D berat agar ringan di HP dan teks edukasi tetap tajam.
  - Memisahkan data ke `src/data/workshop.js`, `anatomy.js`, `oilSchedule.js`, dan `services.js` (*brand-agnostic*, nol data palsu).
  - Menyiapkan kontrak *plug-and-play* `AssistantShell.jsx` agar fitur chatbot dapat dikerjakan paralel oleh rekan tim.
- **Output Tahap 1:**
  - Repositori `Bengkel_Landingpage` (`npm run build` lolos)
  - `AGENTS.md`, `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/VIBECODING_LOG.md`, `README.md`
  - Skema data & utilitas murni (`oilCalculator.js`, `icsGenerator.js`, `waBrief.js`)
  - PDF spesifikasi lengkap: `docs/Spesifikasi-Fitur-Landing-Page-Bengkel.pdf`
- **Validasi & Koreksi Manusia:**
  - Memastikan seluruh nama bengkel, alamat, nomor WA, harga jasa/part, dan testimoni dibiarkan placeholder (`MENUNGGU_KONFIRMASI`) sampai pemilik bengkel memberikan konfirmasi resmi.
  - Memastikan *safety disclaimer* wajib tampil pada seluruh fitur diagnosa/perawatan motor.

---

## Template Entri Berikutnya *(Salin & Isi Setiap Selesai Sprint)*

### [2026-12-25] Tahap 2 — Implementasi Landing Page Penuh (Data Gambaran Umum)
- **PIC:** Tim *Zhangg bebas katanya* (Arbany & tim, AI-assisted)
- **Masalah / Target:** Mewujudkan seluruh fitur analisis P-01 s.d. P-05 menjadi landing page interaktif nyata yang siap didemokan dan diuji langsung di Chrome.
- **Strategi AI / Prompt Utama:** Membangun UI *utilitarian workshop craft* (cream `#f6f4ef`, steel `#20373c`, terracotta `#c4512d`, font *Fraunces* + *Plus Jakarta Sans*) tanpa gradien AI generik, lengkap dengan:
  - `src/utils/liveStatus.js`: status buka/tutup otomatis WIB (`Asia/Jakarta`).
  - `src/modules/anatomy/MotorcycleSVG.jsx` & `MotorcycleAnatomy.jsx`: 3 ilustrasi SVG *side-view* (`matic`, `bebek`, `sport`), 6 titik interaktif, *zoom-in* presisi CSS transform (`translate(50 - x*s, 50 - y*s) scale(s)`) dengan *edge clamping*, garis penunjuk (*callout leader line*), dan panel edukasi di luar zoom agar teks tetap tajam.
  - `src/modules/oil/OilCalculatorSection.jsx`: kalkulator status ganti oli Hijau/Kuning/Merah (mode harian/mingguan), `localStorage`, dan unduhan pengingat kalender `.ics`.
  - `src/modules/estimator/ServiceEstimator.jsx`: filter layanan, pilihan opsi part, estimasi rentang rupiah & durasi *real-time*, serta katalog kategori spare part.
  - `src/components/WorkshopInfoSection.jsx`, `Navbar.jsx`, `Hero.jsx`, `Footer.jsx`, dan `BriefBar.jsx` (ringkasan WA terstruktur yang diposisikan di kiri bawah agar tidak bertabrakan dengan tombol Chatbot `AssistantShell.jsx` di kanan bawah).
- **Validasi & Koreksi Manusia:**
  - Seluruh data identitas, nomor WA, alamat, dan tarif sementara diberi label jujur **`GAMBARAN_UMUM`** agar siap diganti satu pintu di `src/data/workshop.js` & `src/data/services.js` begitu konfirmasi pemilik bengkel turun.
  - Kontrak `AssistantShell.jsx` untuk rekan tim tetap dipertahankan dan kini dapat melompat langsung ke tipe motor / bagian anatomi / seksi halaman.
  - Diuji dengan `npm run build` dan verifikasi langsung di browser (`http://127.0.0.1:5173/`).

```markdown
### [YYYY-MM-DD] Tahap X — Nama Fitur / Perbaikan
- **PIC:** [Nama anggota]
- **Masalah / Target:** [Problem P-XX yang diselesaikan]
- **Strategi AI / Prompt Utama:** [Ringkasan arahan ke AI]
- **Hasil Teknis:** [File berubah & fungsi yang berjalan]
- **Validasi & Koreksi Manusia:** [Apa yang dicek manual di HP/Desktop atau dikonfirmasi ke pemilik bengkel]
```

### [2026-12-25] Tahap 3 — Tanya Motor
- Mengaktifkan percakapan dan topik cepat dengan konteks motor, tautan ke fitur terkait, serta panduan lokal saat Nibie gagal.
- Menambahkan Vercel Function api/chat.js untuk validasi pesan dan akses Nibie dengan rahasia sisi server.
- Build berhasil. Uji Chrome 360×740, 390×844 dan 1440×900 tanpa luapan horizontal. Uji respons AI simulasi, fallback lokal dan navigasi oli berhasil. Uji langsung dengan kunci Vercel dan validasi mekanik masih diperlukan.

### [2026-12-25] Tahap 4 — Google Gemini
- Mengganti penyedia AI dengan Gemini 3.1 Flash-Lite via endpoint kompatibel OpenAI Google dan GEMINI_API_KEY di Vercel.
- Build dan simulasi respons sukses, kuota habis serta kunci kosong lulus. Pengujian langsung menunggu kunci Google.

### [2026-12-25] Tahap 5 — Kunci cadangan Gemini
- Membaca kunci bernomor dari environment Vercel dan menangani penolakan akses serta limit sementara. Mempertahankan Flash-Lite 3.1 dengan opsi Free Tier.
- Build berhasil dan tujuh uji simulasi lulus. Belum diuji dengan kredensial produksi.

### [2026-12-25] Tahap 6 — Gemini 3.5 Flash-Lite
- Mengubah model bawaan ke Gemini 3.5 Flash-Lite dan memeriksa ID model dalam simulasi permintaan. Build dan tujuh uji lulus. Kualitas respons langsung belum diuji.

### [2026-12-25] Tahap 7 — Kompatibilitas nama kunci
- Mendukung nomor kunci dengan dan tanpa garis bawah agar sesuai konfigurasi produksi. Uji simulasi lulus.

### [2026-12-25] Tahap 8 — Percakapan konsultasi
- Memilih materi anatomi dan interval oli sesuai topik percakapan, menambahkan penjelasan layanan, serta mengatur jawaban singkat tanpa emoji. Sumber edukasi tetap perlu ditinjau mekanik.
- Menambah uji konteks lanjutan, respons lokal dan penyaringan emoji. Sepuluh pengujian serta build lulus.

### Tur bengkel berbasis foto dan video

- Menggunakan aset pengguna dari download.zip untuk area interaktif motor dan terminal servis. Video tanpa audio hanya diputar setelah klik komputer di desktop, dengan zoom CSS menuju menu CRT. HP memakai gambar ringan dan tautan langsung.
- Pemeriksaan Chrome pada 360×740, 390×844, dan 1440×900. Data bengkel dan ilustrasi perlu ditinjau sebelum publikasi.

### Adaptasi visual Forge Automotive

- Tipografi serif, navigasi ringkas, pengaturan ulang formulir dan video desktop sesuai progres gulir. Foto dan video tetap dari pengguna. Mode pengurangan gerak dan HP tanpa unduhan video.
- Chrome 360×740, 390×844, 1440×900. Cek lebar, navigasi antarmodul dan arah gulir. Belum diuji di HP fisik.

### [2026-12-26] Audit & Hardening Keamanan Minimal (Branch `security/hardening-audit`)
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted)
- **Masalah / Target:** Menindaklanjuti daftar 8 kategori potensi serangan siber pada landing page dan `/api/chat.js` tanpa mengubah arsitektur utama maupun kontrak `AssistantShell.jsx`.
- **Hasil Teknis:**
  - `api/chat.js`: allowlist status `oil`, guard `req.body` non-objek, cek `Sec-Fetch-Site` / `Origin` vs `Host`, rate limit in-memory per-IP (*best-effort* per instance Vercel), dan pengetatan instruksi sistem terhadap prompt injection / luar topik.
  - `src/utils/icsGenerator.js`: sanitasi CRLF (`\r\n`/`\r`), karakter kontrol ASCII, validasi `recommendedDate`, dan sanitasi nama file `.ics`.
  - `src/utils/oilCalculator.js` & `src/modules/oil/OilCalculatorSection.jsx`: validasi tahun & clamp angka (`NaN`, negatif, `1e308`), validasi skema `localStorage`, serta batas `min`/`max` input.
  - `src/utils/waBrief.js`, `src/components/BriefBar.jsx`, & `src/components/WorkshopInfoSection.jsx`: penghapusan karakter bidi/RTLO & kontrol, batas panjang input, disclaimer estimasi awal pada penutup brief WA, dan `rel="noopener noreferrer"`.
  - `src/App.jsx` & `src/modules/estimator/ServiceEstimator.jsx`: filter layanan aktif agar selaras dengan `vehicleType`.
  - `src/utils/liveStatus.js`: fallback `UTC+7` saat `Intl.DateTimeFormat` melempar error zona waktu.
  - `vercel.json`: header keamanan (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`) dan cache jangka panjang `immutable` untuk aset `/tur/*`.
- **Validasi & Koreksi Manusia:**
  - Ditambahkan `tests/security.test.js` untuk menguji kasus guard API, CRLF `.ics`, clamping oli, sanitasi RTLO WA, dan fallback zona waktu.
  - Rate limit terdistribusi (Upstash Redis / Vercel Firewall) dan optimasi ukuran/hosting `masuk.mp4` (5,1 MB) tetap direkomendasikan di sisi infrastruktur produksi.

### [2026-12-26] Dropdown Jenis & Merek/Model Motor + Input Lainnya (Other)
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted)
- **Masalah / Target:** Memudahkan pelanggan memilih jenis transmisi dan merek/model motor langsung di seksi `03 / Biaya servis` (serta tersinkron dengan `02 / Perawatan` dan Brief WA), termasuk opsi `Lainnya (Other)` untuk motor di luar daftar.
- **Hasil Teknis:**
  - `src/data/oilSchedule.js`: memperbarui daftar model populer Indonesia per kategori transmisi (matic, bebek/manual tanpa kopling, sport/kopling), menandai opsi `Lainnya (Other)` (`isOther: true`), dan menambah helper `resolveVehicleModelLabel()`.
  - `src/App.jsx`, `src/modules/estimator/ServiceEstimator.jsx`, `src/modules/oil/OilCalculatorSection.jsx`, & `src/utils/oilCalculator.js`: mengangkat state `modelId` dan `customModelName` ke `App.jsx` agar pilihan motor tersinkron di semua seksi dan ringkasan Brief WA, serta menampilkan kolom ketik manual (maks 60 karakter) saat memilih `Lainnya (Other)`.
  - `src/modules/assistant/knowledge.js`: mengecualikan entri `isOther` dari referensi interval oli asisten.
- **Validasi & Koreksi Manusia:**
  - Menambah unit test pengelompokan model & perilaku `isOther` di `tests/security.test.js`.

### [2026-12-26] Perbaikan Offset Autoscroll Anchor Seksi
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted)
- **Masalah / Target:** Saat menekan tautan/tombol dari Hero menuju seksi (`#anatomi`, `#cek-oli`, `#estimasi`, `#info-bengkel`), `scroll-padding-top` berhenti di tepi atas `padding-block` seksi sehingga menyisakan ruang kosong terlalu besar di bawah navbar.
- **Hasil Teknis:** Mengatur `--section-pad-y` dan `scroll-margin-top: calc(28px - var(--section-pad-y))` (desktop) serta `calc(20px - var(--section-pad-y))` (mobile) pada `main > section:not(.tour)` di `src/index.css` tanpa mengurangi jarak visual antar-seksi saat scroll normal.

### [2026-12-26] Perawatan Berkala Lengkap per Tipe Motor & Sistem Pendingin
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted, `antislop` during)
- **Masalah / Target:** Seksi `02 / Perawatan` sebelumnya hanya menghitung ganti oli mesin, padahal kebutuhan perawatan berkala berbeda antara matic, bebek, dan sport (serta model berpendingin cairan vs udara).
- **Hasil Teknis:**
  - `src/data/oilSchedule.js`: menambah flag `liquidCooled` (`true` / `false` / `null`) pada setiap model motor.
  - `src/data/maintenanceSchedule.js`: sumber data tunggal jadwal perawatan berkala berdasarkan acuan pabrikan Indonesia (oli gardan, CVT/V-belt/roller, busi, filter udara, rem, coolant radiator kondisional, rantai & gir, filter oli, kopling, celah klep, ban & aki), fungsi `getMaintenanceItems()` dan `evaluateMaintenanceByOdometer()`.
  - `src/modules/oil/OilCalculatorSection.jsx`, `src/App.jsx`, `src/components/BriefBar.jsx`, `src/utils/waBrief.js`, & `src/components/Navbar.jsx`: menampilkan daftar perawatan berkala di bawah kalkulator oli dengan cek odometer opsional, tombol `Tambahkan ke Brief WA` (`>=44px`), dan penyelarasan label navigasi.
- **Validasi & Koreksi Manusia:**
  - Menambah unit test filter tipe motor/radiator, clamping odometer, dan sanitasi Brief WA di `tests/security.test.js`.
  - Berdasarkan review pengguna, daftar panjang di bawah kartu diubah menjadi **slider komponen interaktif langsung di dalam kartu 2 kolom** dengan navigasi pill + tombol `< / >` di bawah kartu, sehingga tiap komponen (oli mesin, oli gardan, CVT, rantai & gir, filter oli, kopling, busi, filter udara, rem, air radiator, ban & aki) memiliki input tanggal, status warna, file `.ics`, dan tombol Brief WA sendiri di tempat yang ringkas.
