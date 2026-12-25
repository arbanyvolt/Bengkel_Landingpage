# ARCHITECTURE.md — Peta Teknis, Mekanisme Fitur & Kontrak Tim

Dokumen ini menjelaskan struktur proyek **React + Vite + Tailwind CSS v4** agar pengerjaan antara anggota tim (halaman utama vs. chatbot/asisten) tetap bersih, modular, dan mudah di-deploy ke Vercel.

---

## 1. Struktur Folder Proyek

```text
Bengkel_Landingpage/
├── AGENTS.md                         # Aturan kerja AI & guardrail proyek
├── README.md                         # Pengantar repo publik GitHub
├── index.html                        # Entry HTML
├── package.json                      # Dependency & script Vite
├── vite.config.js                    # Vite + @vitejs/plugin-react + @tailwindcss/vite
├── vercel.json                       # Konfigurasi deploy statis Vercel (dist/)
├── docs/
│   ├── PRD.md                        # Spesifikasi produk & masalah -> solusi
│   ├── ARCHITECTURE.md               # Dokumen ini
│   ├── VIBECODING_LOG.md             # Bukti proses VibeCoding (20%)
│   └── Spesifikasi-Fitur-Landing-Page-Bengkel.pdf
└── src/
    ├── index.css                     # Tailwind v4 + CSS design tokens
    ├── main.jsx                      # React root mount
    ├── App.jsx                       # Orkestrator state global (ringan via useState)
    ├── data/                         # Single Source of Truth (brand-agnostic)
    │   ├── workshop.js               # Identitas, WA, jam buka, FAQ, komitmen
    │   ├── anatomy.js                # 3 tipe motor & 6 hotspot side-view
    │   ├── oilSchedule.js            # Acuan interval oli per tipe & model populer
    │   └── services.js               # Layanan, durasi, harga (null bila belum konfirmasi)
    ├── utils/                        # Fungsi murni 100% client-side
    │   ├── oilCalculator.js          # Rumus status ganti oli (hijau/kuning/merah)
    │   ├── icsGenerator.js           # Generator pengingat kalender .ics
    │   └── waBrief.js                # Generator pesan & URL WhatsApp terstruktur
    ├── components/
    │   └── AssistantShell.jsx        # Kerangka UI Chatbot (kontrak integrasi tim)
    └── modules/                      # (Akan ditambah saat Sprint Tahap 2)
        ├── anatomy/                  # Komponen SVG Side-View + Zoom-In + Callout Panel
        ├── oil/                      # Form & hasil Kalkulator Ganti Oli
        ├── estimator/                # Filter & kalkulator Estimasi Servis/Spare Part
        └── assistant/                # Area implementasi Chatbot oleh rekan tim
```

---

## 2. Mekanisme Utama: Anatomi Motor 2D (*Zoom-In* & *Callout Lines*)

Daripada memuat 3D `.glb` berat yang lambat di HP, kita menggunakan **SVG *side-view* responsif + CSS Transform GPU-accelerated**:

1. **Container Viewport (`overflow-hidden`, rasio `16:10` / `4:3`):**
   Di dalamnya terdapat 1 lapisan transformasi (`<div style={{ transform, transformOrigin }}>`) yang membungkus ilustrasi vektor SVG *side-view* sesuai tipe motor (`matic` / `bebek` / `sport`) serta marker *hotspot* bernomor/berikon.
2. **Transisi *Zoom-In*:**
   Ketika pengguna mengklik komponen (misal `rem` dengan `zoomTarget: { x: 24, y: 68, scale: 2.35 }`):
   ```js
   const tx = 50 - zoomTarget.x
   const ty = 50 - zoomTarget.y
   transform = `translate(${tx}%, ${ty}%) scale(${zoomTarget.scale})`
   transformOrigin = `${zoomTarget.x}% ${zoomTarget.y}%`
   ```
   *(Dengan `transition: transform 550ms cubic-bezier(0.22, 1, 0.36, 1)` dan otomatis instan bila `prefers-reduced-motion: reduce`).*
3. **Garis Penunjuk (*Callout Lines*):**
   Di atas titik `calloutAnchor` ditampilkan garis SVG halus menuju label nama bagian dan indikator urgensi, sedangkan panel detail lengkap dirender **di luar zoom** (samping kanan di Desktop, tepat di bawah gambar di HP) sehingga teks tetap tajam, besar, dan mudah dibaca!
4. **Reset:** Tombol `Lihat Utuh` mengembalikan `transform` ke `translate(0%, 0%) scale(1)`.

---

## 3. Algoritma Kalkulator Status Ganti Oli (`src/utils/oilCalculator.js`)

* **Input:** `vehicleType`, `modelId`, `lastChangeDate`, `usageMode` (`daily` / `weekly`), `dailyKm` (atau `weeklyTrips` × `kmPerTrip`).
* **Rumus:**
  * `daysElapsed = max(0, floor((today - lastDate) / 1 hari))`
  * `safeDailyKm = usageMode === 'weekly' ? (weeklyTrips * kmPerTrip) / 7 : dailyKm`
  * `estimatedKm = round(daysElapsed * safeDailyKm)`
  * `wearRatio = max(estimatedKm / intervalKm, daysElapsed / intervalDays)`
  * `remainingDays = min(ceil((intervalKm - estimatedKm) / safeDailyKm), max(0, intervalDays - daysElapsed))`
* **Kategori Status:**
  * `wearRatio >= 1` → **`merah` (`Sudah Saatnya Ganti`)**
  * `wearRatio >= 0.8 || remainingDays <= 14` → **`kuning` (`Persiapan Ganti`)**
  * Lainnya → **`hijau` (`Aman`)**
* **Output Pendukung:** Tanggal rekomendasi (`recommendedDate`) yang langsung dipakai `icsGenerator.js` untuk mengunduh file `.ics` ke kalender HP tanpa server.

---

## 4. Kontrak Integrasi Chatbot / Asisten *(Untuk Rekan Tim)*

Agar pengerjaan UI utama dan fitur chatbot berjalan **paralel tanpa bentrok**:

* **Lokasi file milik rekan tim:**
  * UI trigger & drawer: `src/components/AssistantShell.jsx`
  * Logika / data tanya-jawab: buat folder `src/modules/assistant/`
* **Props yang diberikan `App.jsx`:**
  ```jsx
  <AssistantShell
    workshop={workshop}               // objek dari src/data/workshop.js
    activeContext={{
      vehicleType,                    // 'matic' | 'bebek' | 'sport'
      selectedPart,                   // objek hotspot aktif atau null
      oilStatus,                      // hasil calculateOilStatus() atau null
    }}
    onApplySuggestion={(payload) => {
      // payload opsional: { vehicleType?, partId?, serviceIds? }
    }}
  />
  ```
* **Aturan Keamanan & Stabilitas:**
  1. **Opsi Direkomendasikan (100% Lokal):** Basis data gejala/FAQ terstruktur + pencocokan kata kunci lokal → nol API key, nol biaya, nol error saat penjurian.
  2. **Opsi Hybrid (Opsional):** Jika memakai AI LLM eksternal, simpan API key di *Environment Variables* Vercel, akses lewat `/api/chat.js`, dan **wajib fallback ke mode lokal** bila gagal/timeout.
  3. **Dilarang keras** menaruh API key di dalam `src/` atau commit `.env`.

---

## 5. Deploy & Pengujian

* **Build Lokal:** `npm install` → `npm run dev` (development) → `npm run build` & `npm run preview` (uji hasil produksi).
* **Deploy Vercel:** Hubungkan repo publik `https://github.com/arbanyvolt/Bengkel_Landingpage` (otomatis terdeteksi Vite lewat `vercel.json`, output `dist/`).
