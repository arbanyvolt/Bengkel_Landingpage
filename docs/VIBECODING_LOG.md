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

```markdown
### [YYYY-MM-DD] Tahap X — Nama Fitur / Perbaikan
- **PIC:** [Nama anggota]
- **Masalah / Target:** [Problem P-XX yang diselesaikan]
- **Strategi AI / Prompt Utama:** [Ringkasan arahan ke AI]
- **Hasil Teknis:** [File berubah & fungsi yang berjalan]
- **Validasi & Koreksi Manusia:** [Apa yang dicek manual di HP/Desktop atau dikonfirmasi ke pemilik bengkel]
```
