# Ensiklopedia Bedah Anatomi & Diagnosa Motor Populer Indonesia

> **Panduan Referensi "Dokter Bedah Motor" — Edisi Bengkel & Peta Servis 3D**
> Disusun berdasarkan peta populasi **AISI (Asosiasi Industri Sepeda Motor Indonesia)**, spesifikasi teknis pabrikan (AHM, YIMM, SIS, KMI), serta pola kerusakan khas bengkel harian di Indonesia.

---

## Bagian 1 — Peta Populasi Motor Indonesia (Data AISI)

Pasar sepeda motor domestik Indonesia berada di kisaran **6,33 – 6,41 juta unit per tahun** dengan dominasi mutlak transmisi otomatis:

| Segmen Resmi AISI | Pangsa Pasar | Merek Penguasa | Implikasi bagi Bengkel |
| :--- | :--- | :--- | :--- |
| **Skutik (Motor Matic)** | **~91,7% – 92%+** | Honda (~75–78% total pasar), Yamaha (#2), Suzuki, Piaggio/Vespa, TVS | ~9 dari 10 motor yang masuk bengkel adalah matic (fokus utama: **CVT, eSAF, injeksi, water pump, aki ISS/Keyless**) |
| **Bebek (Underbone)** | **~3,5% – 4,5%** | Honda (Supra X 125, Revo), Yamaha (MX King, Vega Force), Suzuki (Satria F150) | Populasi lama masih sangat masif di daerah & pekerja lapangan (fokus: **rantai/gir set, sil rembes, kampas kopling**) |
| **Sport (Naked / Fairing / Trail)** | **~3% – 4,5%** | Yamaha (Vixion, R15), Honda (CB150R, CBR150R), Kawasaki (KLX 150, Ninja) | Nilai servis rata-rata per kunjungan lebih tinggi (fokus: **tensioner keteng, coolant, pro-link, komstir, kopling**) |
| **Motor Listrik (EV)** | **< 1%** *(anggota AISI)* | Honda (EM1 e:, ICON e:), plus Polytron, ALVA, Gesits, Yadea | Masih niche; butuh keahlian baterai Li-ion, MCU/controller, & BLDC |

### Alur Triage Diagnosa Cepat (Metode Dokter Bedah)

```mermaid
flowchart TD
    A["Keluhan Pelanggan di Bengkel"] --> B{"Jenis Motor?"}
    B -- "Motor Matic (~92%)" --> C{"Area Gejala Utama"}
    B -- "Motor Manual (~8%)" --> D{"Area Gejala Utama"}

    C -- "Getar / Gredek di tarikan awal" --> C1["CVT: Debu mangkok, kampas ganda, damper, roller"]
    C -- "Brebet / Boros / Susah langsam" --> C2["PGM-FI / YM-FI: TB, injektor, fuel pump, busi"]
    C -- "Oli putih susu / Cepat panas" --> C3["Pendingin: Seal mechanical water pump & radiator"]
    C -- "Mati mendadak / Kode 12" --> C4["Kelistrikan: Soket spul meleleh / CKP / Aki drop"]
    C -- "Tek-tek di stang / Keropos dek" --> C5["Rangka & Kaki-kaki: Komstir & inspeksi eSAF"]

    D -- "Bunyi klotok / krik di mesin" --> D1["Kepala Silinder: Lifter tensioner & rantai keteng"]
    D -- "Selip / Keras oper gigi" --> D2["Kopling Basah: Kampas, per, kabel free-play & oli"]
    D -- "Berisik saat akselerasi/deselerasi" --> D3["Penggerak: Rantai kendur, gir lancip, karet tromol"]
    D -- "Oli kopi susu / Bocor radiator" --> D4["Pendingin: Seal water pump / kisi kena kerikil"]
    D -- "Stang oblak / Shock rembes" --> D5["Kaki-kaki: Komstir, sil fork, bushing pro-link"]
```

### Matriks 12 Keluarga Motor Paling Populer di Indonesia

| # | Kategori Bengkel | Model / Keluarga | Rangka | Mesin & Pendingin | Penyakit Paling Ikonik |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Matic** | Honda BeAT 110 eSP | eSAF (Pressed Steel) | 109,5cc SOHC 2V · Udara (kipas) | CVT gredek, karat eSAF, komstir |
| 2 | **Matic** | Honda Scoopy 110 eSP | eSAF (Pressed Steel) | 109,5cc SOHC 2V · Udara (kipas) | Aki ISS/Keyless drop, komstir (ban 12") |
| 3 | **Matic** | Honda Vario 125 eSP | Underbone (Pipa) | 124,8cc SOHC 2V · Radiator | CVT gredek, seal water pump bocor |
| 4 | **Matic** | Honda Vario 160 & PCX 160 | eSAF (Vario) / Double Cradle (PCX) | 156,9cc SOHC 4V eSP+ · Radiator | CVT gredek ruang kedap, water pump, aki |
| 5 | **Matic** | Yamaha NMAX 155 & Aerox 155 | Underbone (Pipa) | 155cc SOHC 4V VVA · Radiator | **Kode 12 (soket spul)**, tensioner, oli susut |
| 6 | **Matic** | Yamaha Mio M3 & Fazzio Hybrid | Underbone (Pipa) | 125cc SOHC Blue Core · Udara | Slider/roller CVT bunyi, aki Hybrid/SSS |
| 7 | **Manual** | Honda Supra X 125 FI | Underbone | 124,89cc SOHC 2V · Udara · 4-speed rotari | Bodi getar, sil persneling/gir rembes |
| 8 | **Manual** | Yamaha MX King 150 | Underbone Sport | 150cc SOHC 4V · Radiator · 5-speed | Tensioner nglotok, boros rantai & gir |
| 9 | **Manual** | Honda CB150R & CBR150R | Truss / Teralis | 150cc DOHC 4V · Radiator · 6-speed | **Tensioner klotok**, karet pro-link, komstir |
| 10 | **Manual** | Yamaha Vixion / R & R15 VVA | Deltabox (Perimeter) | 150/155cc SOHC VVA · Radiator · 5/6-speed | Komstir oblak, seal water pump, monocross |
| 11 | **Manual** | Suzuki Satria F150 FI | Underbone Ayam Jago | 147,3cc DOHC 4V Overbore · Radiator · 6-speed | Tensioner high-RPM, radiator terekspos |
| 12 | **Manual** | Kawasaki KLX 150 | Semi-Double Cradle | 144cc SOHC 2V · Udara · Karburator Keihin | Komstir & sil fork trabas, karbu banjir |

---

## Bagian 2 — Bedah Anatomi & Diagnosa: KATEGORI 1 — MOTOR MATIC

---

### 2.1 Honda BeAT 110cc eSP *(Raja Jalanan Indonesia — ~1,5–1,6 Juta Unit/Tahun)*

#### Spesifikasi Teknis Asli
- **Rangka:** eSAF (*enhanced Smart Architecture Frame*) — lembaran baja cetak las laser *(generasi lawas sebelum 2020 memakai underbone pipa tubular)*
- **Mesin:** 4-langkah, SOHC, 2-katup, eSP, silinder horizontal (tidur) + pendingin udara paksa (kipas kanan)
- **Kapasitas / Bore × Stroke / Kompresi:** `109,5 cc` · `47,0 × 63,1 mm` *(long-stroke)* · `10,0 : 1`
- **Tenaga / Torsi:** `6,6 kW (9,0 PS) / 7.500 rpm` · `9,2–9,3 Nm / 5.500–6.000 rpm`
- **Bahan Bakar & Pengapian:** PGM-FI (Injeksi) · Full Transistorized · Busi NGK MR9C-9N / Denso U27EPR9-N9
- **Transmisi & Kopling:** Otomatis V-Matic (CVT) · Kopling kering sentrifugal ganda
- **Starter & Aki:** ACG Starter (tanpa suara gigi dinamo) + Kick Starter *(varian tertentu)* · Aki `12V - 3Ah MF`
- **Suspensi / Rem / Ban:** Depan Teleskopik, Belakang Unit Swing Monoshock tunggal kiri · Depan Cakram Hidrolik 1-piston, Belakang Tromol (**CBS**) · Ban `80/90-14` (depan) & `90/90-14` (belakang)
- **Dimensi & Kapasitas:** Wheelbase `1.256 mm` · Ground clearance `147 mm` · Tinggi jok `740 mm` · Berat `89–90 kg` · Tangki `4,2 L` · Oli mesin `0,65 L`

#### Anatomi Atas-ke-Bawah
1. **Kokpit & Kemudi:** Stang tertutup batok cowl, spidometer semi-digital (`ECO` + `ISS`), saklar ISS/starter, master rem kanan & equalizer kabel CBS di tuas kiri → *headstock* dengan bearing komstir atas/bawah.
2. **Rangka eSAF & Dek Bawah:** Tulang lembaran baja cetak dari komstir turun ke lantai dek rata *(tempat **aki 12V-3Ah** terpasang rendah agar titik berat stabil)* lalu naik ke dudukan jok.
3. **Area Bawah Jok:** Bagasi U-Box `12 L`, **tangki bensin `4,2 L`** (pompa bensin submersible + pelampung), serta **ECM/ECU** di area tengah-belakang.
4. **Mesin Horizontal (Sisi Kanan):** Blok silinder tidur bersirip aluminium + *shroud* pengarah angin, kepala silinder SOHC 2-katup + injektor + *throttle body* di atas, **kipas pendingin menyatu dengan spul ACG Starter** di sisi kanan, knalpot standar + cover panas plastik.
5. **Transmisi CVT & Gardan (Sisi Kiri):** Box filter udara di atas CVT → *Fixed Drive Face* berkipas + Variator & 6 roller → V-Belt → *Sliding Sheave* + Per CVT + Kampas Ganda + Mangkok Kopling → Gearbox reduksi gardan belakang.
6. **Kaki-Kaki & Rem:** Fork teleskopik depan, cakram hidrolik kiri + tromol belakang kanan/dalam yang terhubung kabel CBS, monoshock tunggal kiri.

#### Tabel Diagnosa Dokter Bedah — Honda BeAT 110cc eSP

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CVT (Kampas Ganda & Mangkok)** | **CVT Gredek** (slip & getar tarikan awal); karet damper mengeras; mangkok *glazing* (mengkilap) | Motor bergetar hebat saat gas dibuka pelan dari diam (*stop-and-go*) | Bersihkan tiap `3.000–5.000 km` | Hindari buka gas spontan di macet; rutin semprot debu kampas | Bersihkan pakai *brake cleaner*, amplas halus mangkok, ganti karet damper/kampas ganda; opsional mangkok lubang/kartel |
| **Rangka eSAF** | Korosi / karat di rongga bawah dek hingga keropos/patah *(rawan unit produksi 2019–2023)* | Cat menggelembung/terkelupas di sambungan las dek; bunyi derit di area pijakan | Inspeksi tiap `6 bulan` | Keringkan dek setelah cuci/hujan; semprot *anti-rust* ke dalam rongga rangka | Cek klaim garansi rangka resmi (5 thn / 50.000 km AHM); las penguat/ganti rangka bila keropos |
| **Komstir (Steering Bearing)** | Peluru/mangkok komstir aus atau gompal | Stang terasa berat/nyangkut di tengah, oblak, bunyi "tek-tek" saat ngerem atau lewat lubang | Cek & *grease* tiap `12.000 km` | Kurangi kecepatan di jalan rusak; jangan semprot air *steam* langsung ke celah segitiga | Setel mur komstir bila hanya kendor; **ganti 1 set komstir ori** jika mangkok sudah baret |
| **PGM-FI (Injektor, TB, Fuel Pump)** | Kerak karbon di TB, nosel injektor tersumbat, filter *fuel pump* kotor | Mesin brebet saat digas, tenaga tertahan, langsam tidak stabil, boros bensin | Infus/servis tiap `10.000 km` | Pakai BBM minimal RON 90 bersih; jangan sering biarkan bensin hampir kosong | Bersihkan TB, infus injektor / *carbon clean*, ganti filter *fuel pump* & busi |
| **Kelistrikan (Aki & ISS)** | Aki cepat *drop* / soak | Starter elektrik berat/mati, lampu redup, indikator ISS tidak aktif | Cek tegangan tiap `6 bulan` | Matikan ISS saat macet parah; hindari aksesori listrik aftermarket berlebih | Cas ulang aki jika masih sehat; cek kiprok/pengisian ACG; ganti aki `12V-3Ah MF` ori |
| **Rem CBS (Cakram & Tromol)** | Kampas aus, piringan baret, kabel CBS seret | Bunyi decit besi, tuas rem dalam/kurang pakem | Cek tiap `4.000 km` | Jangan menaruh jari terus-menerus di tuas rem saat jalan | Ganti kampas depan/tromol belakang, lumasi & stel ulang equalizer CBS, kuras minyak rem |

---

### 2.2 Honda Scoopy 110cc eSP *(Skutik Retro-Modern Populer)*

#### Spesifikasi Teknis Asli
- **Rangka:** eSAF (*generasi terbaru 2020+*); generasi lama *underbone* pipa
- **Mesin:** Berbagi basis dengan BeAT — `109,5 cc` (seri lama `108,2 cc`), SOHC 2-katup, eSP, udara paksa (`47,0 × 63,1 mm`, kompresi `10,0 : 1`)
- **Tenaga / Torsi:** `6,6 kW (9,0 PS) / 7.500 rpm` · `9,2 Nm / 6.000 rpm`
- **Fitur Khas:** **Velg 12 inci** dengan ban *donat/gambot* (`100/90-12` depan & `110/90-12` belakang), *Smart Key System* (Keyless) pada varian atas, *ISS*, *Power Charger* USB/DC
- **Suspensi / Rem:** Teleskopik + Monoshock tunggal kiri · Cakram depan + Tromol belakang (CBS)

#### Anatomi Atas-ke-Bawah & Perbedaan Kritis dari BeAT
- Tata letak rangka eSAF, mesin tidur, ACG starter, aki di dek bawah, tangki `4,2 L` bawah jok, dan CVT identik dengan Honda BeAT.
- **Perbedaan utama yang memicu pola kerusakan khas Scoopy:** ban 12" yang lebih lebar/berat memberi beban tambahan pada **komstir & as roda/bearing**, sementara modul **Smart Key + SCU (Smart Control Unit) + ISS + Charger** menarik arus *standby* lebih besar dari aki kecil.

#### Tabel Diagnosa Dokter Bedah — Honda Scoopy 110cc eSP

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Aki & Sistem Smart Key/ISS** | Aki soak lebih cepat dibanding BeAT standar | Remote susah terbaca, lampu indikator kunci berkedip, tidak mau starter | Cek tegangan tiap `3–6 bulan` | Rutin panaskan/pakai motor; ganti baterai remote `CR2032` tiap 1 thn | Ganti aki MF berkualitas (tegangan stabil >12,4V); cek kebocoran arus *parasitic draw* di SCU |
| **Komstir & Bearing Roda 12"** | Lebih cepat oblak akibat ban gambot & bobot depan | Stang goyang/berat, bunyi "jedug" saat lewat polisi tidur | Cek tiap `8.000–10.000 km` | Jaga tekanan angin ban depan (`29 psi`) agar benturan tak langsung ke segitiga | Ganti bearing roda 6201/6300 & komstir ori satu set dengan gemuk tahan air |
| **CVT (Gredek & Roller)** | Sama seperti BeAT — gredek tarikan bawah & roller peyang | Getar di dek saat gas awal; tarikan terasa berat | Servis tiap `3.000–5.000 km` | Hindari beban berboncengan ekstrem + gas hentak | Bersihkan CVT, ganti roller & V-belt sesuai jadwal, rawat mangkok ganda |
| **Rangka eSAF** | Potensi karat pada rongga bawah dek (tahun awal eSAF) | Bercak karat di sambungan pelat dek bawah | Inspeksi tiap `6 bulan` | Keringkan air cucian, aplikasi anti-karat | Cek garansi resmi AHM; bersihkan & *coating* anti-karat |

---

### 2.3 Honda Vario 125 eSP *(Skutik Harian 125cc Paling Stabil)*

#### Spesifikasi Teknis Asli
- **Rangka:** **Underbone pipa baja konvensional *(BUKAN eSAF!)*** — sangat disukai mekanik karena kokoh & awet terhadap karat
- **Mesin:** `124,8 cc`, 4-langkah, SOHC, 2-katup, eSP, **pendingin cairan (radiator di sisi kanan)**
- **Bore × Stroke:** `52,4 × 57,9 mm` · Tenaga `~11,1 PS / 8.500 rpm` · Torsi `10,8 Nm / 5.000 rpm`
- **Kapasitas:** Tangki `5,5 L` · Bagasi `18 L` · Oli mesin `0,8 L`

#### Anatomi Atas-ke-Bawah
- **Perbedaan terbesar dari BeAT/Scoopy:** Mesin sudah memakai **radiator samping kanan** yang diputar langsung oleh poros engkol melalui **water pump (pompa air) dengan *mechanical seal*** — bukan lagi kipas udara paksa. Dek rata, tangki `5,5 L` dan bagasi `18 L` di bawah jok, aki di dek bawah, rangka pipa *underbone*.

#### Tabel Diagnosa Dokter Bedah — Honda Vario 125 eSP

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Water Pump & Mechanical Seal** | Seal *water pump* jebol / as kipas baret | Air radiator di *reservoir* cepat habis tanpa tetesan luar; **oli mesin berubah seperti kopi susu cokelat**; *overheat* | Cek *coolant* tiap `2.000 km`, kuras tiap `24.000 km` | **Wajib pakai coolant asli** (jangan air keran!) agar as tidak berkarat | Ganti 1 set *repair kit water pump* (mechanical seal, oil seal, bearing, & as bila baret), lalu *flushing* oli mesin |
| **CVT Gredek** | Penumpukan debu kampas ganda & panas di box kedap | Getar halus-kasar di kecepatan `0–20 km/jam` | Servis CVT tiap `3.000–5.000 km` | Jangan sering tahan gas di tanjakan macet | Bersihkan CVT, ganti kampas/damper, opsi substitusi kampas NMAX / mangkok bolong |
| **Komstir & Shock Depan** | Komstir oblak; sil shock depan bocor rembes | Stang terasa jatuh ke samping / oli rembes di tabung fork | Cek tiap `10.000 km` | Bersihkan kotoran pasir di as *stanchion* fork | Ganti komstir set; ganti sil shock + oli fork takaran presisi |
| **Soket & Aki (ISS)** | Aki lemah / soket sensor kotor (mil/brebet) | Starter tersendat, lampu ISS padam, kadang brebet | Cek tiap `6 bulan` | Bersihkan soket bawah dari lumpur; pakai aki `12V-5Ah` sehat | Ganti aki `5Ah`, bersihkan pakai *contact cleaner*, cek tegangan kiprok/ECM |

---

### 2.4 Honda Vario 160 eSP+ & Honda PCX 160 eSP+ *(Skutik 160cc 4-Katup)*

#### Spesifikasi Teknis Asli & Perbedaan Kunci Rangka
- **Basis Mesin Identik:** `156,9 cc`, 4-langkah, SOHC **4-katup (eSP+)**, pendingin cairan (radiator), `60,0 × 55,5 mm` *(overbore sporty)*
  - **Vario 160:** `~15,4 PS / 8.500 rpm` · `13,8 Nm / 7.000 rpm` · Rangka **eSAF** · Tangki `5,5 L` · Bagasi `18 L`
  - **PCX 160:** `~16,0 PS / 8.500 rpm` · `14,7 Nm / 6.500 rpm` · Rangka **Double Cradle baja *(BUKAN eSAF!)*** · Tangki `8,1 L` (di dek tengah!) · Bagasi `30 L` · Dual Shock belakang
- **Sistem Pengereman:** CBS (cakram/tromol) atau ABS (Double Disc)

#### Tabel Diagnosa Dokter Bedah — Vario 160 & PCX 160 eSP+

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CVT (Gredek & Panas)** | Box CVT dirancang sangat kedap agar senyap → panas terjebak, mangkok memuai/oval | Tarikan bawah gredek keras saat mesin sudah panas (macet siang hari) | Servis tiap `3.000–4.000 km` | Rutin kuras debu kampas ganda & cek kondisi per CVT | Amplas/ganti mangkok *balanced* / custom lubang ventilasi, ganti kampas ganda anti-gredek |
| **Water Pump (eSP+)** | Rembesan *weep hole* / seal water pump aus | Tetesan coolant di bawah mesin kanan, indikator suhu menyala, oli bercampur coolant | Kuras coolant tiap `24.000 km` | Hindari *overheat* di macet; jangan campur coolant beda jenis | Ganti *mechanical seal* + *oil seal* + *shaft* water pump; cek tutup radiator |
| **Rangka *(Khusus Vario 160)*** | Isu kerentanan korosi pelat eSAF tahun awal | Karat di sambungan dek bawah | Cek tiap `6 bulan` | Keringkan setelah kena hujan/banjir; anti-karat | Cek garansi 5 thn AHM *(PCX 160 aman karena pakai Double Cradle)* |
| **Aki & Smart Key / ABS** | Aki cepat *drop* karena beban *Smart Key*, ABS, HSTC (PCX), & lampu LED besar | Remote tidak respons, indikator ABS berkedip, gagal starter | Cek tiap `6 bulan` | Pastikan motor dipakai rutin; hindari pasang lampu *biled* boros tanpa relay | Ganti aki GTZ6V/GTZ7V ori, cek sistem pengisian ACG & konektor sensor ABS |

---

### 2.5 Yamaha NMAX 155 VVA & Aerox 155 VVA *(Primadona Maxi Scooter Yamaha)*

#### Spesifikasi Teknis Asli
- **Rangka:** Underbone pipa baja kokoh *(posisi tangki BBM di konsol dek tengah depan)*
- **Mesin:** `155 cc`, 4-langkah, SOHC **4-katup + VVA (*Variable Valve Actuation*)**, pendingin cairan (radiator), **DiASil Cylinder & Forged Piston**
- **Bore × Stroke:** `58,0 × 58,7 mm` *(hampir square)* · Tenaga `~15,1 HP / 8.000 rpm` · Torsi `13,9 Nm / 6.500 rpm`
- **Starter & Kelistrikan:** **SMG (*Smart Motor Generator*)** — menyatukan spul & starter halus
- **Suspensi & Rem:** Teleskopik + Dual Shock (sub-tank pada varian atas); Cakram depan-belakang (varian tinggi **Dual-Channel ABS**; beberapa Aerox bawah tromol belakang)

#### Anatomi Atas-ke-Bawah
- Tangki bensin diletakkan di **tulang tengah dek depan** sehingga rangka lebih kaku & bagasi belakang lega. Di sisi kanan mesin ada **radiator + water pump** serta jalur **soket 3-fase spul SMG** (titik paling krusial!). Di sisi kepala silinder ada **solenoid/aktuator VVA** yang menggeser profil noken as di `6.000 rpm`.

#### Tabel Diagnosa Dokter Bedah — Yamaha NMAX 155 & Aerox 155 VVA

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Soket Spul SMG *(Kode Error 12)*** | **PENYAKIT PALING IKONIK:** Soket jalur spul 3-fase meleleh/terbakar → hilang sinyal CKP/CPS | Muncul **Kode 12** di spidometer, motor mati mendadak & tidak bisa distarter | Cek soket tiap `8.000 km` | Bersihkan dari air/lumpur; beri *dielectric grease* tahan panas pada pin soket | **Jangan langsung ganti CKP!** Cek soket spul dulu; potong soket meleleh lalu **sambung solder / skun tembaga paten** + *heatshrink* |
| **Tensioner & Rantai Keteng** | Per tensioner otomatis melemah / macet (umum >20.000–30.000 km) | Suara *"krik-krik"* atau *"tek-tek"* kasar di sisi kanan atas mesin saat langsam | Cek tiap `15.000–20.000 km` | Ganti oli mesin tepat waktu; jangan geber saat mesin masih dingin | Ganti tensioner ori baru (atau opsi tensioner manual disetel mekanik ahli) + ganti rantai keteng bila sudah melar |
| **Blok Silinder, Ring Piston & Oli** | **Oli mesin berkurang / "menguap"** sebelum waktu ganti (turun 100–300 ml/1.500 km) | Volume dipstick turun drastis, kadang muncul asap tipis saat digeber RPM tinggi | Cek dipstick tiap `1.000 km`; ganti tiap `2.000–2.500 km` | Wajib pakai oli `10W-40 JASO MB` asli; jangan lewat kilometer | Ganti **sil klep** bila bocor atas; bila dinding silinder/ring aus, ganti 1 set **blok DiASil + ring piston** ori |
| **CVT (Gredek & Per CVT)** | Debu kampas ganda menumpuk; karet slider aus | Getar di kecepatan rendah & suara berdecit/klotok di pulley depan | Servis tiap `4.000 km` | Hindari gas sentak terus-menerus | Bersihkan CVT, ganti *slide piece*, roller, V-belt (`25.000 km`), & amplas/ganti kampas ganda |
| **Water Pump** | Seal *water pump* bocor | Oli mesin berwarna putih susu, coolant berkurang cepat | Kuras tiap `20.000–24.000 km` | Gunakan coolant murni sesuai spek | Ganti 1 set *seal mechanical* + *oil seal* + *flushing* oli mesin |

---

### 2.6 Yamaha Mio M3 125 Blue Core & Yamaha Fazzio Hybrid

#### Spesifikasi Teknis Asli
- **Rangka:** Underbone pipa baja · Suspensi Teleskopik + Unit Swing tunggal kiri · Rem Cakram depan & Tromol belakang
- **Basis Mesin:** `124,9 cc` (`52,4 × 57,9 mm`), 4-langkah, SOHC 2-katup, **pendingin udara paksa (kipas kanan)**, **DiASil Cylinder & Forged Piston**
  - **Mio M3:** Kompresi `9,5 : 1` · `7,0 kW / 8.000 rpm` · `9,6 Nm / 5.500 rpm` · *Smart Lock System*
  - **Fazzio Hybrid:** Kompresi tinggi **`11,0 : 1`** · `6,2 kW / 6.500 rpm` · `10,6 Nm / 4.500 rpm` + **Electric Power Assist Start (SMG)** 3 detik awal

#### Tabel Diagnosa Dokter Bedah — Mio M3 & Fazzio Hybrid

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CVT (Rumah Roller & Slider)** | *Slide piece* cepat aus & roller peyang | Bunyi *"tek-tek/klatak"* di bagian kiri saat langsam atau deselerasi | Servis tiap `4.000 km` | Ganti *slide piece* bersamaan dengan roller | Ganti 3 *slide piece* + 6 roller ori; bersihkan jalur variator dari debu kering |
| **Aki & Sistem Hybrid / SSS *(Fazzio)*** | Aki drop karena *Electric Power Assist* & *Stop & Start System* | Bantuan torsi hybrid tidak aktif, lampu Eco/SSS berkedip, susah starter | Cek tegangan tiap `4–6 bulan` | Gunakan BBM RON 92 untuk kompresi `11:1` (Fazzio); matikan SSS saat macet parah | Cas/ganti aki MF sehat, cek tegangan pengisian SMG/SGCU |
| **Throttle Body & Filter Udara** | TB kotor berkerak, filter basah tersumbat | Brebet di putaran awal, langsam naik-turun (*hunting*) | Bersihkan TB tiap `10.000 km`, ganti filter `12.000 km` | Jangan semprot angin kompresor ke filter tipe basah (*viscous*) | Bersihkan TB, ganti filter udara, reset ISC/ECU |
| **Komstir & Bearing Roda** | Komstir kendur / oblak | Stang goyang di kecepatan sedang, bunyi di jalan keriting | Cek tiap `10.000 km` | Jaga tekanan angin ban | Stel ulang / ganti 1 set komstir ori |

---

## Bagian 3 — Bedah Anatomi & Diagnosa: KATEGORI 2 — MOTOR MANUAL

---

### 3.1 Honda Supra X 125 FI *(Raja Bebek Pekerja Keras)*

#### Spesifikasi Teknis Asli
- **Rangka:** Underbone pipa baja · **Suspensi:** Teleskopik + Dual Shock belakang
- **Mesin:** `124,89 cc`, 1-silinder, SOHC 2-katup, pendingin udara alami, **PGM-FI**
- **Tenaga / Torsi:** `~10,1 PS / 8.000 rpm` · `9,3 Nm / 4.000 rpm`
- **Transmisi & Kopling:** **Semi-otomatis 4-percepatan rotari** (tanpa kopling tangan; kopling ganda sentrifugal + pelat)
- **Tangki:** `~5,6 L` (di bawah jok) · Penggerak akhir: Rantai & gir set (tertutup/semi)

#### Tabel Diagnosa Dokter Bedah — Honda Supra X 125 FI

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sil Oli Mesin (Persneling & Gir Depan)** | Karet sil getas termakan panas & usia | Rembesan/tetesan oli di kolong kiri dekat tuas gigi atau gir depan | Cek visual tiap ganti oli | Hindari telat ganti oli & cuci kotoran pasir di sekitar gir depan | Ganti sil persneling / sil gir depan / sil tutup klep pakai sparepart ori |
| **Rantai & Gir Set** | Rantai cepat kendur & berisik | Bunyi *"krek-krek"* saat jalan, tarikan menghentak (*jedug*) | Lumasi tiap `500 km`, stel tiap `2.000 km` | Pakai *chain lube* (bukan oli bekas kotor!) | Stel jarak main rantai `25–35 mm`; ganti 1 paket gir + rantai bila gigi mulai lancip |
| **Bodi Plastik (Cover)** | Getar & bunyi berderik di RPM tertentu | Suara *"brrr"* nyaring dari batok lampu atau sayap samping | Cek saat servis berkala | Jangan paksa tarik baut klip terlalu kencang saat bongkar | Ganti klip plastik patah, tambah selotip busa/karet peredam di sambungan bodi |
| **PGM-FI (Injektor & Busi)** | Brebet di putaran bawah | Motor tersendat saat baru buka gas di gigi 2/3 | Servis injeksi tiap `10.000 km` | Pakai BBM bersih min. RON 90 | Bersihkan TB, *injector cleaner*, ganti busi & filter udara |
| **Kampas Kopling Ganda** | Selip di tanjakan | RPM mesin naik tapi kecepatan tidak bertambah sebanding | Cek >`25.000 km` | Jangan sering injak tuas gigi terlalu lama sambil digas | Ganti kampas kopling basah + periksa lonceng kopling ganda |

---

### 3.2 Yamaha MX King 150 *(Super Underbone 150cc Kopling Manual)*

#### Spesifikasi Teknis Asli
- **Rangka:** Underbone sport · **Suspensi:** Teleskopik + Monoshock tengah belakang
- **Mesin:** `150 cc`, 1-silinder, SOHC **4-katup**, **liquid-cooled (radiator)**, DiASil Cylinder & Forged Piston, Fuel Injection
- **Tenaga / Torsi:** `15,3 PS (11,3 kW) / 8.500 rpm` · `13,8 Nm / 7.000 rpm`
- **Transmisi & Tangki:** **Manual 5-percepatan kopling basah multi-pelat** · Tangki `4,2 L`

#### Tabel Diagnosa Dokter Bedah — Yamaha MX King 150

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Rantai Keteng & Tensioner** | Tensioner lemah → suara **"nglotok"** | Suara gemericik/ketukan logam di area silinder saat langsam | Cek >`15.000 km` | Ganti oli rutin `10W-40` full synthetic | Ganti tensioner ori (atau manual disetel tepat) + rantai keteng bila melar |
| **Rantai Roda & Gir Set** | **"Boros rantai"** — cepat kendur/tidak rata karena torsi 150cc terbuka | Rantai kadang kencang-kadang kendur saat roda diputar (*stretched uneven*) | Bersihkan & lube tiap `500 km` | Hindari *launch* kasar/lepas kopling mendadak; jangan stel terlalu kencang | Ganti 1 paket gir set *heavy-duty* (rantai O-ring opsional agar lebih awet) |
| **Injeksi (TB & Karbon)** | Tersendat di gigi 1–2 saat merayap macet | Gas bawah nyendat-nyendat, *engine brake* kasar | Bersihkan TB tiap `8.000–10.000 km` | Gunakan busi iridium opsional & BBM RON 92 | Bersihkan TB, *carbon clean*, reset ECU & cek setelan *idle* |
| **Oli Mesin & Kopling** | Oli susut bila sering RPM tinggi; kopling cepat gosong bila salah setel | Indikator gigi terasa keras; perpindahan gigi kasar | Ganti oli tiap `2.000–2.500 km` | Jaga *free play* tuas kopling `10–15 mm` | Pakai oli JASO MA2 full synthetic; ganti kampas kopling bila sudah selip |

---

### 3.3 Honda CB150R StreetFire & Honda CBR150R *(Sport 150cc DOHC Truss Frame)*

#### Spesifikasi Teknis Asli
- **Rangka:** **Truss / Teralis (Diamond Steel)** — pipa baja segitiga terekspos (CB150R *naked* / CBR150R *fairing*)
- **Mesin:** `150 cc`, 1-silinder, **DOHC 4-katup**, pendingin cairan (radiator), PGM-FI, **6-percepatan** kopling basah multi-pelat *(generasi baru sudah Assist & Slipper Clutch)*
- **Suspensi:** Depan Teleskopik / USD (generasi terbaru), Belakang **Monoshock + Pro-Link**

#### Tabel Diagnosa Dokter Bedah — Honda CB150R & CBR150R

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Lifter Tensioner Keteng** | **PENYAKIT PALING IKONIK DOHC 150:** Bunyi **"klotok-klotok"** | Suara ketukan logam keras di kanan atas blok silinder, jelas saat mesin dingin/langsam | Cek tiap `10.000–15.000 km` | Rutin ganti oli `10W-30/10W-40 JASO MA2`; jangan telat! | Ganti *lifter tensioner* revisi terbaru ori (atau opsi aftermarket *heavy-duty*) + cek keausan rantai keteng |
| **Karet / Bearing Pro-Link** | Bushing & *needle bearing* sambungan Pro-Link oblak/karat | Bunyi *"tek/kriet"* di area kolong belakang saat melewati polisi tidur; buritan goyang | *Grease* ulang tiap `12.000 km` | Hindari tembak air *steam* bertekanan langsung ke engsel Pro-Link | Bongkar, bersihkan & beri *grease* tahan air; ganti 1 set *bushing* & *bearing* Pro-Link |
| **Komstir** | Berat sebelah, *"ngancing"* di tengah, atau oblak | Motor susah jaga garis lurus pelan; bunyi saat mengerem depan | Cek tiap `10.000 km` | Kurangi hantam lubang & jaga pelumasan | Stel ulang / ganti 1 set komstir ori (tipe *tapered roller* opsional untuk daya tahan lebih) |
| **Rumah Kopling & Kampas** | Dengung halus atau selip saat akselerasi kencang | Tenaga tertahan di RPM tinggi, tuas kopling keras | Cek tiap `20.000 km` | Jaga *free play* kabel kopling `10–20 mm` | Ganti kampas kopling + per; lumasi kabel kopling; cek karet rumah kopling |
| **Kipas Radiator & Kelistrikan** | Kipas radiator macet / korslet setelah terjang banjir | Suhu mesin naik drastis di macet, kipas tidak berputar | Cek sebelum musim hujan | Pasang *cover radiator* rapat; bersihkan lumpur kisi radiator | Cek sekring, *thermoswitch*, & motor kipas; ganti kipas bila terbakar |

---

### 3.4 Yamaha Vixion / Vixion R & Yamaha R15 VVA *(Sport Deltabox Legendaris)*

#### Spesifikasi Teknis Asli
- **Rangka:** **Deltabox (*Perimeter Frame*)** — balok kotak menyilang dari komstir ke *swingarm* untuk kestabilan tinggi
- **Mesin:**
  - **Vixion 150:** `150 cc` SOHC 4-klep, radiator, 5-percepatan
  - **Vixion R & R15 VVA:** `155 cc` SOHC 4-klep **VVA**, radiator, **6-percepatan + Assist & Slipper Clutch**
- **Suspensi:** Depan Teleskopik / USD (R15), Belakang **Monocross Swing Arm** · **Tangki:** `11 L`

#### Tabel Diagnosa Dokter Bedah — Vixion / Vixion R & R15 VVA

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Komstir** | **Penyakit "turunan" hampir semua generasi:** Oblak / longgar | Stang goyang / *"klotek"* saat rem depan ditarik atau jalan berlubang | Cek tiap `8.000–10.000 km` | Hindari menerjang lubang kencang | Ganti 1 set komstir ori atau model *bambu/tapered* yang lebih kuat menahan beban |
| **Water Pump** | Seal *water pump* jebol | Coolant turun terus, oli mesin berwarna cokelat/putih susu | Kuras tiap `20.000 km` | Selalu pakai coolant murni | Ganti 1 set *seal mechanical* + *oil seal* + *flushing* oli |
| **Monocross (Link & Shock Belakang)** | Berdecit atau bocor mati | Bunyi *"cit-cit"* saat duduk/berboncengan; pantulan buritan mengayun terus | *Grease* engsel tiap `12.000 km` | Bilas pasir & lumpur di area *arm* belakang | Lumasi/ganti bushing link monocross; ganti shock belakang bila sudah bocor oli |
| **Girboks & Kopling *(R15 / Vixion)*** | Oper gigi terasa keras / nyangkut | Susah masuk netral saat macet panas | Ganti oli tiap `2.000–2.500 km` | **Jangan telat oli** & gunakan oli JASO MA2 | Ganti oli sesuai spek + stel ulang *free play* kopling |

---

### 3.5 Suzuki Satria F150 FI *(Ayam Jago Overbore High-RPM)*

#### Spesifikasi Teknis Asli
- **Rangka:** Underbone Ayam Jago ramping & ringan · **Suspensi:** Teleskopik + Monoshock
- **Mesin:** `147,3 cc`, 1-silinder, **DOHC 4-katup**, **liquid-cooled (radiator)**, Fuel Injection
- **Bore × Stroke / Kompresi:** **`62,0 × 48,8 mm` *(overbore ekstrem!)*** · Kompresi tinggi **`11,5 : 1`**
- **Tenaga / Torsi:** **`13,6 kW (18,2 HP) / 10.000 rpm`** · `13,8 Nm / 8.500 rpm` · **6-percepatan**

#### Tabel Diagnosa Dokter Bedah — Suzuki Satria F150 FI

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Tensioner & Rantai Keteng** | Kerja berat di putaran tinggi (hingga >10.000 rpm) | Suara kasar/gemericik di kepala silinder DOHC | Cek tiap `12.000 km` | Pakai oli full synthetic & jaga BBM min. **RON 92/95** untuk kompresi `11,5:1` | Ganti tensioner & rantai keteng ori; cek celah *shim* klep sekaligus |
| **Radiator (Terekspos)** | Kisi-kisi penyok/bocor tertusuk kerikil dari ban depan | Rembesan coolant hijau di sirip depan, mesin cepat panas | Cek visual tiap minggu | **Wajib pasang *radiator guard* (jaring pelindung)** | Tambal las aluminium jika bocor kecil; ganti unit radiator jika rusak parah |
| **Komstir** | Cepat oblak akibat manuver lincah & bobot depan ringan | Stang terasa liar/oblak saat mengerem keras | Cek tiap `8.000–10.000 km` | Jaga tekanan ban & periksa kekencangan mur segitiga | Ganti 1 set komstir ori / *tapered* |
| **Rantai Roda** | Cepat melar jika sering tarik RPM atas | Bunyi cambukan rantai ke swingarm | Lube tiap `500 km` | Bersihkan rutin & pakai pelumas rantai | Ganti paket gir set + rantai *heavy-duty* |

---

### 3.6 Kawasaki KLX 150 *(Raja Dual-Purpose / Trabas)*

#### Spesifikasi Teknis Asli
- **Rangka:** **Semi-Double Cradle / Perimeter Steel** (tangguh di medan *off-road*)
- **Mesin:** `144 cc` (`58,0 × 54,4 mm`), 1-silinder, SOHC **2-katup**, **berpendingin udara alami *(TANPA radiator!)***, kompresi `9,5 : 1`
- **Bahan Bakar:** **Karburator Keihin NCV24 / CV24** *(perhatikan: masih karburator, bukan injeksi!)*
- **Tenaga / Torsi:** `~11,5–12 PS / 8.000 rpm` · `11,3–12 Nm / 6.500 rpm` · **5-percepatan**
- **Suspensi & Tangki:** Teleskopik `33 mm` / Upside Down `35 mm` (varian SE) + Monoshock **Uni-Trak** · Tangki `~6,9–7,0 L`

#### Tabel Diagnosa Dokter Bedah — Kawasaki KLX 150

| Komponen | Kerusakan Umum / Penyakit Khas | Ciri-Ciri & Gejala | Interval Perawatan | Pencegahan | Solusi Bengkel |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Komstir & Sil Shock Depan** | **Paling cepat kena akibat medan trabas/lumpur:** komstir oblak & sil fork jebol | Stang berat/bunyi parah; oli shock meleleh membasahi tabung bawah & rem | Cek tiap habis trabas / `5.000 km` | Bersihkan lumpur kering di as fork; pasang *boot/karet pelindung* | Ganti komstir set (*tapered*), ganti sil oli + sil debu fork & oli shock sesuai kekentalan |
| **Karburator Keihin NCV24** | Kotor lumpur/debu, jarum pelampung macet (**banjir bensin**) | Bensin menetes dari selang pembuangan bawah, mesin brebet/susah langsam | Bersihkan tiap `6.000–8.000 km` | Rutin bersihkan & oles ulang oli filter udara busa setelah main debu/lumpur | Bongkar & bersihkan spuyer/skep karburator, ganti jarum pelampung bila aus |
| **Suhu Mesin (Tanpa Radiator)** | *Overheat* saat macet panjang / trabasan tanjakan pelan | Mesin terasa sangat panas menyengat, tenaga drop, bau oli sangit | Ganti oli lebih cepat (`1.500–2.000 km` bila trabas) | Beri jeda istirahat saat tanjakan berat; bersihkan lumpur yang menempel di sirip blok | Pakai oli tahan panas (`10W-40/10W-50`), cuci bersih sirip pendingin silinder |
| **Tensioner & Rantai Keteng** | Tensioner lemah / kamprat melar | Bunyi kasar di area *head* silinder | Cek >`15.000 km` | Disiplin ganti oli mesin | Ganti tensioner + rantai keteng ori |
| **Rangka Bawah & Pelindung** | Cat lecet, karat, atau penyok akibat benturan batu | Bercak karat di kolong *cradle* bawah | Inspeksi tiap habis off-road | **Wajib pasang *skid plate / engine guard*** | Amplas & cat ulang anti-karat (*epoxy*) bagian terkelupas |

---

## Bagian 4 — Master Checklist Perawatan & Glosarium Diagnosa Bengkel

### 4.1 Jadwal Servis Berkala Universal (Perbandingan Matic vs Manual)

| Kilometer / Waktu | Motor Matic (Skutik) | Motor Manual (Bebek / Sport / Trail) |
| :--- | :--- | :--- |
| **Tiap 500 km** | Cek tekanan angin ban & level oli/coolant | **Bersihkan & lumasi rantai (*chain lube*)**, cek tekanan ban |
| **Tiap 2.000 – 2.500 km** | **Ganti oli mesin** (`0,65–0,8 L` SAE `10W-30/40 JASO MB`), cek rem | **Ganti oli mesin** (`JASO MA2`), cek ketegangan rantai |
| **Tiap 4.000 – 5.000 km** | **Servis & bersihkan CVT**, ganti **oli gardan** (tiap 2× oli mesin) | Cek kampas rem, busi, & *free play* tuas kopling |
| **Tiap 8.000 – 12.000 km** | **Bersihkan Throttle Body & injektor**, ganti filter udara & busi, cek aki | Bersihkan TB/karburator, ganti filter udara, cek bearing komstir |
| **Tiap 20.000 – 24.000 km** | Ganti **V-Belt & roller**, **kuras coolant radiator** (khusus liquid-cooled), ganti oli shock depan | **Kuras coolant radiator**, ganti oli shock depan, cek rantai keteng & kampas kopling, cek gir set |

### 4.2 Kamus Cepat Diagnosa Visual & Kode Error Dashboard

| Tanda / Kode | Arti Teknis | Tindakan Awal Mekanik |
| :--- | :--- | :--- |
| **Yamaha Kode 12** | Hilang sinyal sensor posisi kruk as (CKP/CPS) | **Cek soket 3-fase spul SMG dulu** (sering meleleh di NMAX/Aerox) sebelum mengganti sensor! |
| **Yamaha Kode 37** | ISC (*Idle Speed Control*) macet / langsam tinggi | Bersihkan jalur *bypass* & katup ISC di *throttle body* |
| **Yamaha Kode 42** | Sinyal sensor kecepatan roda (*speed sensor*) hilang | Cek kabel/sensor di area roda depan atau girboks |
| **Yamaha Kode 46** | Tegangan pengisian tidak normal | Cek kondisi aki, soket kiprok/SGCU, & jalur spul |
| **Honda Kedipan MIL** | *Malfunction Indicator Lamp* (contoh: 7=ECT/suhu, 8=TPS, 12=Injektor, 52=CKP) | Baca pola kedipan panjang (puluhan) & pendek (satuan) lalu reset ECM setelah perbaikan |
| **Oli Putih / Kopi Susu** | Cairan radiator (*coolant*) bercampur ke dalam oli mesin | **Segera matikan mesin!** Periksa & ganti 1 set *seal mechanical water pump* + *flushing* oli |
| **Asap Knalpot Putih Pekat** | Oli ikut terbakar di ruang bakar | Periksa sil klep, ring piston, dan baret dinding silinder |
| **Asap Knalpot Hitam Pekat** | Campuran bahan bakar terlalu kaya (*rich*) | Bersihkan filter udara (mampet), cek injektor bocor atau setelan karburator |
