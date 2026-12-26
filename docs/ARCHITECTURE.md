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
    │   ├── anatomy.js                # Katalog dasar dan panduan perawatan
    │   ├── oilSchedule.js            # Acuan interval oli per tipe & model populer
    │   └── services.js               # Layanan, durasi, harga (null bila belum konfirmasi)
    ├── utils/                        # Fungsi murni 100% client-side
    │   ├── oilCalculator.js          # Rumus status ganti oli (hijau/kuning/merah)
    │   ├── icsGenerator.js           # Generator pengingat kalender .ics
    │   └── waBrief.js                # Generator pesan & URL WhatsApp terstruktur
    ├── components/
    │   └── AssistantShell.jsx        # Kerangka UI Chatbot (kontrak integrasi tim)
    └── modules/                      # (Akan ditambah saat Sprint Tahap 2)
        ├── anatomy/                  # Tampilan motor, pilihan zona, dan detail Three.js
        ├── oil/                      # Form & hasil Kalkulator Ganti Oli
        ├── estimator/                # Filter & kalkulator Estimasi Servis/Spare Part
        └── assistant/                # Area implementasi Chatbot oleh rekan tim
```

---

## 2. Anatomi interaktif

1. `anatomyCollection.js` memetakan 12 motor ke empat zona per motor. Koordinat memakai persen pada gambar transparan 16:9 dari `12_referensi_motor`. Komponen, fungsi, dan gejala mengikuti ensiklopedia di folder aset serta matriks zona di `PLANNING_BEDAH_ANATOMI.md`.
2. `MotorcycleAnatomy.jsx` memakai WebP responsif di `public/anatomy/collection/`. Klik pin atau siluet membuka empat kelompok. Teks di tengah muncul berurutan. Klik ruang kosong merakit ulang. Pilihan motor untuk eksplorasi terpisah dari input kalkulator oli.
3. `studio.js` dimuat saat mendekati slide. Three.js memproyeksikan posisi komponen dari koordinat pin ke empat area. Raycasting memilih objek. `tools/anatomy/collection.mjs` membangun bentuk ilustratif berdasarkan jenis mesin dan penggerak. Geometri belum divalidasi untuk servis atau identifikasi suku cadang.
4. Pada perangkat terbatas, kurangi detail geometri, resolusi pencahayaan, dan rasio piksel. Jika WebGL gagal, gambar dan penjelasan tetap tersedia. Pengaturan pengurangan gerak meniadakan animasi dan efek ketik.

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
