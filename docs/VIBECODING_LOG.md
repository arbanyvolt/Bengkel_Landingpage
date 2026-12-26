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

### [2026-12-26] Hero Rolling Door Auto-Buka & Auto-Tutup (Zero-Jitter GPU Composited)
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted)
- **Masalah / Target:** Mengganti intro awal hero ke visual bengkel baru dengan pintu rolling door tertutup yang otomatis terbuka saat di-scroll sedikit (tanpa harus terus-terusan menggeser scroll) dan otomatis menutup kembali saat kembali ke paling atas, sekaligus mengatasi getaran horizontal 1–2px dari video AI hasil upscale 1080p.
- **Hasil Teknis:**
  - `public/tur/`: menggunakan foto asli 2000×1125 bebas geter (`ruang.webp` untuk interior terbuka, `pintu.webp` untuk tirai rolling door yang dipotong presisi mengikuti rel baja `x: 122..1878`, dan `motor.webp` untuk fallback mobile *reduced motion*), memangkas ukuran aset hero dari >5 MB menjadi ~800 KB.
  - `src/components/Hero.jsx` & `src/components/tour.css`: menerapkan panggung rasio 16:9 terkunci (`.tour-scene`) dengan animasi `translate3d` GPU 60/120fps untuk menaik-turunkan tirai rolling door lengkap dengan bayangan jatuh dinamis dan transisi pencahayaan ruangan; ambang scroll ringan (`>16px` auto-buka, `<=8px` auto-tutup) dengan pembalikan mulus di tengah animasi, zoom klik `Komputer servis` ke layar monitor depan (`76.5% 58%`), dan dukungan `prefers-reduced-motion`.
- **Validasi & Koreksi Manusia:**
  - Mengonfirmasi penyebab geter pada video hasil upscale 1080p melalui analisis *phase correlation* (pergeseran 1–2px pada frame 60–95) lalu menggantinya dengan komposit GPU foto asli agar 0px geter.
  - Diuji `npm run build`, 21 unit test (`chat.test.js` & `security.test.js`), dan verifikasi browser pada `1440×900`, `390×844`, dan `360×740`.

### [2026-12-26] Pembaruan Identitas Bengkel Resmi — Berkah Jaya Motor Purwokerto
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted)
- **Masalah / Target:** Menyesuaikan identitas, alamat, patokan lokasi, tautan Google Maps, nomor telepon/WA, jam operasional (termasuk sesi jeda Jumat), monogram navbar, dan judul halaman agar sesuai dengan listing Google Maps resmi **Berkah Jaya Motor Purwokerto**.
- **Hasil Teknis:**
  - `src/data/workshop.js`: mengganti data gambaran umum menjadi data **Berkah Jaya Motor Purwokerto** (`Jl. Prof. Dr. HR Boenyamin No. 117, Bancarkembar, Purwokerto Utara`, `0812-959-777`, `https://maps.app.goo.gl/wQEaHJAi3Vb8DFCb6`, jam buka `08.00–20.00 WIB` & Jumat `08.00–11.30 / 12.30–20.00 WIB`).
  - `src/utils/liveStatus.js`: menambah dukungan jadwal multi-sesi per hari (status `Sedang Istirahat` saat jeda Jumat) beserta unit test di `tests/security.test.js`.
  - `src/components/Navbar.jsx`, `src/components/tour.css`, & `index.html`: memperbarui monogram SVG menjadi `BJM`, menyesuaikan skala tipografi judul hero, dan memperbarui metadata `<title>`/`<meta description>`.

### [2026-12-26] Tata Letak Bengkel Bersih (Tanpa Troli Menghalangi) + Zoom Eksponensial 0% Halusinasi
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted)
- **Masalah / Target:** Memperbarui foto hero bengkel agar meja komputer bersih tanpa troli merah yang menghalangi (serta posisi mouse normal di kanan keyboard), sekaligus mengganti video AI dolly-in yang masih berhalusinasi dengan zoom GPU eksponensial mulus langsung dari foto asli 2000×1125 menuju tengah layar monitor.
- **Hasil Teknis:**
  - `public/tur/`: memperbarui `ruang.webp`, `pintu.webp`, dan `motor.webp` dari pasangan foto bengkel bersih terbaru, serta menghapus `masuk.mp4` (`4,72 MB`) sehingga beban aset hero kembali super ringan (~800 KB).
  - `src/components/Hero.jsx` & `src/components/tour.css`: menerapkan zoom optik eksponensial (`scale = 15.2^dive`) dengan perataan pusat linear (`MON_OFFSET_X = 26.55%`, `MON_OFFSET_Y = 9.51%`) pada `.tour-scene-zoom` yang dikendalikan penuh oleh scroll + `lerp`, disambung efek monitor menyala putih-krem `#f5f4f0` berisi menu layanan interaktif.
  - `src/components/Navbar.jsx`: memantau atribut `data-screen` via `MutationObserver` agar navbar otomatis berubah solid gelap saat layar putih monitor menyala.


### [2026-12-26] Hero Scroll-Scrubbed Walk-In + Layar Monitor Interaktif Di Dalam Bezel (Gaya CRT-Dive)
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted)
- **Masalah / Target:** Mengintegrasikan video Google Flow dolly-in bebas halusinasi (`masuk.mp4`) yang disinkronkan mulus dengan scroll, lalu saat berhenti di depan meja komputer, bezel monitor hitam asli tetap terlihat sementara layar di tengah monitor menyala dan berubah (terinspirasi `crt-dive.html` serta pola scrub engine dari skill `scroll-world` & `motionsites-web-builder`).
- **Hasil Teknis:**
  - `public/tur/masuk.mp4` (`4,68 MB`, 1080p, 24fps, `-g 2 -bf 0 +faststart`) & `public/tur/monitor.webp` (`121 KB`, frame akhir 95): di-encode dengan keyframe tiap 2 frame agar scrub maju/mundur instan tanpa tersendat, plus still frame akhir tajam saat kamera berhenti di depan monitor.
  - `src/components/Hero.jsx` & `src/components/tour.css`:
    - Memuat `masuk.mp4` sebagai in-memory `Blob` URL di desktop (`>=1024px`, mobile tetap ringan tanpa unduh video) dengan *seek coalescing* & `lerp` (`0.16`) yang terus sinkron lewat event `seeked`.
    - Memasang `.monitor-glass` terkunci sub-piksel di dalam bezel hitam `monitor.webp` (`left: 29.08%, top: 13.89%, width: 41.85%, height: 42.87%, skewX(1.7deg)`) dengan `container-type: size` (`cqw`), LED power hijau bezel, dan bias cahaya meja/keyboard.
    - 3 tampilan layar di dalam bezel mengikuti palet resmi website (`#f5f4f0`, `#ffffff`, `#191915`, `#5e5c57`, `#e2ddd3`, `#773f28`, `#232422`, `#1f6f4a`) sesuai progres scroll atau klik tab `01 Boot` / `02 Sistem` / `03 Menu`: (1) terminal boot mengetik dengan status hijau `OK`/`SIAP`, (2) ringkasan sistem bengkel dengan status buka/istirahat live, dan (3) menu layanan berisi 4 kartu interaktif menuju `#anatomi`, `#cek-oli`, `#estimasi`, dan `#info-bengkel`, dilanjutkan dive mulus masuk ke seksi `01 / Anatomi motor`.
  - `src/App.jsx` & `vercel.json`: meneruskan `liveStatus` ke `Hero` dan menambahkan `blob:` pada directive `media-src` CSP (`media-src 'self' blob:;`).
- **Validasi & Koreksi Manusia:**
  - Mengukur keempat sudut kaca dalam monitor pada `monitor.webp` (`y=150..613`, kemiringan perspektif `1.7°`) agar layar menyatu presisi di dalam bingkai plastik monitor, serta menyinkronkan pemudaran `.shutter-mask` agar rel rolling door atas tidak tertinggal menimpa video dolly-in.
  - Build `vite build` & 22 unit test (`tests/chat.test.js`, `tests/security.test.js`) lulus; dilanjutkan verifikasi browser desktop & mobile.

### [2026-12-26] Transisi monitor ke menu layar penuh
- **Masalah** — Konten dan interaksi menu menghilang saat kamera mendekati layar. HP sebelumnya melewati seluruh urutan monitor.
- **Perubahan** — Pintu, kamera, Boot, Sistem, dan Menu mengikuti progres gulir dua arah dengan peredaman berbasis waktu. Panel HTML tumbuh terpisah dari gambar monitor sehingga empat tautan layanan tetap terlihat dan aktif. HP dan jalur cadangan video memakai gambar WebP.
- **Validasi otomatis** — Build Vite dan 22 tes Node lulus. Chrome lokal diuji pada 1440×900, 1366×768, 768×1024, 390×844, 360×740, dan 844×390. Pemeriksaan mencakup gulir maju/mundur, batas panel, tautan layanan, keyboard, lewati intro, video gagal dimuat, serta mode minim gerakan. Ukuran HP disimulasikan di browser, belum diuji di perangkat fisik.

### [2026-12-26] Referensi ensiklopedia untuk chatbot dan panduan lokal
- Chatbot menerima konteks model motor. Panduan lokal menggunakan data profil motor, kode diagnostik, dan daftar perawatan berkala dari ringkasan ensiklopedia.
- Validasi otomatis sebelum push ke main mencakup 23 tes Node yang lulus dan build produksi Vite yang berhasil. Tes baru memeriksa respons lokal untuk kode 12 NMAX, perubahan warna oli, dan bunyi mesin CB150R.

### [2026-12-26] Pemulihan gerbang otomatis dan versi aset intro
- Gerbang kembali terbuka penuh setelah scroll melewati 16 px dan menutup ketika kembali ke 8 px atau kurang. Gerakan kamera dan panel monitor tetap mengikuti progres gulir.
- Foto dan video intro diimpor dari src/assets/tur agar Vite memberi nama berdasarkan isi file. Browser tidak lagi meminta foto lama dari URL tetap /tur/ yang disimpan selama satu tahun.
- Chrome 360×720 dan 1280×720 berhasil membuka penuh setelah satu guliran 22 px, menutup di posisi awal, dan membuka lewat tombol. Build produksi menghasilkan URL baru untuk kelima aset dan 23 tes Node lulus.

### [2026-12-26] Papan jam operasional, monitor putih dan navigasi
- Papan BUKA/TUTUP berayun dari huruf y pada Jaya. Papan, menu dan monitor memakai status WIB dari workshop.js yang disegarkan saat menit berganti atau tab dibuka kembali.
- Monitor menampilkan logo, status dan lima baris pemeriksaan. Guliran berikutnya menampilkan “Motor terawat. Perjalanan tenang.” Tautan layanan tersedia di navigasi layar penuh.
- Analisis REA atas JavaScript publik https://forgeautomotive.co.uk/ menjadi acuan titik pusat transformasi, urutan kata, pembesaran, blur, serta animasi menu. Identitas dan konten menggunakan BJM.
- Build Vite dan 25 tes Node lulus. Chrome lokal pada simulasi 360×740, 390×844 dan 1440×900 diuji maju/mundur tanpa luapan horizontal. Saat simulasi Jumat 11.35 WIB, papan menunjukkan TUTUP dan layar menunjukkan Sedang Istirahat. Jam mengikuti jadwal terverifikasi yang tersimpan di proyek.

### [2026-12-26] Transisi halaman saat navigasi dibuka
- View Transitions API mengecilkan tampilan aktif ke tengah saat menu dibuka dan membesarkannya kembali saat ditutup. Memilih tautan memperbesar bagian tujuan. Mode minim gerakan melewati zoom.
- Chrome desktop dan simulasi HP berhasil membuka dan menutup menu, mempertahankan posisi gulir saat kembali, membuka #cek-oli dan menutup lewat Escape. Build produksi serta 25 tes Node lulus.

### [2026-12-26] Transisi skuter ke Anatomi Motor
- Slogan tetap tampil sampai tertutup halaman Anatomi. Posisi vertikal halaman dikunci dengan CSS sticky selama transisi. Getaran dan kemiringan diterapkan pada bodi SVG, dengan efek knalpot dan tekstur jalan. Sudut kedua roda dalam radian dihitung dari jarak tempuh dibagi radius ban pada ukuran tampil.
- Chrome pada 360×740, 390×844 dan 1440×900 menunjukkan perubahan posisi vertikal slide 0 px sepanjang 89 sampel gerak per ukuran. Uji mencakup putaran kedua roda, scroll balik, tautan navigasi dan tombol jenis motor. Build produksi dan 27 tes Node lulus.

### [2026-12-26] Palet warna BJM
- Warna utama mengikuti lima nilai brand dari CSS publik Forge Automotive (#0C0C0C, #161616, #410306, #C5A064, #F2F1ED). Warna diterapkan pada navigasi, slogan, skuter, anatomi, kontrol layanan, ikon dan footer. Boot tetap putih dan warna status dibedakan.
- Chrome pada 360×740, 390×844 dan 1440×900 menampilkan transisi motor, anatomi, footer dan navigasi tanpa luapan horizontal. Build produksi dan 27 tes Node lulus.

### [2026-12-26] Monitor gelap dan tur enam komponen
- Mengikuti referensi visual Forge Automotive dan memeriksa kembali hasil REA serta JavaScript publik untuk efek pengisian teks per baris. Monitor menggunakan tekstur SVG lokal, warna hitam dan teks gading. Area kerja oli, estimasi dan informasi memakai tema gelap.
- Anatomi memperlihatkan model, enam titik, penjelasan yang berubah saat digulir, zoom dan panel gejala/perawatan. Komponen yang dipilih untuk brief tetap tersimpan selama pengunjung membaca bagian lain. Saat mode minim gerak aktif atau layar terlalu pendek, pengunjung berpindah memakai panah atau titik dan teks langsung terang.
- Build produksi dan 27 tes Node lulus. Simulasi Chrome pada 360×740, 390×844, 768×1024 dan 1440×900 menampilkan urutan enam komponen maju dan mundur. Uji tambahan mencakup 844×390, mode minim gerak, zoom, jenis motor, panel, brief lokal, pilihan pemakaian oli, serta estimasi. Tidak mengirim pesan ke WhatsApp.

### [2026-12-26] Navbar transparan
- Menghapus pergantian latar dan penyembunyian logo serta kontak saat menggulir. WhatsApp dan Maps selalu di kiri, logo BJM di tengah dan tombol menu di kanan. Tombol chat HP pindah ke sebelah tombol menu.
- Chrome pada lebar 320, 360, 390 dan 1440 px menunjukkan latar transparan, logo terpusat dan tombol dapat diakses di semua bagian serta menu. Build produksi dan 27 tes Node lulus.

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

### [2026-12-26] Polish Detail UI/UX, Ikon Komitmen, & Picker Tanggal/Jam Brief WA
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted, 3 subagent paralel + verifikasi browser lokal)
- **Masalah / Target:** Memperbaiki detail yang terlihat saat review: keempat kartu komitmen pada seksi `04 / Info bengkel` memakai ikon kembar (`ShieldCheck`), kolom `Rencana jam datang` pada modal Brief WA masih berupa teks biasa, alignment footer kartu `ServiceEstimator` terganggu oleh class `mt-4` ganda, format durasi panjang hanya menampilkan menit, konversi tanggal default kalkulator oli masih memakai UTC, dan copy disclaimer footer belum menyebut perawatan berkala.
- **Hasil Teknis:**
  - `src/data/workshop.js` & `src/components/WorkshopInfoSection.jsx`: memberi ikon unik pada tiap kartu komitmen (`ShieldCheck`, `ReceiptText`, `PackageCheck`, `MessagesSquare`), menambah warna badge amber untuk status `Sedang Istirahat`, `min-h-[44px]` pada tombol aksi lokasi/estimasi, serta `aria-hidden="true"` pada ikon dekoratif.
  - `src/utils/waBrief.js`, `src/components/BriefBar.jsx`, & `tests/waBrief.test.js`: mengganti input teks jam datang dengan picker `Tanggal` (`date`, min hari ini WIB) dan `Jam (WIB)` (`time`), tombol `Reset`, catatan jadwal non-blocking otomatis berbasis `workshop.hours` (termasuk jeda istirahat Jumat), backdrop modal yang bisa diklik, penutupan dengan tombol `Escape`, `max-h-[90dvh]` dengan scroll internal, dan 4 unit test baru.
  - `src/modules/estimator/ServiceEstimator.jsx`, `src/modules/oil/OilCalculatorSection.jsx`, & `src/components/Footer.jsx`: menghapus `mt-4` ganda pada footer kartu layanan agar sejajar rata bawah, memformat durasi `>= 60` menit menjadi `~X jam Y menit`, menambah `aria-pressed` dan empty-state filter, memperbaiki tanggal default/maksimum WIB pada `#oil-date`, mengganti clamping paksa di `#daily-km`, `#weekly-trips`, dan `#km-per-trip` dengan state string + validasi inline (`role="alert"`) agar pengguna bebas menghapus/mengetik ulang angka tanpa loncat ke `1`, dan memperbarui disclaimer footer menjadi `panduan perawatan berkala`.
- **Validasi & Koreksi Manusia:**
  - Menjalankan seluruh suite unit test Node (`chat`, `liveStatus`, `scooterPose`, `security`, `waBrief`), build produksi Vite, dan verifikasi langsung di browser lokal pada desktop (`1440×900`) dan mobile (`390×844`).

### [2026-12-26] Pembaruan Jadwal Perawatan Berkala Berdasarkan Riset Resmi Indonesia
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted, riset web AHM Honda / Yamaha / Kawasaki / Wahana Honda / Daya Auto / GridOto + `motorcycleEncyclopedia.js`)
- **Masalah / Target:** Daftar komponen di slider `02 / Perawatan` sebelumnya menggabungkan komponen yang beda subsistem (misalnya `Ban & Aki`, `Kampas & Minyak Rem`, `Busi & Filter Udara`, serta `Klep & Kopling`) dan belum mencakup komponen penting motor harian di Indonesia (`Throttle Body/Injektor`, `Filter Bensin`, `Celah Klep`, `Komstir`, `Oli Shock Depan`).
- **Hasil Teknis:**
  - `src/data/maintenanceSchedule.js`: memisahkan semua komponen yang beda subsistem, menambah `Throttle Body/Injektor`, `Filter Bensin (Fuel Pump)`, `Celah Klep`, `Komstir`, `Oli Shock Depan`, dan `Air Radiator` kondisional untuk bebek `Lainnya`, serta mengelompokkan setiap item dengan label `system` konsisten (`Mesin & Pelumas`, `Transmisi`, `Pengapian & Bahan Bakar`, `Pendinginan`, `Rem`, `Kelistrikan`, `Kaki-Kaki & Kemudi`). Total slide kini: Matic **13** (pendingin udara) / **14** (radiator), Bebek **14** / **15** (`Lainnya`), Sport **15** (pendingin udara) / **16** (radiator).
  - `src/modules/oil/OilCalculatorSection.jsx`: menampilkan label subsistem (`activeSlide.system`) tepat di samping nomor urut komponen di header kartu.
  - `tests/security.test.js`: memperbarui asersi untuk memverifikasi tidak ada lagi ID gabungan lama (`ban-aki-*`, `rem-*`, `busi-filter-sport`, `klep-kopling-bebek`), seluruh item memiliki `system`, dan jumlah slide mengikuti jenis motor serta pendinginan.
- **Validasi & Koreksi Manusia:**
  - Menjalankan seluruh 5 suite unit test Node, build produksi Vite, dan uji visual/interaktif di browser lokal pada desktop (`1440×900`) dan mobile (`390×844`).

### [2026-12-26] Pemisahan Peran Seksi 03 (Opsi A): Paket Servis, Spesialis Injeksi & Perbaikan
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted, riset web bengkel motor Indonesia)
- **Masalah / Target:** Setelah Seksi `02 / Perawatan` mencakup seluruh jadwal perawatan berkala rutin, Seksi `03 / Biaya servis` lama masih berisi 6 layanan ganti part rutin yang tumpang tindih dan belum menampilkan keunggulan asli Berkah Jaya Motor (spesialis injeksi & matic hingga turun mesin).
- **Hasil Teknis:**
  - `src/data/services.js`: mengganti katalog lama dengan **16 layanan bernilai tambah** dalam 5 kategori (`Paket Servis`, `Injeksi & ECU`, `Mesin & Pendingin`, `Kaki-Kaki & Kelistrikan`, `Inspeksi & Khusus`), menambah `symptomHint`, dukungan `durationLabel`/`isMultiDay`, flag `requiresLiquidCooling`, dan helper `isServiceAvailableForVehicle()`. Seluruh harga berlabel `GAMBARAN_UMUM` dan kontrak `{ name, description, durationMinutes }` untuk `api/chat.js` tetap dipertahankan.
  - `src/modules/estimator/ServiceEstimator.jsx` & `src/App.jsx`: memperbarui heading menjadi `03 / Paket & perbaikan` (`Pilih paket servis & perbaikan`), memfilter kartu & `briefServices` berdasarkan tipe motor serta sistem pendingin, menampilkan baris `Cocok untuk:`, dan memformat gabungan durasi harian + pengerjaan inap (`2-4 hari kerja`).
  - `tests/security.test.js`: menambah unit test katalog layanan, filter motor/radiator, kelengkapan `symptomHint`, status `GAMBARAN_UMUM`, dan larangan em dash.
- **Validasi & Koreksi Manusia:**
  - Menjalankan seluruh 5 suite unit test Node, build produksi Vite, dan verifikasi langsung di browser lokal pada desktop (`1440×900`) dan mobile (`390×844`).

### [2026-12-26] Penyederhanaan Input Angka Pemakaian Motor (Tanpa Warning Merah)
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted, koreksi UX pengguna)
- **Masalah / Target:** Banner warning merah `role="alert"` pada input `Harian`/`Mingguan` (`#daily-km`, `#weekly-trips`, `#km-per-trip`) membuat tampilan & pengalaman mengetik terasa kaku.
- **Hasil Teknis:** Mengembalikan ketiga input di `src/modules/oil/OilCalculatorSection.jsx` ke native `type="number"` (`min=1`, `step=1`, `inputMode="numeric"`) dengan `updateBoundedInput`, `commitBoundedInput`, dan `handleNumericKeyDown`: bebas dikosongkan saat mengedit, batas atas langsung dibatasi (`300`/`30`/`200`), otomatis rapi ke `>= 1` saat `blur`/`Enter`, dan kartu hasil menampilkan pesan netral selama nilai sementara kosong/`0`.
- **Validasi & Koreksi Manusia:**
  - Menguji ulang 5 suite unit test Node, build produksi Vite, dan interaksi langsung di browser lokal (`http://localhost:5173/#cek-oli`).

### [2026-12-26] Koreografi Scroll 3D Anatomi Motor (Body Hilang, Part Menjauh, Putar 360°, & Teks Nyala per Kata)
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted)
- **Masalah / Target:** Menyempurnakan tampilan 3D anatomi motor agar sejalan dengan alur scroll-story halaman: saat digulir pada 6 komponen utama (`Mesin`, `CVT/Penggerak`, `Sistem Rem`, `Ban & Pelek`, `Kelistrikan`, `Suspensi`), bodi langsung menghilang, semua komponen lain menjauh dari motor, komponen fokus berputar 360° sambil penjelasan di kanan menyala kata demi kata lalu memudar (gaya Forge) saat seluruh komponen kembali menyatu sebelum masuk komponen berikutnya, sambil tetap mempertahankan klik & inspeksi 360° untuk seluruh 36–37 komponen.
- **Hasil Teknis:**
  - `src/data/anatomy.js`: menambahkan katalog 6 komponen utama `mainTourFor(type)` dengan pemetaan langsung ke node GLB masing-masing motor (`BeAT 110 eSP`, `Supra X 125 FI`, `CB150R StreetFire`) beserta panduan gejala & perawatan suspensi.
  - `src/modules/anatomy/tourTimeline.js`: fungsi murni `computeTourFrame()`, `scrollProgressForStep()`, dan `wordLightProgress()` yang mengatur fase hilang bodi, dispersi radial komponen non-fokus, putaran 360° mulus (`0 → 2π`), pencahayaan teks kata demi kata, efek fade-out blur+scale antar-bab, serta penyatuan ulang sebelum lanjut ke komponen berikutnya dan seksi `02 / Perawatan`.
  - `src/modules/anatomy/studio.js`: menambahkan transisi transparansi panel bodi tanpa artefak z-buffer, dispersi radial 3D komponen lain menjauh dari pusat komponen fokus, pemusatan & pembesaran otomatis komponen fokus dengan rotasi 360° berbasis scroll, serta tetap mendukung klik langsung pada part 3D mana saja.
  - `src/modules/anatomy/MotorcycleAnatomy.jsx` & `src/modules/anatomy/anatomy.css`: sinkronisasi 60fps tanpa re-render React per piksel scroll untuk teks nyala kata demi kata, tombol lompat bab `01`–`06`, tombol `Bedah` & `Gejala`, akses penuh `Daftar bagian` (36–37 komponen 360°), serta fallback otomatis untuk `prefers-reduced-motion` dan layar pendek.
- **Validasi & Koreksi Manusia:**
  - Menambah 4 unit test baru di `tests/anatomy.test.js` (total 49/49 tes lulus) dan memverifikasi `vite build` serta uji visual Chrome lokal di desktop (`1440×900`) dan mobile (`390×844`) tanpa error maupun luapan horizontal.

### [2026-12-26] Perampingan Teks & Progressive Disclosure (Seksi 02, 03, & 04)
- **PIC:** Tim *Zhangg bebas katanya* (AI-assisted, branch lokal `refactor/copy-scannability`)
- **Masalah / Target:** Terlalu banyak teks terbuka rata di Seksi 02, 03, dan 04 (default 16 kartu di estimator, box penjelasan panjang di kalkulator oli, paragraf berulang di info bengkel) sehingga halaman terasa penuh meski fiturnya sudah jelas.
- **Hasil Teknis:**
  - `src/utils/oilCalculator.js` & `src/modules/oil/OilCalculatorSection.jsx`: memendekkan headline status jadi 3-5 kata, menghapus subjudul pengulang di kartu hasil, melipat `Info & tanda cek` menjadi toggle interaktif per komponen (reset otomatis saat ganti slide), merangkum acuan & disclaimer menjadi 1 baris mikro, dan memperingkas keterangan slider.
  - `src/modules/estimator/ServiceEstimator.jsx`: mengubah kategori default dari `Semua` ke `Paket Servis` (3 kartu) lengkap dengan jumlah layanan di tiap pill kategori, menampilkan 1 baris gejala utama dengan toggle `Detail pengerjaan` untuk deskripsi teknis, merangkum sidebar `Ringkasan Estimasi`, dan melipat `Stok Spare Part Umum` secara default.
  - Perbaikan ruang kosong kartu `ServiceEstimator.jsx`: menambah `items-start` pada grid kartu agar membuka `Detail` tidak menarik tinggi kartu sebelah, mengubah tombol opsi menjadi grid 2 kolom penuh beserta selisih harga, dan menggabung toggle `Detail`/`Tutup` sejajar dengan durasi di footer kartu.
  - Perbaikan kontras dark-mode & surface kartu (`OilCalculatorSection.jsx`, `ServiceEstimator.jsx`, `WorkshopInfoSection.jsx`, `index.css`): mengganti sisa `bg-white`/`text-white` yang bentrok dengan tema gelap `.workshop-chapter` (slider komponen, panah `<`/`>`, badge aksi, empty state), menyembunyikan scrollbar abu-abu slider, serta mengembalikan fill solid & border penuh pada 4 kartu komitmen dan 6 item FAQ di `#info-bengkel`.
  - `src/data/workshop.js` & `src/components/WorkshopInfoSection.jsx`: memendekkan deskripsi 4 komitmen menjadi 1 baris padat tanpa kicker `Komitmen 0X`, merapikan bar `Pola Keramaian` tanpa paragraf catatan panjang, memendekkan catatan pembayaran, menutup seluruh FAQ secara default (`openFaq = -1`), dan menghapus kicker kategori di tiap baris FAQ.
- **Validasi & Koreksi Manusia:**
  - Menjalankan seluruh 6 suite unit test Node (`anatomy`, `chat`, `liveStatus`, `scooterPose`, `security`, `waBrief`), build produksi Vite, dan uji visual/interaktif di browser lokal pada desktop (`1440×900`) dan mobile (`390×844`).

### [2026-12-26] Bedah interaktif untuk 12 motor

- Merombak slide anatomi agar langsung menampilkan motor. Tombol gelembung membuka enam pilihan matic dan enam manual. Gambar acuan dan latar studio tersedia sebagai 37 WebP dengan ukuran total 3,64 MB.
- Menyusun empat zona per model dari matriks bedah dan ensiklopedia lokal. Saat dipilih, empat lapisan gambar berpisah dan empat kelompok komponen muncul. Pengunjung dapat beralih kelompok, membaca gelembung penjelasan, serta membuka 36–43 komponen per model untuk diputar atau diperbesar.
- Menyesuaikan geometri ilustratif untuk beberapa konfigurasi mesin, roda, rangka dan penggerak. Model utuh memakai gambar tampak samping. Bentuk 3D memakai geometri bersama dengan beberapa variasi per model. Dimensi, bentuk dan penjelasan membutuhkan validasi mekanik.
- Menyimpan nama motor bersama bagian yang dipilih untuk konsultasi. Membatasi gulir tab kalkulator ke arah horizontal agar tautan langsung ke slide tetap pada tempatnya.
- Pengujian otomatis mencakup 68 tes Node dan build Vite. Peringatan ukuran modul studio 544 kB sebelum gzip masih ada. Modul dimuat dinamis. Uji Chrome meliputi desktop 1440×900, simulasi sentuh 390×844, 48 zona dengan gerak dikurangi pada 360×740, dan kegagalan WebGL. Pengujian di HP fisik belum dilakukan.
