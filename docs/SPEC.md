# Blueprint Spesifikasi Website — Reda Printing (`docs/SPEC.md`)

> **Status Dokumen:** `ACC` (Fase 1 Terkunci — Lanjut Fase 2: `docs/DESIGN.md`)
> **Lingkup:** Website showcase / landing page percetakan offset **Reda Printing** (*"Melayani sepenuh hati"*)
> **Tujuan Utama:** Membangun kepercayaan visual yang nyata (anti-slop, berbasis kapabilitas mesin & hasil cetak fisik) dan mengarahkan calon klien B2B maupun UMKM untuk mengirim spesifikasi penawaran terstruktur langsung ke WhatsApp.

---

## 1. Status Informasi & Batas Fakta

Untuk menjaga akurasi, dokumen ini memisahkan keputusan yang sudah disepakati dari data operasional yang masih perlu dilengkapi sebelum go-live:

- **Keputusan Terkonfirmasi (Hasil Discovery):**
  - Lini mesin: offset **1 warna**, **2 warna**, dan **4 warna**.
  - Segmen audiens: seimbang antara **B2B korporat/instansi** dan **UMKM/brand lokal**.
  - Produk andalan:
    - **4 Warna:** brosur, katalog, dus kemasan, kalender, majalah.
    - **1–2 Warna:** nota/faktur NCR, kop surat, amplop, formulir, buku teks.
  - Finishing *in-house* terkonfirmasi: **pond/die-cut**, **lem panas**, **jahit kawat**, **nomorator/perforasi**. *(Finishing permukaan seperti laminasi/UV spot/foil tidak diklaim otomatis di copy utama kecuali dikonfirmasi tersedia sebelum build.)*
  - Kebijakan MOQ: menampilkan panduan **MOQ offset** (kisaran awal 500–1.000 pcs/lembar) untuk menyaring lead cetak satuan digital.
  - Aset visual: **identitas brand & logo resmi sudah final** (lihat Bagian 1.1), sedangkan **foto asli mesin & hasil cetak belum siap** (fase awal menggunakan *shot list* & placeholder teknis terukur).
  - Alur penawaran: **Guided WA Spec/Quote Builder** dengan kebijakan **100% custom quote via WhatsApp** (tanpa harga indikatif di web).
  - Target stack & deploy: **Next.js 16.2.6 (App Router + Static Rendering) + React 19 + Tailwind CSS v4 + TypeScript + shadcn/Base UI (`base-nova`) + Framer Motion** (mempertahankan scaffold workspace yang sudah ada), deploy ke **Vercel**.
- **Data Operasional `[TBD]` (Dipusatkan di `src/data/site-config.ts` Sebelum Go-Live):**
  - `[TBD-01]` Nomor WhatsApp resmi CS (`628xxxxxxxxxx`) & jam operasional respon.
  - `[TBD-02]` Alamat lengkap workshop, kota/area layanan utama, cakupan pengiriman, dan tautan Google Maps.
  - `[TBD-04]` Nama domain produksi (mis. `redaprinting.com` / `.co.id`).
  - `[TBD-05]` Bukti trust spesifik jika ingin ditampilkan (tahun berdiri, merek/tipe mesin offset, kapasitas produksi, atau daftar kategori klien yang diizinkan).
  - *(Semua item di atas akan dipusatkan dalam satu berkas konfigurasi `src/data/site-config.ts` agar mudah diperbarui tanpa menyentuh banyak komponen.)*

### 1.1 Identitas Brand, Logo, Palet Warna, & Tipografi (`[TBD-03]` — FINAL)

- **Tagline Resmi:** `"Melayani sepenuh hati"`
- **Logo Resmi:** Emblem lingkaran Reda Printing (cincin konsentris ungu tua & hitam, siluet kuda merah di tengah atas, tulisan sambung `"Reda Printing"` merah marun bergaris tepi emas, teks melengkung `"Melayani sepenuh hati"`).
  - **Aturan Wajib:** Tampilkan datar dan utuh di header/footer dengan ruang kosong (*clear space*) memadai; **dilarang** mengubah warna, memotong, atau memberi distorsi proporsi.
- **Palet Warna Resmi (Hex & OKLCH):**
  - **Primary Brand — Crimson Maroon:** `#8E1614` / `oklch(0.41 0.16 26)` → tombol CTA utama (termasuk WA Quote Builder), *active state*, penanda aksi utama.
  - **Secondary / Technical — Royal Indigo:** `#3D2885` / `oklch(0.37 0.16 278)` → badge spesifikasi mesin (1/2/4 warna), label kategori produk, highlight teknis.
  - **Highlight Accent — Amber Gold:** `#F2A900` / `oklch(0.77 0.16 79)` → garis pemisah tipis, penanda keunggulan/MOQ, micro-badge.
  - **Micro Accent — Signal Red:** `#D91E18` / `oklch(0.54 0.21 28)` → dipakai sangat hemat untuk hover state terang atau notifikasi penting.
  - **Ink / Text — Press Black:** `#141414` / `oklch(0.19 0.00 0)` → teks utama dan garis grid presisi.
  - **Canvas / Surface:** Paper White (`#FFFFFF` / `oklch(1.00 0.00 0)`) dan Warm Paper Surface (`#F8F7F4` / `oklch(0.975 0.005 85)`).
- **Aturan Proporsi Anti-Rame (70 / 20 / 10):**
  - **70%** Kanvas Kertas (Paper White / Warm Paper) & Tinta Hitam (Press Black).
  - **20%** Otoritas Brand (Crimson Maroon untuk CTA konversi, Royal Indigo untuk blok teknis & spesifikasi).
  - **10%** Aksen Mikro (Amber Gold & Signal Red hanya di detail kecil; **dilarang** menjadi background satu section penuh).
- **Tipografi (`@fontsource` / `next/font/google`):**
  - **Display & Headline:** `Space Grotesk` (Bold)
  - **Body & UI:** `Plus Jakarta Sans` (Regular, Medium, SemiBold)
  - **Technical & Specs:** `JetBrains Mono` (`tabular-nums`) khusus angka MOQ (`500–1.000 pcs`), lini mesin (`1 / 2 / 4 Warna`), ukuran kertas, dan kode finishing.

---

## 2. Positioning & Audiens

### 2.1 Positioning Statement
**Reda Printing** adalah mitra percetakan offset produksi nyata dengan lini mesin lengkap (**1 warna, 2 warna, dan 4 warna**) plus finishing potong & jilid langsung di workshop—memudahkan bisnis korporat maupun brand UMKM mendapatkan hasil cetak konsisten, presisi warna terjaga, dan efisiensi biaya pada cetak partai menengah hingga massal.

### 2.2 Profil Audiens & Kebutuhan Utama

| Segmen | Contoh Pengguna | Produk yang Dicari | Kekhawatiran Utama (Friction) | Cara Website Menjawabnya |
| :--- | :--- | :--- | :--- | :--- |
| **B2B Korporat / Instansi / Sekolah** | Purchasing, GA, admin kantor, penerbit | Nota/faktur NCR, kop surat, amplop, formulir, buku teks, katalog, kalender | Warna logo meleset, kertas tidak sesuai gramasi, nomorator/perforasi acak, deadline molor | Tampilkan spesifikasi lini 1–4 warna, finishing nomorator/jilid, alur proof sebelum naik cetak, dan spec builder rapi untuk arsip pengadaan |
| **UMKM & Brand Lokal** | Owner F&B, skincare, fashion, retail | Dus kemasan, brosur promo, katalog produk, kalender | Bingung spesifikasi cetak offset (jenis kertas, ukuran, pond/die-cut), takut salah pilih cetak digital vs offset | Panduan MOQ jelas sejak awal, pilihan terpandu di WA Spec Builder (termasuk opsi "belum punya file / butuh dibantu cek file") |

### 2.3 Prinsip Anti-Slop & Trust Visual
- **Bukan template SaaS generik:** Hindari ilustrasi vektor 3D mengambang, kartu fitur penuh ikon seragam tanpa substansi, atau klaim bombastis ("Solusi Cetak #1 Terbaik di Dunia").
- **Tunjukkan realitas produksi:** Tonjolkan detail teknis yang hanya dimiliki percetakan offset sungguhan (registrasi warna CMYK/1–2 warna, jenis kertas & gramasi, alur plat → cetak → pond/jilid → kirim).
- **Filter lead sejak di halaman:** Jelaskan dengan ramah dan tegas bahwa Reda Printing fokus pada **cetak offset partai menengah–massal** (panduan MOQ mulai 500–1.000 pcs/lembar) agar waktu CS tidak habis melayani permintaan cetak satuan.

---

## 3. Sitemap & Arsitektur Section

Website dirancang sebagai **Single-Page Showcase yang fokus pada konversi WhatsApp** (1 halaman utama `/`) agar cepat diakses dari mobile maupun desktop tanpa klik berputar-putar.

### 3.1 Struktur Navigasi (Sticky Header)
- **Kiri:** Logo resmi Reda Printing (`[TBD-03]`).
- **Tengah (Desktop):** 4 tautan jangkar bersih: `Kapabilitas` · `Produk` · `Alur Cetak` · `FAQ`.
- **Kanan:** 1 CTA utama: **`Minta Hitungan WA`** (scroll halus ke `#quote-builder`).

### 3.2 Urutan & Spesifikasi Section Halaman Utama (`/`)

| # | ID Section | Nama Section | Tujuan Strategis | Komponen Kunci |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `#hero` | **Hero & Kapabilitas Inti** | Langsung memberi tahu *apa* yang dicetak Reda Printing, *untuk siapa*, dan *bagaimana cara order* dalam 5 detik pertama | Eyebrow monospace, headline tanpa em-dash, subheadline lini 1/2/4 warna + finishing in-house, CTA primer (`Susun Spek & Hitung via WA`), CTA sekunder (`Lihat Lini Mesin 1-4 Warna`), microcopy MOQ & konsultasi, serta visual utama workshop/mesin offset |
| **2** | `#kapabilitas` | **Lini Mesin Offset (1, 2, & 4 Warna)** | Membedakan Reda Printing dari digital printing biasa; membantu klien memilih lini yang tepat secara ekonomis | 3 blok/tab perbandingan terstruktur: **Mesin 1 Warna** (efisien untuk teks/NCR/buku), **Mesin 2 Warna** (identitas kantor/formulir 2 warna spot), **Mesin 4 Warna (CMYK)** (brosur, katalog, dus kemasan, kalender, majalah) lengkap dengan contoh produk & CTA per lini yang auto-select lini warna di `#quote-builder` |
| **3** | `#produk` | **Katalog Produk & Finishing In-House** | Mempermudah B2B & UMKM memverifikasi apakah barang yang mereka cari bisa dikerjakan sampai tuntas | Filter kategori (`Semua`, `4 Warna / Promosi & Kemasan`, `1–2 Warna / Administrasi & Buku`), kartu produk dengan info singkat (lini warna + panduan MOQ + tombol `Masukkan ke Form Penawaran`), diikuti blok khusus **Finishing Potong & Jilid** (`Pond / Die-Cut`, `Lem Panas`, `Jahit Kawat`, `Nomorator & Perforasi`) |
| **4** | `#galeri` | **Showcase Hasil Cetak & Workshop** | Membangun *visual trust* nyata lewat foto fisik hasil cetak & proses kerja | Grid foto asimetris terkurasi (mesin berjalan, detail potongan pond, tumpukan buku jilid lem panas, nota NCR bernomorator). Pada fase pra-pemotretan menggunakan *wireframe/placeholder terukur* bertanda rasio aspek (tidak memakai foto stok palsu yang menyesatkan) |
| **5** | `#alur-cetak` | **Alur Pemesanan & Panduan MOQ** | Mengurangi keraguan klien baru (khususnya UMKM) & menyaring order satuan | 4 langkah linear: `1. Kirim Spesifikasi via WA` → `2. Cek File & Penawaran Harga` → `3. Acc Proof & Naik Cetak` → `4. Finishing & Pengiriman`. Disertai kotak **Panduan MOQ Offset** yang jujur dan mudah dipahami |
| **6** | `#quote-builder` | **WA Spec / Quote Builder (Fitur Inti)** | Mengubah pengunjung menjadi *qualified lead* dengan data spesifikasi cetak yang lengkap & siap dihitung CS | Formulir interaktif terpandu (React Island) + *live preview* ringkasan pesan WhatsApp + tombol `Kirim Spesifikasi ke WhatsApp` |
| **7** | `#faq` | **FAQ Teknis Cetak Offset** | Menjawab pertanyaan berulang sebelum masuk chat CS | Accordion 6–7 pertanyaan praktis (MOQ, perbedaan 1/2/4 warna, format file siap cetak PDF/CDR/AI + bleed, lama pengerjaan, bukti warna/proof, pengiriman) |
| **8** | `#footer` | **Footer & Kontak Workshop** | Memberi sinyal bisnis fisik yang jelas & dapat dihubungi | Logo, ringkasan singkat Reda Printing, alamat workshop (`[TBD-02]`), tautan Google Maps, jam operasional (`[TBD-01]`), nomor WA, dan navigasi cepat |

### 3.3 Acceptance Criteria Per Section (`WHEN / THEN`)
- **WHEN** pengunjung membuka halaman utama di mobile (360px/375px) atau desktop (1440px), **THEN** headline, informasi lini 1/2/4 warna, panduan MOQ, dan tombol CTA `Susun Spek & Hitung via WA` terbaca jelas tanpa horizontal scroll atau teks terpotong.
- **WHEN** pengunjung mengklik tombol `Hitung Order Lini 1 Warna` / `2 Warna` / `4 Warna` di `#kapabilitas`, **THEN** halaman bergulir halus ke `#quote-builder` dan opsi **Lini Warna Cetak** otomatis terpilih sesuai lini yang diklik.
- **WHEN** pengunjung mengklik tombol `Masukkan ke Form Penawaran` pada salah satu kartu produk di `#produk`, **THEN** halaman bergulir halus ke `#quote-builder` dan **Kategori / Jenis Produk** serta rekomendasi **Lini Warna Cetak** (1/2/4 warna) otomatis terisi sesuai produk yang diklik.
- **WHEN** pengunjung memfilter kategori di `#produk`, **THEN** daftar produk terfilter secara instan tanpa reload halaman.
- **WHEN** pengunjung membuka halaman di perangkat seluler dan melewati `#hero`, **THEN** Sticky Mobile Conversion Bar (`MOQ 500+ pcs` + `Isi Spesifikasi WA`) tampil tanpa menutupi konten penting dan otomatis tersembunyi saat `#quote-builder` masuk viewport.

---

## 4. Spesifikasi Fitur Interaktif

### 4.1 WA Spec / Quote Builder (`#quote-builder`)

Fitur interaktif utama yang dirender sebagai **Client Component** (`"use client"`) terisolasi di Next.js App Router, sementara section informasi lain tetap dirender secara statis di Server Component.

#### A. Daftar Input & Aturan Validasi

| Field | Tipe Input | Wajib | Pilihan / Aturan |
| :--- | :--- | :---: | :--- |
| **Kategori / Jenis Produk** | Select / Chip | Ya | `Brosur / Flyer`, `Katalog / Majalah`, `Dus Kemasan`, `Kalender`, `Nota / Faktur NCR`, `Kop Surat / Amplop`, `Formulir`, `Buku Teks / Modul`, `Lainnya (Custom)` |
| **Lini Warna Cetak** | Radio Card | Ya | `1 Warna` · `2 Warna` · `4 Warna (Full Color CMYK)` · `Belum Yakin (Minta Rekomendasi)` *(auto-suggest saat produk dipilih, tetap bisa diubah)* |
| **Ukuran & Bahan Kertas** | Text / Preset + Custom | Ya | Preset kontekstual sesuai produk (mis. A4/A5/F4, Art Paper 120–150gsm, Art Carton 260–310gsm, Ivory, Duplex, HVS 70–100gsm, NCR 2–4 ply) + input teks bebas bila ukuran custom |
| **Finishing Tambahan** | Multi-select Checkbox | Tidak | `Pond / Die-Cut`, `Jilid Lem Panas`, `Jilid Jahit Kawat`, `Nomorator`, `Perforasi`, `Potong Sisir / Rapi Saja` |
| **Perkiraan Oplah (Qty)** | Preset Chip + Angka | Ya | Preset: `500`, `1.000`, `2.500`, `5.000`, `10.000+` atau input angka bebas (`min: 1`, integer). Jika `< 500`, muncul catatan halus (non-blocking) bahwa cetak offset umumnya paling ekonomis mulai 500–1.000 pcs |
| **Status File Desain** | Radio | Ya | `Sudah ada file siap cetak (PDF/AI/CDR)` · `Ada desain, perlu dicek dulu` · `Belum ada desain` |
| **Nama / Nama Usaha** | Text | Ya | Minimal 2 karakter |
| **Catatan Tambahan / Target Deadline** | Textarea | Tidak | Opsional (mis. "Butuh dikirim ke Bandung minggu depan", maks 300 karakter) |

#### B. Output & Perilaku Pengiriman
- **Live Message Preview:** Di sisi kanan (desktop) atau bawah (mobile), pengguna melihat ringkasan teks pesan yang akan terkirim ke WhatsApp secara *real-time*.
- **Target URL:** `https://wa.me/<WA_NUMBER>?text=<encodeURIComponent(message)>` dibuka di tab baru (`target="_blank" rel="noopener noreferrer"`).
- **Fallback Salin Pesan:** Tersedia tombol sekunder **`Salin Teks Spesifikasi`** (copy to clipboard) jika pengguna mengakses dari komputer kantor yang tidak terpasang WhatsApp Desktop.
- **Tanpa Harga Indikatif:** Di bawah tombol kirim, tercantum teks jelas: *"100% custom quote sesuai spesifikasi kertas, plat, & oplah terbaru. Tidak ada biaya konsultasi."*

#### C. Contract by Example (Happy Path & Edge Case)

- **Contoh 1 — Happy Path (B2B / UMKM Lengkap):**
  - **Input:** Produk = `Dus Kemasan`, Warna = `4 Warna (Full Color CMYK)`, Ukuran/Bahan = `18 x 12 x 6 cm, Ivory 300gsm`, Finishing = `Pond / Die-Cut`, Oplah = `2.000`, Status File = `Sudah ada file siap cetak`, Nama = `Budi — Kopi Nusantara`, Catatan = `Target kirim 10 hari kerja`.
  - **Output (`text` ter-encode ke `wa.me`):**
    ```text
    Halo Reda Printing, saya ingin minta penawaran cetak offset dengan spesifikasi berikut:

    - Nama / Usaha: Budi — Kopi Nusantara
    - Produk: Dus Kemasan
    - Lini Warna: 4 Warna (Full Color CMYK)
    - Ukuran & Bahan: 18 x 12 x 6 cm, Ivory 300gsm
    - Finishing: Pond / Die-Cut
    - Oplah (Qty): 2.000 pcs
    - Status File: Sudah ada file siap cetak (PDF/AI/CDR)
    - Catatan: Target kirim 10 hari kerja

    Mohon info estimasi harga dan lama pengerjaannya. Terima kasih.
    ```
  - **Aksi:** Tombol aktif, membuka tab WA baru dengan pesan terisi penuh, dan menampilkan konfirmasi kecil bahwa ringkasan siap dikirim.

- **Contoh 2 — Edge / Error Case (Input Tidak Lengkap & Oplah Di Bawah MOQ):**
  - **Input:** Pengguna klik `Kirim Spesifikasi ke WhatsApp` saat field wajib (`Nama / Nama Usaha` atau `Ukuran & Bahan`) kosong, atau mengisi Oplah = `50`.
  - **Perilaku Sistem:**
    1. Jika ada field wajib yang kosong → pengiriman diblokir, fokus berpindah ke field pertama yang belum valid, dan pesan error spesifik dalam bahasa Indonesia tampil tepat di bawah field tersebut.
    2. Jika Oplah `< 500` (mis. `50`) tetapi semua field wajib valid → tampilkan banner peringatan informatif (bukan hard-block yang memutus percakapan): *"Info MOQ: Cetak offset umumnya mulai hemat di 500–1.000 pcs karena biaya plat awal. Jika kebutuhan Anda khusus (mis. buku tebal/kalender), silakan tetap lanjut kirim ke WA untuk kami cek."* — pengguna tetap bisa lanjut kirim jika memang kasus khusus.

### 4.2 Interaksi Sekunder Lainnya
- **Filter Produk & Pre-fill Quote Builder** (`#produk`): Client Component ringan untuk memfilter kartu produk dan meneruskan data produk ke `#quote-builder` via state/custom event atau URL hash/query parameter.
- **Accordion FAQ** (`#faq`): Komponen aksesibel berbasis **Base UI Accordion** (`@base-ui/react`) atau native `<details>/<summary>` yang ringan dan ramah keyboard.

---

## 5. Struktur Copywriting Bahasa Indonesia (Natural & Anti-Cliché)

### 5.1 Tone of Voice
- **Lugas, teknis secukupnya, dan membumi:** Bicara seperti kepala produksi atau konsultan cetak berpengalaman—bukan copywriter iklan SaaS.
- **Hindari frasa klise AI/korporat:** Jangan pakai *"Transformasikan bisnis Anda"*, *"Solusi cetak revolusioner"*, *"Kualitas premium tanpa kompromi"*.
- **Gunakan istilah cetak yang tepat & akrab:** oplah, gramasi, NCR, plat, registrasi warna, pond/die-cut, lem panas, jahit kawat, nomorator, perforasi, proof cetak.

### 5.2 Copywriting Resmi Per Section (Final — Opsi A Terkunci)

- **Hero (`#hero`):**
  - *Eyebrow (`JetBrains Mono`):* `OFFSET 1 · 2 · 4 WARNA | FINISHING IN-HOUSE`
  - *Headline (`H1`):* **Cetak Offset 1, 2, hingga 4 Warna. Presisi dari Lembar Pertama sampai Ribuan.**
  - *Subheadline:* Dari nota NCR, formulir, dan buku teks hingga dus kemasan, katalog, dan brosur full color. Seluruh proses cetak sampai pond, jilid lem panas, jahit kawat, dan nomorator kami kerjakan langsung di workshop.
  - *Primary CTA (`#quote-builder`):* `Susun Spek & Hitung via WA`
  - *Secondary CTA (`#kapabilitas`):* `Lihat Lini Mesin 1-4 Warna`
  - *Click-trigger / Microcopy:* `Panduan MOQ offset mulai 500–1.000 pcs · Gratis konsultasi kertas, plat warna, & cek kesiapan file.`
- **Section Lini Mesin (`#kapabilitas`):**
  - *Judul (`H2`):* **Bayar Sesuai Jumlah Warna, Bukan Dipaksa Cetak 4 Warna untuk Semua.**
  - *1 Warna:* Efisien untuk cetak teks dan dokumen administrasi bervolume tinggi (nota/faktur NCR, formulir, buku teks/modul).
  - *2 Warna:* Tepat untuk kebutuhan identitas kantor yang butuh 2 warna konsisten tanpa biaya plat 4 warna (kop surat, amplop, formulir berlogo).
  - *4 Warna (CMYK):* Untuk materi promosi dan kemasan penuh warna dengan ketajaman gradasi yang stabil dari lembar pertama sampai ribuan lembar (brosur, katalog, dus kemasan, kalender, majalah).
- **Section Panduan MOQ (`#alur-cetak`):**
  - *Judul kotak:* **Kenapa Cetak Offset Ada Minimum Order?**
  - *Isi singkat:* Di cetak offset, ada proses pembuatan plat dan penyetelan warna mesin di awal. Karena itu, biaya per lembar baru terasa jauh lebih hemat mulai kisaran **500–1.000 pcs/lembar** (tergantung jenis produk). Semakin besar oplah, biaya per unit semakin turun.
- **Section Quote Builder (`#quote-builder`):**
  - *Judul (`H2`):* **Kirim Spesifikasi Cetak, Terima Estimasi Tanpa Bolak-Balik Chat.**
  - *Subjudul:* Isi spesifikasi singkat di bawah ini. Sistem akan merapikan format pesan agar tim kami bisa langsung menghitung kebutuhan kertas, plat warna, dan jadwal produksi Anda.

### 5.3 Peta CTA Autentik Lintas Section (Final)

| Lokasi Section | Label Tombol / Elemen CTA | Microcopy / Pendamping | Kontrak Interaksi Setelah Klik |
| :--- | :--- | :--- | :--- |
| **Navbar (Sticky)** | `Minta Hitungan WA` | — | Scroll halus ke `#quote-builder` |
| **`#hero`** | Primer: `Susun Spek & Hitung via WA`<br>Sekunder: `Lihat Lini Mesin 1-4 Warna` | `Panduan MOQ offset mulai 500–1.000 pcs · Gratis konsultasi kertas, plat warna, & cek kesiapan file.` | Primer scroll ke `#quote-builder`; sekunder scroll ke `#kapabilitas` |
| **`#kapabilitas` (per lini 1W/2W/4W)** | `Hitung Order Lini 1 Warna` / `2 Warna` / `4 Warna` | `Cocok untuk [contoh produk lini terkait]` | Scroll halus ke `#quote-builder` + **auto-select lini warna** sesuai blok yang diklik |
| **`#produk` (per kartu produk)** | `Masukkan ke Form Penawaran` | Tag monospace: `MOQ ±500–1.000 pcs · [Lini Warna]` | Scroll halus ke `#quote-builder` + **auto-fill jenis produk & rekomendasi lini warna** |
| **`#quote-builder` — Tombol Utama** | `Kirim Spesifikasi ke WhatsApp` | `100% custom quote sesuai spesifikasi kertas, plat, & oplah terbaru. Tidak ada biaya konsultasi.` | Membuka tab `wa.me` dengan ringkasan spesifikasi terformat rapi |
| **`#quote-builder` — Tombol Fallback** | `Salin Teks Spesifikasi` | Feedback toast: `Spesifikasi disalin. Tinggal tempel ke WhatsApp Anda.` | Menyalin ringkasan pesan ke clipboard (fallback PC kantor) |
| **`#quote-builder` — Peringatan `< 500 pcs`** | *(Banner non-blocking di atas tombol)* | `Info MOQ: Cetak offset umumnya mulai hemat di 500–1.000 pcs karena biaya plat awal. Jika kebutuhan Anda khusus (mis. buku tebal/kalender), silakan tetap lanjut kirim ke WA untuk kami cek.` | Mengedukasi tanpa memblokir pengiriman |
| **Sticky Mobile Conversion Bar** | `Isi Spesifikasi WA` | Label kiri (`JetBrains Mono`): `MOQ 500+ pcs` | Muncul setelah `#hero` lewat, hilang saat `#quote-builder` terlihat; scroll langsung ke `#quote-builder` |
| **`#footer` (Closing CTA)** | `Diskusikan Spesifikasi Cetak Anda` | `Siap kirim spesifikasi dari sekarang atau tanya dulu soal bahan & oplah—kami melayani sepenuh hati.` | Scroll halus ke `#quote-builder` (disertai tautan langsung WA & Google Maps dari `src/data/site-config.ts`) |

---

## 6. Daftar Aset Visual & Shot List Pemotretan

Karena **logo sudah ada** namun **foto asli mesin dan hasil cetak belum tersedia**, berikut daftar aset yang dibutuhkan sebelum rilis produksi. Selama foto asli belum masuk, desain akan menggunakan **placeholder teknis terukur** (menampilkan rasio & label objek foto, bukan foto stok palsu).

### 6.1 Aset Identitas Brand (Sudah Tersedia — Perlu Diserahkan)
| ID | Aset | Format Target | Catatan |
| :---: | :--- | :--- | :--- |
| `BRAND-01` | Logo utama Reda Printing | `.svg` (utamakan) atau `.png` transparan ≥ 800px | Versi latar terang & (jika ada) latar gelap |
| `BRAND-02` | Favicon / logomark | `.svg` + `32×32` / `512×512` `.png` | Untuk tab browser & ikon share |

### 6.2 Shot List Foto Asli (Untuk Dijadwalkan Pemotretan di Workshop)

| ID | Penempatan Section | Objek Foto yang Dibutuhkan | Rasio Aspek | Orientasi | Resolusi Min. (px) | Arahan Pengambilan Gambar |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| `IMG-01` | `#hero` (Visual Utama) | Mesin offset 4 warna sedang beroperasi / operator memeriksa lembar hasil cetak | `16:10` (desktop) / `4:3` (mobile crop) | Landscape | `1920 × 1200` | Pencahayaan workshop natural/terang, fokus tajam pada rol/tumpukan kertas cetak, tidak terlalu gelap |
| `IMG-02` | `#kapabilitas` (1 Warna) | Mesin offset 1 warna atau close-up hasil cetak nota NCR / halaman buku teks | `4:3` | Landscape | `1200 × 900` | Tampak bersih, rapi, perlihatkan konsistensi tinta hitam/satu warna |
| `IMG-03` | `#kapabilitas` (2 Warna) | Mesin offset 2 warna atau sampel kop surat / amplop / formulir 2 warna | `4:3` | Landscape | `1200 × 900` | Sudut sedikit menyerong agar detail 2 warna logo/teks terbaca jelas |
| `IMG-04` | `#kapabilitas` (4 Warna) | Mesin offset 4 warna (CMYK) atau lembar cetak katalog/brosur saat QC warna | `4:3` | Landscape | `1200 × 900` | Tunjukkan kekayaan warna cetak penuh |
| `IMG-05` | `#produk` / `#galeri` | Sampel dus kemasan hasil cetak 4 warna + potongan pond/die-cut (terbuka & terlipat) | `4:3` atau `1:1` | Landscape / Square | `1200 × 900` | Latar meja polos/kayu/abu netral, sorot presisi lipatan & potongan pond |
| `IMG-06` | `#produk` / `#galeri` | Tumpukan brosur, katalog, majalah, atau kalender (perlihatkan jilid lem panas / jahit kawat) | `4:3` | Landscape | `1200 × 900` | Ambil detail punggung buku (lem panas) atau lipatan tengah (jahit kawat) |
| `IMG-07` | `#produk` / `#galeri` | Buku nota/faktur NCR lengkap dengan detail nomorator & garis perforasi | `4:3` | Landscape | `1200 × 900` | Close-up pada angka nomorator dan sobekan perforasi agar terlihat rapi |
| `IMG-08` | `#galeri` (Finishing) | Proses mesin potong / mesin pond / jilid di workshop | `3:4` atau `4:3` | Portrait / Landscape | `1200 × 900` | Memperkuat bukti bahwa finishing dilakukan *in-house* |

*Format delivery web:* Semua foto final akan dikonversi/dioptimalkan ke **WebP / AVIF** lewat `next/image` (Next.js Image Optimization) dengan target ukuran file `< 200 KB` per gambar hero dan `< 120 KB` per gambar kartu.

---

## 7. Keputusan Arsitektur, Stack, & Ruang Lingkup (`Out of Scope`)

### 7.1 Tech Stack & Deploy
- **Framework:** **Next.js 16.2.6** (App Router + Static Rendering, memanfaatkan scaffold yang sudah ada di workspace tanpa bongkar struktur repo).
- **UI & Interaktivitas:** **React 19.2.4**, **TypeScript 5**, **Tailwind CSS v4**, **shadcn/ui (`base-nova` / `@base-ui/react`)**, dan **Framer Motion (`framer-motion`)**.
- **Boundary Server vs Client Component:** Section statis (`Hero` copy, `Lini Mesin`, `Galeri`, `Alur Cetak`, `Footer`) dirender sebagai Server Component; directive `"use client"` dibatasi pada komponen interaktif (`QuoteBuilder`, `ProductCatalog` filter, `Navbar` mobile drawer, dan showpiece/micro-interaction).
- **Konfigurasi Terpusat:** Seluruh data operasional `[TBD-01]`, `[TBD-02]`, `[TBD-04]`, dan `[TBD-05]` dipusatkan di `src/data/site-config.ts`.
- **Deploy Target:** **Vercel** (static rendering optimal tanpa kebutuhan database/server backend).

### 7.2 Batas Ruang Lingkup (`Out of Scope` — Fase 1 / v1)
Fitur berikut **secara eksplisit tidak masuk** dalam rilis v1 ini agar proyek tetap fokus dan tidak melebar:
- ❌ Sistem login klien, keranjang belanja, atau checkout/pembayaran online.
- ❌ Kalkulator harga otomatis berbasis rumus dinamis / database harga kertas real-time.
- ❌ Upload file desain besar (PDF/AI/CDR) langsung ke server web *(pengiriman file dilakukan setelah kontak awal via WA / Google Drive link)*.
- ❌ CMS / dashboard admin untuk manajemen blog atau order tracking.
- ❌ Multi-bahasa (v1 khusus Bahasa Indonesia).

---

## 8. Kriteria Selesai (Definition of Done — DoD)

Website Reda Printing v1 dinyatakan **SELESAI** apabila seluruh syarat berikut terpenuhi dan terverifikasi secara nyata:

1. **Kelengkapan Konten & Fungsionalitas:**
   - Seluruh 8 section (`#hero` s.d. `#footer`) terpasang lengkap dengan copy Bahasa Indonesia yang natural dan bebas teks lorem ipsum.
   - Tidak ada klaim layanan yang bertentangan dengan fakta discovery (lini 1/2/4 warna, finishing potong & jilid, panduan MOQ, 100% custom quote).
   - **WA Spec/Quote Builder** lulus pengujian *happy path* (format pesan WA ter-encode sempurna + tombol salin bekerja) dan *edge case* (validasi field wajib + info non-blocking bila qty `< 500`).
   - Klik CTA `Hitung Order Lini 1/2/4 Warna` di `#kapabilitas` mengisi otomatis lini warna di `#quote-builder`, dan klik `Masukkan ke Form Penawaran` di `#produk` mengisi otomatis jenis produk & rekomendasi lini warna di `#quote-builder`.
2. **Kualitas Visual & Responsivitas:**
   - Tampil rapi dan konsisten di breakpoint mobile (`375px`), tablet (`768px`), dan desktop (`1440px`) tanpa *horizontal overflow* atau elemen terpotong.
   - Placeholder foto (bila foto asli belum masuk saat build awal) terukur rapi sesuai rasio aspek pada Bagian 6 dan siap ditukar tanpa merusak layout.
3. **Performa, SEO Dasar, & Aksesibilitas:**
   - Build produksi Next.js (`npm run build`) dan lint (`npm run lint`) selesai dengan exit code `0` tanpa error TypeScript/lint.
   - Metadata SEO lengkap (`title`, `description`, Open Graph, canonical, `robots.txt`, `sitemap.xml`, favicon, dan struktur heading `H1`–`H3` yang benar).
   - Aksesibilitas dasar terjaga: kontras teks memenuhi WCAG AA, semua input form memiliki `<label>` yang terhubung, navigasi keyboard berfungsi, dan semua gambar memiliki atribut `alt` deskriptif.
4. **Kesiapan Go-Live:**
   - Semua item `[TBD-01]`, `[TBD-02]`, `[TBD-04]`, dan `[TBD-05]` telah terpusat di `src/data/site-config.ts` dan siap diisi/sudah terisi data asli Reda Printing sebelum go-live.

---

## 9. Status Gerbang Persetujuan (`ACC` Gate — Fase 1)

- **Status:** `ACC` oleh pengguna pada Fase 1 (dengan pembaruan stack Next.js 16.2.6, sentralisasi `src/data/site-config.ts`, dan finalisasi identitas brand/warna/tipografi).
- **Tahap Berikutnya:** Fase 2 — `docs/DESIGN.md`.
