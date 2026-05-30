# PRD — Landing Page Utama MORFOSIS

**Dokumen:** Product Requirements Document  
**Versi:** 1.2  
**Tanggal:** 30 Mei 2026  
**Status:** Ready for Development  
**Changelog v1.2:** Repositioning dari klaim produk live menjadi vision ecosystem, penambahan MorfoStocks, MorfoLearn, MorfoKos, MorfoCare, MorfoDes, dan MorfoClinic, CTA menggunakan form modal request software, statistik menjadi placeholder roadmap, tema final Sky & Cloud.

---

## 1. Overview

### 1.1 Deskripsi Produk

MORFOSIS adalah vision ecosystem SaaS Indonesia: rangkaian aplikasi yang sedang dibangun untuk membantu sekolah, keluarga, UMKM, desa, klinik, pembelajar, pemilik properti, dan investor/trader Indonesia bekerja lebih rapi, lebih cerdas, dan lebih percaya diri dengan bantuan AI Agent.

Nama MORFOSIS terinspirasi dari “metamorfosis”: transformasi bertahap menuju cara kerja yang lebih baik.

### 1.2 Tujuan Landing Page

Landing page v1 bertujuan untuk:

1. Memperkenalkan visi besar MORFOSIS sebagai ekosistem produk, bukan satu aplikasi tunggal.
2. Mengumpulkan minat awal melalui software request form.
3. Menguji ketertarikan pasar terhadap setiap vision project.
4. Menampilkan screenshot awal hanya untuk produk yang sudah memiliki eksplorasi visual: MorfoSchools, MorfoFlow, dan MorfoStocks.
5. Membangun persepsi brand yang profesional, jujur, modern, dan Indonesia-focused.

### 1.3 Prinsip Komunikasi

Karena produk masih dalam tahap vision / eksplorasi awal, landing page **tidak boleh** mengklaim:

- jumlah pengguna aktif palsu,
- rating palsu,
- produk sudah live jika belum,
- testimoni palsu,
- performa produk yang belum tervalidasi.

Gunakan bahasa seperti:

- “sedang dibangun”,
- “vision project”,
- “early access”,
- “roadmap”,
- “dirancang untuk”,
- “gabung waitlist”.

---

## 2. Desain & Visual

### 2.1 Vibe & Tone

- **Gaya:** Professional, trustworthy, modern — bukan startup playful, bukan corporate kaku.
- **Nuansa:** Airy, open, luas seperti langit siang — putih bersih bertemu biru cerah, terasa ringan dan penuh kemungkinan.
- **Tone copy:** Ambisius tapi jujur; visioner tapi tidak mengklaim berlebihan.
- **Inspirasi visual:** Langit biru cerah, gumpalan awan putih, horizon terbuka, kartu putih mengambang, dan gradient biru lembut.

### 2.2 Palet Warna — Sky & Cloud

```css
--primary: #2563EB;
--primary-dark: #1D4ED8;
--primary-light: #DBEAFE;
--primary-pale: #EFF6FF;
--sky-bright: #38BDF8;
--sky-mid: #0EA5E9;
--sky-deep: #0369A1;
--cloud-white: #F0F9FF;
--cloud-gray: #E0F2FE;
--neutral-dark: #0F172A;
--neutral-mid: #334155;
--neutral-soft: #64748B;
--neutral-light: #F8FAFC;
--white: #FFFFFF;
--border: #BAE6FD;
```

Tidak boleh ada warna teal lama `#0D9488`.

### 2.3 Tipografi

Gunakan system font stack agar cepat dan sesuai standar MORFOSIS UI:

```css
ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"
```

### 2.4 Gaya Komponen

- Card radius: `16px`–`24px`.
- Button radius: `999px` untuk landing CTA.
- Shadow bernuansa biru lembut.
- Ornamen awan berupa blob/SVG abstrak, bukan clipart.
- Animasi harus menghormati `prefers-reduced-motion`.
- Semua form field menggunakan label jelas; jangan mengandalkan placeholder sebagai label.

---

## 3. Struktur Halaman

1. Navbar
2. Hero
3. Featured Vision Projects
4. Ecosystem Map
5. About MORFOSIS
6. CTA Waitlist
7. Footer
8. Request Software Modal

---

## 4. Copy Utama

### 4.1 Hero

**Badge:**

```text
Vision Ecosystem SaaS untuk Indonesia
```

**H1:**

```text
Membangun Software Indonesia untuk Kehidupan Sehari-hari.
```

**Subheading:**

```text
MORFOSIS adalah ekosistem aplikasi yang sedang dibangun untuk membantu sekolah, keluarga, UMKM, desa, klinik, pembelajar, dan investor Indonesia bekerja lebih rapi, lebih cerdas, dan lebih percaya diri dengan bantuan AI Agent.
```

**CTA:**

- Primary: `Request Software`
- Secondary: `Lihat Vision Project`

**Proof placeholder:**

```text
Saat ini dalam tahap pengembangan awal — terbuka untuk calon pengguna, partner, dan early adopter.
```

---

## 5. Produk / Vision Projects

### 5.1 Featured Vision Projects

Produk featured adalah produk yang sudah memiliki screenshot / eksplorasi visual:

1. MorfoSchools
2. MorfoFlow
3. MorfoStocks

#### MorfoSchools

- **Tagline:** Sistem Operasional Sekolah yang Lebih Terhubung
- **Deskripsi:** MorfoSchools dirancang sebagai pusat operasional digital untuk sekolah Indonesia — membantu mengelola jadwal, absensi, pembelajaran, komunikasi, keuangan, hingga administrasi harian dalam satu sistem yang saling terhubung.
- **Fitur vision:** Jadwal pelajaran, absensi, LMS, komunikasi guru–orang tua, administrasi sekolah, AI insight sekolah.

#### MorfoFlow

- **Tagline:** Keuangan Pribadi dan Keluarga yang Lebih Tertata
- **Deskripsi:** MorfoFlow adalah aplikasi pencatat dan perencana keuangan untuk individu maupun keluarga. Dirancang untuk membantu pengguna memahami arus kas, mengatur anggaran, mencatat pengeluaran, dan membangun kebiasaan finansial yang lebih sehat.
- **Fitur vision:** Catatan pemasukan/pengeluaran, budget, wallet pribadi/keluarga, target tabungan, insight belanja, AI financial companion.

#### MorfoStocks

- **Tagline:** Indonesian Trades Assistant
- **Deskripsi:** MorfoStocks dirancang sebagai asisten trading dan investasi untuk pasar Indonesia dengan AI analysis, realtime market reading saat market open, whales tracker, strategy planner, watchlist cerdas, jurnal trading, dan risk reminder. Bukan untuk menggantikan keputusan investor, tetapi membantu pengguna mengambil keputusan lebih disiplin berbasis data.
- **Fitur vision:** Realtime market analysis, AI strategy planner, whales tracker, watchlist saham Indonesia, trading journal, rencana entry/exit, ringkasan market, alert harga, AI insight, risk reminder.
- **Disclaimer:** MorfoStocks bukan penasihat keuangan. Seluruh informasi hanya untuk edukasi dan alat bantu analisis. Keputusan investasi tetap menjadi tanggung jawab pengguna.

### 5.2 Ecosystem Map

Produk lain ditampilkan sebagai card kecil dengan badge `Vision Project`.

#### MorfoPOS

Kasir dan operasional UMKM yang membantu transaksi, stok, laporan penjualan, multi-outlet, dan AI Agent untuk membaca pola penjualan, stok lambat, serta peluang promo.

#### MorfoTeam

HR sederhana untuk tim kecil dan UMKM: data karyawan, absensi, shift, payroll, slip gaji, KPI, dan AI HR summary.

#### MorfoKos

Manajemen kos dan properti kecil: kamar, penghuni, tagihan, reminder pembayaran, status hunian, dan laporan pendapatan.

#### MorfoClinic

Operasional klinik dan praktik dokter: antrian, jadwal pasien, rekam medis, billing, obat, dan ringkasan administratif. Tidak menggantikan keputusan medis.

#### MorfoDes

Administrasi desa digital: data warga, layanan surat, arsip dokumen, aset desa, agenda, pengumuman, dan draft laporan berbantuan AI.

#### MorfoLearn

B2C LMS untuk skill masa depan: kursus on-demand, learning path, quiz, sertifikat, komunitas, progress tracker, dan AI tutor.

#### MorfoCare

Buku kesehatan keluarga digital: profil kesehatan, riwayat penyakit, vaksin, kontrol dokter, pengingat obat, tumbuh kembang anak. Bukan pengganti dokter.

#### MorfoLegal

Asisten dokumen legal untuk individu dan UMKM: template kontrak, surat perjanjian, arsip dokumen, checklist legal dasar, dan AI Agent untuk membantu memahami isi dokumen dengan bahasa sederhana. MorfoLegal bukan pengganti nasihat pengacara.

---

## 6. About MORFOSIS

**Heading:**

```text
Kami percaya software terbaik lahir dari masalah sehari-hari.
```

**Copy:**

```text
MORFOSIS lahir dari keyakinan bahwa teknologi modern tidak seharusnya hanya tersedia untuk perusahaan besar. Sekolah kecil, keluarga muda, pemilik warung, perangkat desa, klinik lokal, dan pembelajar mandiri juga berhak menggunakan tools yang rapi, cerdas, dan mudah dipahami.
```

```text
Kami sedang membangun ekosistem aplikasi yang menggabungkan desain yang bersih, workflow yang praktis, dan AI Agent yang membantu pekerjaan harian tanpa membuat pengguna merasa kewalahan.
```

**Stats placeholder:**

- `11` Produk dalam Roadmap
- `7` Sektor yang Disasar
- `AI` Agent di Setiap Produk
- `ID` Dirancang untuk Indonesia

---

## 7. CTA Waitlist

**Heading:**

```text
Ingin Ikut Membentuk MORFOSIS?
```

**Subtext:**

```text
Gabung waitlist dan bantu kami memahami produk mana yang paling kamu butuhkan. Masukan dari early adopter akan membantu menentukan prioritas pengembangan kami.
```

**Button:**

```text
Request Software
```

**Trust line:**

```text
Tidak ada spam. Hanya update penting seputar produk MORFOSIS.
```

---

## 8. Request Software Modal

Modal dibuka dari semua CTA utama.

### Field

1. Nama lengkap
2. Email aktif
3. Kamu tertarik sebagai apa?
   - Sekolah / yayasan
   - Orang tua / keluarga
   - Pemilik UMKM
   - Pemilik kos/properti
   - Perangkat desa
   - Klinik / tenaga kesehatan
   - Trader / investor
   - Pembelajar / instruktur
   - Partner / lainnya
4. Produk yang paling menarik
   - MorfoSchools
   - MorfoFlow
   - MorfoStocks
   - MorfoPOS
   - MorfoTeam
   - MorfoKos
   - MorfoCare
  - MorfoLegal
   - MorfoDes
   - MorfoClinic
   - MorfoLearn
5. Pesan opsional

### Behavior

- Validasi dilakukan dengan JavaScript custom, bukan native browser validation.
- Jangan gunakan atribut `required` atau `type="email"`.
- Submit v1 hanya menampilkan success state lokal.
- Success message:

```text
Terima kasih! Minat kamu sudah tercatat. Kami akan menghubungi kamu saat vision project terkait mulai dibuka untuk early access.
```

---

## 9. Responsivitas

- Mobile: satu kolom, navbar hamburger, card stack vertikal.
- Tablet: grid 2 kolom untuk produk.
- Desktop: hero 2 kolom, featured 3 kolom, ecosystem grid 3–4 kolom.
- Tidak boleh ada horizontal scroll.

---

## 10. SEO & Meta

```html
<title>MORFOSIS — Vision Ecosystem SaaS untuk Indonesia</title>
<meta name="description" content="MORFOSIS adalah ekosistem aplikasi yang sedang dibangun untuk sekolah, keluarga, UMKM, desa, klinik, pembelajar, dan investor Indonesia dengan bantuan AI Agent.">
<meta property="og:title" content="MORFOSIS — Membangun Software Indonesia untuk Kehidupan Sehari-hari">
<meta property="og:description" content="Vision ecosystem SaaS untuk kebutuhan nyata masyarakat Indonesia.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://morfosis.id">
<meta property="og:image" content="/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#2563EB">
<link rel="canonical" href="https://morfosis.id">
```

---

## 11. Acceptance Criteria

- [ ] Semua section utama ter-render di mobile, tablet, dan desktop.
- [ ] Navbar sticky, smooth scroll, dan mobile menu berfungsi.
- [ ] Semua CTA membuka request software modal.
- [ ] Form request software menerima input, melakukan validasi custom, dan menampilkan success state lokal.
- [ ] Tidak ada native validation popup (`required`, `type="email"`, `type="number"`).
- [ ] Semua produk vision tampil dengan copy final.
- [ ] Hero menampilkan 3 preview card: MorfoSchools, MorfoFlow, MorfoStocks.
- [ ] Statistik menggunakan placeholder roadmap, bukan klaim pengguna.
- [ ] Tema Sky & Cloud konsisten dan tidak ada teal lama `#0D9488`.
- [ ] Animasi menghormati `prefers-reduced-motion`.
- [ ] Modal bisa ditutup dengan tombol close dan Escape.
- [ ] Lighthouse target: Performance ≥ 90, Accessibility ≥ 90, SEO ≥ 95.
- [ ] Tidak ada horizontal scroll di mobile.

---

## 12. Out of Scope v1

- Backend/database waitlist.
- Halaman detail per produk.
- Login/dashboard.
- Blog.
- Dark mode.
- Payment.
- Klaim pengguna/testimoni/rating nyata.
