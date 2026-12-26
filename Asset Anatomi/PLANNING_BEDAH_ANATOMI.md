# Planning Master — Studio Bedah Anatomi 12 Motor Indonesia

> **Sumber Data Teknis & Diagnosa:** [ensiklopedia-bedah-motor-indonesia.md](file:///D:/SMK%20TELKOM%20XI%20PPLG%202/Bengkel_Landingpage/ASSET%20IMAGE/ensiklopedia-bedah-motor-indonesia.md)
> **Master Studio Room:** [Empty_dark_automotive_studio_17fc1d59.jpg](file:///D:/SMK%20TELKOM%20XI%20PPLG%202/Bengkel_Landingpage/Asset%20Anatomi/Empty_dark_automotive_studio_17fc1d59.jpg)
> **Aset 12 Motor Utama (2K PNG Transparan):** [Aset motor](file:///D:/SMK%20TELKOM%20XI%20PPLG%202/Bengkel_Landingpage/ASSET%20IMAGE/12_referensi_motor/Aset%20motor)

---

## 1. Keputusan Final (ACC)

| Aspek | Keputusan | Catatan Eksekusi |
| :--- | :--- | :--- |
| **Jumlah Motor** | **12 Motor Populer Indonesia** | 6 Motor Matic (`01`–`06`) + 6 Motor Manual (`07`–`12`), seluruhnya `2720×1530` PNG RGBA hadap **KIRI 90°**. |
| **Jumlah Zona Bedah** | **4 Zona per Motor = 48 Zona Total** | Setiap zona memiliki **3–4 sub-pin anotasi** dengan data: *Fungsi · Gejala Umum · Interval Perawatan · Pencegahan · Solusi Bengkel*. |
| **Strategi Video** | **Opsi B (48 Video Full Spesifik)** — Prioritas Desktop | Setiap zona di setiap motor dibuatkan klip bedah Veo sendiri agar transisi bodi → daleman 100% akurat per model. |
| **Strategi Performa & Mobile** | **Adaptif Desktop vs Mobile** | Video di-load *on-demand* (`preload="none"`), dikompres MP4 H.264 ringan (~0,8–1,5 MB) + poster `.webp` End Frame. Untuk **POV Mobile** (jaringan 4G/hemat kuota), dapat memakai versi kompresi rendah atau *shared family video* ala Opsi A sebagai opsi fallback agar tetap super smooth. |
| **Anotasi & Panah** | **100% Kode (SVG + HTML/CSS)** | Semua gambar & video Google Flow **wajib bersih tanpa teks, tanpa panah, tanpa label** agar interaktif, tajam, teranimasi, dan responsif di HP. |
| **Target Integrasi Website** | **Project Landing Page hasil pull (`brainstorming landing page UMKM`)** | Dikerjakan di **Step 4**, setelah validasi prototipe video Step 3 beres. |

---

## 2. Matriks Lengkap 12 Motor × 4 Zona Bedah (48 Zona)

### Kategori 1 — Motor Matic (6 Motor × 4 = 24 Zona)

#### 01. Honda BeAT 110 eSP (`01_honda_beat.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `01_beat_z1_cvt.mp4` | **Transmisi CVT** | `01` Variator & Roller · `02` V-Belt · `03` Kampas Ganda · `04` Mangkok Kopling | **CVT gredek**, karet damper keras, mangkok *glazing*; servis tiap `3.000–5.000 km`. |
| Z2 | `01_beat_z2_esaf_aki.mp4` | **Rangka eSAF & Aki Dek** | `01` Pelat Rangka eSAF · `02` Sambungan Las Dek · `03` Aki `12V-3Ah MF` · `04` Sistem ISS | Karat/keropos rongga bawah dek (unit 2019–2023), aki drop/ISS mati; cek tiap `6 bln`. |
| Z3 | `01_beat_z3_pgmfi.mp4` | **Mesin eSP & PGM-FI** | `01` Throttle Body · `02` Injektor · `03` Filter Fuel Pump · `04` Busi & Kipas ACG | Brebet, tenaga tertahan, boros bensin, kerak karbon TB; infus/servis tiap `10.000 km`. |
| Z4 | `01_beat_z4_kemudi_cbs.mp4` | **Kemudi & Rem CBS** | `01` Bearing Komstir · `02` Kaliper & Cakram Depan · `03` Equalizer Kabel CBS · `04` Tromol Belakang | Stang tek-tek/nyangkut, kampas aus decit, kabel CBS seret; cek tiap `4.000–12.000 km`. |

#### 02. Honda Scoopy 110 eSP (`02_honda_scoopy.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `02_scoopy_z1_cvt.mp4` | **Transmisi CVT** | `01` Variator & Roller · `02` V-Belt · `03` Kampas Ganda · `04` Mangkok Kopling | Gredek tarikan bawah & roller peyang; servis tiap `3.000–5.000 km`. |
| Z2 | `02_scoopy_z2_smartkey_aki.mp4` | **Smart Key, ISS & Aki** | `01` Aki MF · `02` Modul SCU Keyless · `03` Remote CR2032 · `04` USB Charger | Aki soak lebih cepat karena arus standby Smart Key + ISS + charger; cek tiap `3–6 bln`. |
| Z3 | `02_scoopy_z3_roda12.mp4` | **Kemudi & Roda 12"** | `01` Komstir · `02` Bearing Roda 6201/6300 · `03` Fork Teleskopik · `04` Ban 12" Gambot | Komstir & bearing roda cepat oblak karena beban ban lebar 12"; cek tiap `8.000–10.000 km`. |
| Z4 | `02_scoopy_z4_esaf_cbs.mp4` | **Rangka eSAF & Rem CBS** | `01` Rongga Dek eSAF · `02` Cakram Depan · `03` Kabel Equalizer CBS · `04` Tromol Belakang | Potensi karat pelat eSAF tahun awal & perawatan rem CBS; inspeksi tiap `6 bln`. |

#### 03. Honda Vario 125 eSP (`03_honda_vario_125.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `03_vario125_z1_cvt.mp4` | **Transmisi CVT** | `01` Variator & Roller · `02` V-Belt · `03` Kampas Ganda · `04` Mangkok Kopling | Debu kampas ganda & panas di box kedap → gredek `0–20 km/jam`; servis `3.000–5.000 km`. |
| Z2 | `03_vario125_z2_waterpump.mp4` | **Radiator & Water Pump** | `01` Mechanical Seal · `02` Oil Seal & As Kipas · `03` Kisi Radiator · `04` Reservoir Coolant | Seal jebol → **oli kopi susu** & overheat; wajib coolant asli, kuras tiap `24.000 km`. |
| Z3 | `03_vario125_z3_komstir_fork.mp4` | **Kemudi & Shock Depan** | `01` Komstir · `02` Sil Oli Fork · `03` As Stanchion · `04` Oli Fork | Stang jatuh ke samping, sil fork bocor rembes; cek tiap `10.000 km`. |
| Z4 | `03_vario125_z4_soket_aki.mp4` | **Soket Sensor & Aki (ISS)** | `01` Aki `12V-5Ah` · `02` Soket Bawah/MIL · `03` Sistem ISS · `04` Kiprok/ECM | Starter tersendat, ISS padam, brebet akibat soket kotor lumpur; cek tiap `6 bln`. |

#### 04. Honda Vario 160 (`04_honda_vario_160.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `04_vario160_z1_cvt.mp4` | **Transmisi CVT eSP+** | `01` Pulley Primer · `02` V-Belt 160cc · `03` Kampas Ganda · `04` Mangkok Kedap | Box kedap senyap → panas terjebak, mangkok oval/gredek macet siang; servis `3.000–4.000 km`. |
| Z2 | `04_vario160_z2_esp_waterpump.mp4` | **Mesin 4V & Water Pump** | `01` Kepala Silinder 4V · `02` Weep Hole · `03` Mechanical Seal & Shaft · `04` Tutup Radiator | Rembesan *weep hole*, seal aus, suhu naik; kuras coolant tiap `24.000 km`. |
| Z3 | `04_vario160_z3_esaf.mp4` | **Rangka eSAF** | `01` Pelat Baja Dek · `02` Sambungan Las · `03` Drainase Air · `04` Coating Anti-Karat | Inspeksi korosi pelat eSAF tahun awal; cek tiap `6 bln` & keringkan pasca hujan. |
| Z4 | `04_vario160_z4_abs_smartkey.mp4` | **Smart Key, ABS & Aki** | `01` Aki GTZ6V/GTZ7V · `02` Modulator/Sensor ABS · `03` Modul Smart Key · `04` Sistem Pengisian ACG | Beban arus LED/ABS/Keyless bikin aki cepat drop; cek tiap `6 bln`. |

#### 05. Yamaha NMAX 155 (`05_yamaha_nmax_155.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `05_nmax155_z1_spul_smg.mp4` | **Soket Spul SMG *(Kode 12)*** | `01` Soket 3-Fase Spul · `02` Jalur Sinyal CKP/CPS · `03` Stator SMG · `04` SGCU | **Penyakit ikonik Kode 12:** soket meleleh → mati total; solder/skun paten, cek tiap `8.000 km`. |
| Z2 | `05_nmax155_z2_vva_tensioner.mp4` | **Mesin VVA & Tensioner** | `01` Solenoid VVA · `02` Tensioner Keteng · `03` Blok DiASil & Ring Piston · `04` Sil Klep | Suara *krik-krik* tensioner & **oli susut/menguap**; cek dipstick tiap `1.000 km`. |
| Z3 | `05_nmax155_z3_cvt_maxi.mp4` | **Transmisi CVT Maxi** | `01` Slide Piece & Roller · `02` V-Belt Maxi · `03` Kampas Ganda · `04` Per CVT & Mangkok | Gredek rendah & bunyi klotok pulley depan; servis `4.000 km`, V-Belt `25.000 km`. |
| Z4 | `05_nmax155_z4_waterpump_abs.mp4` | **Water Pump & Rem ABS** | `01` Seal Water Pump · `02` Radiator Kanan · `03` Cakram & Kaliper Depan · `04` Sensor Dual-ABS | Oli putih susu jika seal bocor; servis coolant `20.000–24.000 km` & cek kampas rem. |

#### 06. Yamaha Mio M3 125 (`06_yamaha_mio_m3.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `06_miom3_z1_cvt_bluecore.mp4` | **Transmisi CVT Blue Core** | `01` 3 Slide Piece · `02` 6 Roller · `03` V-Belt · `04` Kampas Ganda | *Slide piece* cepat aus & roller peyang → bunyi *klatak* saat langsam; servis `4.000 km`. |
| Z2 | `06_miom3_z2_tb_filter.mp4` | **Throttle Body & Filter Udara** | `01` Throttle Body · `02` Katup ISC · `03` Filter Udara Basah · `04` Injektor | Brebet putaran awal, langsam naik-turun (*hunting*); bersihkan TB `10.000 km`, filter `12.000 km`. |
| Z3 | `06_miom3_z3_komstir.mp4` | **Kemudi & Bearing Roda** | `01` Bearing Komstir · `02` Mur Segitiga · `03` Fork Teleskopik · `04` Bearing Roda | Stang goyang & bunyi di jalan keriting; cek tiap `10.000 km`. |
| Z4 | `06_miom3_z4_aki_rem.mp4` | **Kelistrikan, Aki & Rem** | `01` Aki MF · `02` Sistem Starter/SMG · `03` Cakram Depan · `04` Tromol Belakang | Aki lemah/drop & kampas rem aus; cek tegangan tiap `4–6 bln`. |

---

### Kategori 2 — Motor Manual (6 Motor × 4 = 24 Zona)

#### 07. Honda Supra X 125 FI (`07_honda_supra_x_125.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `07_supra125_z1_mesin_sil.mp4` | **Mesin & Sil Oli** | `01` Sil Persneling · `02` Sil Gir Depan · `03` Kampas Kopling Ganda · `04` Lonceng Kopling | Rembesan oli kolong kiri & kopling ganda selip di tanjakan; cek tiap ganti oli. |
| Z2 | `07_supra125_z2_rantai_gir.mp4` | **Rantai & Gir Set** | `01` Gir Depan · `02` Rantai `25–35 mm` · `03` Gir Belakang · `04` Tutup Rantai | Rantai kendur *krek-krek*, tarikan jedug, gigi lancip; lube tiap `500 km`, stel `2.000 km`. |
| Z3 | `07_supra125_z3_pgmfi.mp4` | **Injeksi PGM-FI & Busi** | `01` Throttle Body · `02` Injektor · `03` Busi · `04` Filter Udara | Brebet saat buka gas gigi 2/3; servis injeksi tiap `10.000 km`. |
| Z4 | `07_supra125_z4_bodi_kaki.mp4` | **Bodi Plastik & Kaki-kaki** | `01` Klip Cover Sayap/Batok · `02` Peredam Karet · `03` Dual Shock Belakang · `04` Rem Cakram/Tromol | Bodi getar bunyi *"brrr"* di RPM tertentu & periksa rem/shock saat servis. |

#### 08. Yamaha MX King 150 (`08_yamaha_mx_king_150.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `08_mxking_z1_keteng_kopling.mp4` | **Mesin 4V, Keteng & Kopling** | `01` Tensioner Keteng · `02` Rantai Keteng · `03` Kampas Kopling Basah · `04` Kabel Free-Play | Tensioner **nglotok**, oli susut di RPM tinggi, kopling gosong; ganti oli `2.000–2.500 km`. |
| Z2 | `08_mxking_z2_rantai_gir.mp4` | **Rantai & Gir Terbuka** | `01` Gir Depan · `02` Rantai Terbuka · `03` Gir Belakang · `04` Karet Tensioner Arm | **"Boros rantai"** (kencang-kendur tidak rata); bersihkan & lube tiap `500 km`. |
| Z3 | `08_mxking_z3_injeksi.mp4` | **Injeksi (TB & Karbon)** | `01` Throttle Body · `02` Injektor · `03` Ruang Bakar · `04` Busi & ECU | Nyendat gigi 1–2 merayap macet & *engine brake* kasar; bersihkan TB `8.000–10.000 km`. |
| Z4 | `08_mxking_z4_radiator_rem.mp4` | **Radiator & Rem Cakram** | `01` Kisi Radiator · `02` Reservoir Coolant · `03` Cakram & Kaliper Depan · `04` Cakram Belakang | Cek coolant, kisi radiator, dan keausan kampas rem ganda. |

#### 09. Honda CB150R Streetfire (`09_honda_cb150r.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `09_cb150r_z1_dohc_tensioner.mp4` | **Mesin DOHC & Tensioner** | `01` Lifter Tensioner · `02` Rantai Keteng · `03` Noken As DOHC · `04` Kepala Silinder 4V | **Penyakit ikonik: bunyi "klotok-klotok"** di kanan atas blok; cek tiap `10.000–15.000 km`. |
| Z2 | `09_cb150r_z2_kopling_rantai.mp4` | **Kopling Basah & Rantai** | `01` Rumah Kopling · `02` Kampas & Per Kopling · `03` Kabel Kopling · `04` Rantai & Gir | Dengung/selip di RPM tinggi & tuas keras; cek kopling tiap `20.000 km`. |
| Z3 | `09_cb150r_z3_usd_prolink.mp4` | **USD, Komstir & Pro-Link** | `01` Fork USD Gold · `02` Bearing Komstir · `03` Bushing Pro-Link · `04` Needle Bearing | Komstir *ngancing*/berat, Pro-Link bunyi *"tek/kriet"*; *grease* ulang tiap `12.000 km`. |
| Z4 | `09_cb150r_z4_radiator_kipas.mp4` | **Radiator, Kipas & Kelistrikan** | `01` Motor Kipas Radiator · `02` Thermoswitch · `03` Sekring · `04` Kisi Radiator | Kipas macet/korslet pasca banjir → suhu naik drastis di macet; cek sebelum musim hujan. |

#### 10. Yamaha Vixion 150 (`10_yamaha_vixion.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `10_vixion_z1_komstir.mp4` | **Kemudi & Komstir** | `01` Bearing Atas/Bawah · `02` Mangkok Komstir · `03` Segitiga Atas · `04` Mur Pengunci | **Penyakit turunan:** komstir oblak/klotek saat mengerem; cek tiap `8.000–10.000 km`. |
| Z2 | `10_vixion_z2_girboks_kopling.mp4` | **Girboks & Kopling** | `01` Kampas Kopling · `02` Tuas & Kabel Free-Play · `03` Girboks 5-Speed · `04` Oli JASO MA2 | Oper gigi keras/susah netral saat macet panas; ganti oli tiap `2.000–2.500 km`. |
| Z3 | `10_vixion_z3_waterpump.mp4` | **Radiator & Water Pump** | `01` Mechanical Seal · `02` Oil Seal · `03` Impeller · `04` Kisi Radiator | Coolant turun terus & oli kopi susu; kuras tiap `20.000 km`. |
| Z4 | `10_vixion_z4_deltabox_monocross.mp4` | **Deltabox & Monocross** | `01` Rangka Deltabox · `02` Bushing Link Monocross · `03` Swingarm · `04` Shock Belakang | Link monocross bunyi *"cit-cit"* & shock belakang bocor; *grease* tiap `12.000 km`. |

#### 11. Suzuki Satria F150 FI (`11_suzuki_satria_f150.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `11_satria_z1_dohc_tensioner.mp4` | **DOHC Overbore & Tensioner** | `01` Tensioner High-RPM · `02` Rantai Keteng · `03` Shim Klep · `04` Kepala Silinder DOHC | Kerja >10.000 rpm, kompresi `11,5:1`; cek keteng/shim tiap `12.000 km` & wajib RON 92/95. |
| Z2 | `11_satria_z2_radiator.mp4` | **Radiator Terekspos** | `01` Kisi Aluminium · `02` Area Rawan Kerikil · `03` Radiator Guard · `04` Jalur Coolant | Kisi penyok/bocor tertusuk kerikil ban depan; cek mingguan & pasang jaring pelindung. |
| Z3 | `11_satria_z3_rantai_gir.mp4` | **Rantai Roda & Gir Set** | `01` Rantai Heavy-Duty · `02` Gir Belakang · `03` Gir Depan · `04` Karet Arm | Cepat melar saat tarik RPM atas & mencambuk arm; lube tiap `500 km`. |
| Z4 | `11_satria_z4_komstir.mp4` | **Kemudi & Komstir** | `01` Bearing Komstir · `02` Segitiga Ayam Jago · `03` Fork Teleskopik · `04` Mur Pengikat | Cepat oblak karena bobot depan ringan & manuver lincah; cek tiap `8.000–10.000 km`. |

#### 12. Kawasaki KLX 150 (`12_kawasaki_klx_150.png`)
| Kode | File Video Target | Zona Bedah | Sub-Pin Anotasi (3–4) | Fokus Diagnosa Ensiklopedia |
| :-: | :--- | :--- | :--- | :--- |
| Z1 | `12_klx150_z1_usd_komstir.mp4` | **Fork USD & Komstir Trabas** | `01` Sil Oli Fork USD · `02` Sil Debu · `03` Bearing Komstir · `04` As Fork | Paling cepat kena trabas/lumpur; cek tiap habis trabas / `5.000 km`. |
| Z2 | `12_klx150_z2_karburator.mp4` | **Karburator Keihin NCV24** | `01` Jarum Pelampung · `02` Spuyer/Main-Pilot Jet · `03` Skep Vakum · `04` Selang Pembuangan | Kotor debu/lumpur → **banjir bensin** & brebet *(masih karbu, bukan injeksi!)*; servis `6.000–8.000 km`. |
| Z3 | `12_klx150_z3_mesin_keteng.mp4` | **Mesin Air-Cooled & Keteng** | `01` Sirip Pendingin Blok · `02` Tensioner Keteng · `03` Rantai Kamprat · `04` Oli Tahan Panas | Overheat tanpa radiator saat tanjakan macet; ganti oli `1.500–2.000 km` bila trabas. |
| Z4 | `12_klx150_z4_cradle_gir.mp4` | **Rangka Cradle & Gir Besar** | `01` Pipa Cradle Bawah · `02` Skid Plate · `03` Gir Belakang Besar · `04` Rantai Trabas | Karat/penyok benturan batu & rantai trabas; pasang *skid plate* + coating anti-karat. |

---

## 3. Standar Pipeline Produksi Video Google Flow Pro — Arsitektur **2-in-1** (Step 3)

Setiap 1 zona dari 48 zona menggunakan **Arsitektur Video 2-in-1** (`CSS Zoom` awal gratis di website + **1 video `Omni 1.2 Flash` 8 detik** yang berisi *buka cover* sekaligus *orbit 3D kanan–kiri*):

1. **Tahap A — Start Frame (Komponen Tertutup, Macro `-25°` Depan-Kiri)**
   - Setting: `Flow Agent OFF` · `Image` · **Nano Banana 3** · Thinking **High** · `16:9` · `2K` · `×2`
   - Referensi: Foto samping motor terkait (`01_`–`12_`).
   - Output: Close-up macro komponen dalam keadaan terpasang/tertutup dari sudut depan-kiri `-25°` di studio gelap *warm-neutral*, **tanpa teks/panah**.

2. **Tahap B — End Frame (Komponen Terbedah/Terbuka, Macro `+25°` Belakang-Kiri)**
   - Setting: `Flow Agent OFF` · `Image` · **Nano Banana 3** · Thinking **High** · `16:9` · `2K` · `×2`
   - Referensi: **HANYA Start Frame terpilih** *(atau referensi macro terbuka untuk sudut lawan)*.
   - Output: Cover luar dilepas bersih menampilkan daleman mekanik akurat sesuai ensiklopedia dari sudut belakang-kiri `+25°` (~50° rentang orbit horizontal), **tanpa teks/panah/alat/tangan**.

3. **Tahap C — Video Bedah 2-in-1 (`Frames to Video` · `Omni 1.2 Flash`)**
   - Setting: `Video` · **Frames (Start + End Frame)** · Model **`Omni 1.2 Flash`** *(model Omni terbaik di akun)* · `16:9` · **`720p`** *(tertinggi tersedia)* · **`8s`** · `×1` *(~24 kredit/video)*
   - **Fase 1 (`0s – 3s`, Auto-Play saat diklik):** Cover luar terbuka/terbelah mulus memperlihatkan daleman mekanik macro 3D.
   - **Fase 2 (`3s – 8s`, Interactive Drag Kiri ↔ Kanan 3D Orbit!):** Kamera mengorbit halus membentuk busur horizontal 50° (`-25° → 0° → +25°`) mengitari komponen yang terbuka — sehingga di website nanti user bisa **drag mouse / geser jari kiri–kanan** untuk mengontrol `video.currentTime` antara `3s` dan `8s` layaknya muter objek 3D!
   - Export web (Step 4): Kompres ke `.mp4` (H.264, `faststart`, *keyframe* rapat agar scrubbing mulus, target ~0,8–1,5 MB) + simpan End Frame sebagai `.webp` poster tajam (~80–150 KB).

---

## 4. Rencana Implementasi Website (Step 4)

Target repository: **project landing page hasil pull (`brainstorming landing page UMKM`)**.

### Desktop POV (Opsi B — 48 Video Full Spesifik)
1. **Stage Studio Gelap:** 1 background permanen (`Empty_dark_automotive_studio_17fc1d59.jpg`) + layer motor `.webp` transparan (dinormalisasi skala khususnya `11_suzuki_satria_f150`) + bayangan oval lembut di bawah roda (CSS).
2. **Selector Motor:** Filter `Matic` / `Manual` + carousel 12 motor (perpindahan mulus tanpa menggeser studio).
3. **Hotspot → CSS Zoom → Video 2-in-1 (Buka + Drag 3D Orbit):**
   - Klik 1 dari 4 zona → **CSS zoom instan** (`transform: scale()` + `transform-origin`) ke area komponen.
   - *Crossfade* & auto-play video **`0s → 3s`** (cover terbuka/terbelah mulus).
   - Setelah masuk fase orbit (**`3s – 8s`**), user bisa **drag mouse kiri ↔ kanan** untuk *scrub* `video.currentTime` (`3s ↔ 8s`) memutar sudut komponen secara fotorealistis! *(Video di-fetch lazy `preload="none"` saat diklik dan di-cache di memori browser.)*
4. **Panah SVG & Kartu Diagnosa Melayang:** Saat berhenti di sudut istirahat (*resting angle*), garis panah tipis SVG tergambar halus (*line-draw animation*) + titik pin `01`–`04` (otomatis tersembunyi saat user sedang drag orbit dan muncul sinkron kembali saat dilepas). Klik pin → mekar **kartu diagnosa melayang ringkas** *(bukan panel samping penuh)* berisi: **Fungsi · Gejala Umum · Perawatan & Pencegahan · Solusi Bengkel** + tombol `← Kembali`.

### Mobile POV (Ringan & Natural untuk Jempol)
1. Carousel motor *swipe* horizontal + tombol zona besar ramah sentuhan.
2. Saat zona diklik: video/gambar bedah tampil **lega di bagian atas** (bisa *swipe* halus untuk orbit atau tap pin angka bersih `01`–`04`) tanpa garis panah panjang yang saling tabrakan.
3. Di bawah gambar: **kartu diagnosa ringkas yang bisa di-*swipe* kiri–kanan** (sinkron dua arah dengan pin di atas) dan bisa **ditarik/dibuka lebih tinggi** (*bottom sheet*) untuk baca lengkap + tombol `← Kembali`.
4. **Optimasi Jaringan 4G:** Gunakan `.webp` ringan + opsi *fallback* **shared family video** (pola Opsi A) atau versi bitrate rendah khusus viewport mobile agar tetap *instant* & hemat kuota.

---

## 5. Checklist Status Eksekusi

- [x] Master Studio Room (`Empty_dark_automotive_studio_17fc1d59.jpg`)
- [x] 12 Cutout Motor 2K PNG Transparan (`01`–`12` di `ASSET IMAGE/12_referensi_motor/Aset motor/`)
- [x] Planning Master 12 Motor × 4 Zona (`PLANNING_BEDAH_ANATOMI.md`) — termasuk standar **2-in-1 (`Omni 1.2 Flash`)**
- [x] Prototipe Awal Video CVT Honda BeAT (`Veo 3.1 - Lite` & `Omni 1.2 Flash` zoom-dive) — ACC arah visual
- [ ] **Produksi Nyata Motor 01 — Honda BeAT 110 eSP (`Z1`–`Z4` 2-in-1):**
  - [ ] `01_beat_z1_cvt` (Transmisi CVT — 2-in-1 Final)
  - [ ] `01_beat_z2_esaf_aki` (Rangka eSAF & Aki Dek)
  - [ ] `01_beat_z3_pgmfi` (Mesin eSP & PGM-FI)
  - [ ] `01_beat_z4_kemudi_cbs` (Kemudi & Rem CBS)
- [ ] Produksi Nyata Motor 02–12 (44 video sisanya)
- [ ] Integrasi kode Step 4 (kompresi WebP/MP4 keyframe rapat, `anatomyData.js`, Drag 3D Scrub, Desktop + Mobile UI)
- [ ] Verifikasi browser Desktop & Mobile (posisi pin, scrub orbit 3D smooth, nol error)
