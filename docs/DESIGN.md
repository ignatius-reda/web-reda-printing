# Blueprint Desain & Sistem Visual — Reda Printing (`docs/DESIGN.md`)

> **Status Dokumen:** Draft Fase 2 — Menunggu `ACC` sebelum diserahkan ke tahap build
> **Referensi Kontrak:** [docs/SPEC.md](./SPEC.md) (`ACC` Fase 1)
> **Stack Terkunci:** Next.js 16.2.6 (App Router + Static Rendering) · React 19 · TypeScript 5 · Tailwind CSS v4 · Base UI (`@base-ui/react` / shadcn `base-nova`) · Framer Motion

---

## 1. Arah Estetika Anti-Slop: "Editorial Print Craft"

Website Reda Printing dirancang dengan bahasa visual **"Editorial Print Craft"** — terinspirasi dari *press sheet* (lembar cetak offset), *color bar* registrasi, dan ketepatan garis potong (*crop marks / registration marks*). Halaman terasa taktil seperti kertas cetak berkualitas di meja produksi, bukan template SaaS dengan gradien neon mengambang.

### 1.1 Prinsip Visual & Self-Critique Anti-Slop

| Sumbu Desain | Standar Reda Printing ("Editorial Print Craft") | Pola AI-Slop yang Dilarang Keras |
| :--- | :--- | :--- |
| **Permukaan & Kedalaman** | Kanvas **Paper White** & **Warm Paper Surface** dipisahkan oleh garis `1px` presisi (`Press Black` beropasitas rendah) + *crop mark* tipis di sudut bingkai penting | Kartu seragam `rounded-2xl` penuh bayangan tebal `shadow-xl` atau *gradient mesh* ungu-biru generik |
| **Proporsi Warna (70/20/10)** | **70%** kertas & tinta hitam, **20%** Crimson Maroon (CTA konversi) & Royal Indigo (blok/badge teknis), **10%** aksen mikro Amber Gold & Signal Red | Menjadikan Amber Gold / Signal Red sebagai background penuh satu section, atau memberi warna aksen berbeda-beda di setiap kartu |
| **Struktur Grid** | Grid editorial 12 kolom berdisiplin dengan pembagian asimetris terukur (mis. 7:5 pada Hero & Quote Builder) dan garis *hairline* vertikal/horizontal ala lembar spesifikasi cetak | Grid 3-kolom simetris identik berulang-ulang di setiap section dengan ikon lingkaran berwarna pastel |
| **Ornamentasi Offset** | *Registration crosshair* (`⊕`) atau *crop marks* sudut (`⌜ ⌝ ⌞ ⌟`) berukuran `10–12px` dengan stroke `1px` dan opasitas `20–30%` hanya pada titik struktural (Hero visual frame, Placeholder foto, Kartu Preview WA) | Penomoran `01 / 02 / 03` palsu di konten non-sekuensial, *ALL-CAPS tracked eyebrow* di atas setiap judul, atau menambahkan `→` di setiap tautan |
| **Logo Reda Printing** | Emblem lingkaran tampil **datar, utuh, proporsi 1:1** di header & footer dengan *clear space* minimum `8px` (`0.5rem`) di sekelilingnya | Mengubah warna logo, memotong lingkaran emblem, menaruh teks di atas logo, atau memberi *drop-shadow* berat |

---

## 2. Token Desain Tailwind CSS v4 (`@theme` Berbasis `oklch()`)

Token berikut langsung dipetakan ke `src/app/globals.css` pada tahap build. Semua pasangan teks dan latar belakang sudah dikalibrasi untuk memenuhi **WCAG 2.2 AA** (minimal `4.5:1` untuk teks normal, `3:1` untuk teks besar & komponen UI).

```css
/* src/app/globals.css — Blueprint Token Tailwind CSS v4 */
@import "tailwindcss";

@theme {
  /* === Brand & Semantic Colors (OKLCH) === */
  --color-brand-primary: oklch(0.41 0.16 26);         /* Crimson Maroon #8E1614 — CTA utama, active state */
  --color-brand-primary-hover: oklch(0.36 0.16 26);   /* Maroon lebih pekat saat hover CTA (kontras aman) */
  --color-brand-secondary: oklch(0.37 0.16 278);      /* Royal Indigo #3D2885 — badge mesin 1/2/4W & teknis */
  --color-brand-secondary-soft: oklch(0.95 0.02 278); /* Tinted indigo sangat lembut untuk bg badge teknis */
  --color-accent-gold: oklch(0.77 0.16 79);           /* Amber Gold #F2A900 — garis tipis, penanda MOQ */
  --color-accent-gold-ink: oklch(0.42 0.11 79);       /* Teks amber gelap di atas kertas putih (WCAG AA) */
  --color-accent-signal: oklch(0.54 0.21 28);         /* Signal Red #D91E18 — micro accent / error / notif */

  /* === Ink & Paper Surfaces (70% Canvas) === */
  --color-ink-primary: oklch(0.19 0.00 0);            /* Press Black #141414 — teks utama & garis presisi */
  --color-ink-secondary: oklch(0.43 0.005 85);        /* Abu tinta sekunder — paragraf penjelas (~8.1:1 di putih) */
  --color-ink-muted: oklch(0.55 0.005 85);            /* Caption, meta teknis (~5.0:1 di putih) */
  --color-paper-white: oklch(1.00 0.00 0);            /* Paper White #FFFFFF — kanvas utama */
  --color-paper-warm: oklch(0.975 0.005 85);          /* Warm Paper #F8F7F4 — section selang-seling & panel */
  --color-paper-line: oklch(0.89 0.006 85);           /* Hairline border 1px */
  --color-paper-line-strong: oklch(0.78 0.008 85);    /* Border aktif / input hover */

  /* === Typography Families === */
  --font-display: var(--font-space-grotesk), "Space Grotesk", ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-plus-jakarta-sans), "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-jetbrains-mono), "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;

  /* === Radius (Sharp-Editorial, Bukan Pill-SaaS Berlebihan) === */
  --radius-xs: 0.125rem;  /* 2px — micro badge & spec tag */
  --radius-sm: 0.25rem;   /* 4px — tombol, input, chip */
  --radius-md: 0.375rem;  /* 6px — kartu produk & panel form */
  --radius-lg: 0.5rem;    /* 8px — container utama / preview sheet */

  /* === Elevation (Minimalist Print Shadow) === */
  --shadow-sheet: 0 1px 2px oklch(0.19 0 0 / 0.05), 0 8px 24px -12px oklch(0.19 0 0 / 0.08);
  --shadow-sticky: 0 4px 16px -4px oklch(0.19 0 0 / 0.10);

  /* === Motion Curves (Emil Kowalski Standard) === */
  --ease-press-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-press-inout: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-sheet-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}
```

### 2.1 Matriks Kalibrasi Kontras (WCAG 2.2 AA)

| Pasangan Warna | Penggunaan | Status Kontras | Catatan Penggunaan |
| :--- | :--- | :---: | :--- |
| `Paper White` di atas `Crimson Maroon` (`#8E1614`) | Teks tombol CTA utama | **Lulus AAA** (`~7.9:1`) | Aman untuk semua ukuran tombol |
| `Paper White` di atas `Royal Indigo` (`#3D2885`) | Badge solid / highlight blok teknis | **Lulus AAA** (`~9.6:1`) | Aman untuk teks kecil sekalipun |
| `Royal Indigo` di atas `Brand Secondary Soft` | Pill kategori / tag lini mesin | **Lulus AAA** (`~8.5:1`) | Bersih & teknis tanpa terasa berat |
| `Press Black` (`#141414`) di atas `Amber Gold` (`#F2A900`) | Micro-badge / strip MOQ | **Lulus AAA** (`~9.4:1`) | **Dilarang** menaruh teks putih di atas Amber Gold (`~1.9:1` — gagal AA) |
| `Amber Gold Ink` di atas `Paper White` | Teks aksen label emas di latar terang | **Lulus AA** (`~5.8:1`) | Pakai `--color-accent-gold` khusus untuk garis/ikon, bukan teks panjang di atas putih |
| `Signal Red` (`#D91E18`) di atas `Paper White` | Pesan error validasi form | **Lulus AA** (`~5.1:1`) | Gunakan bersama ikon peringatan (bukan warna saja) |

### 2.2 Strategi Placeholder Foto ("Technical Print Proof Frame")
Sebelum foto asli `IMG-01` sampai `IMG-08` selesai dipotret di workshop, dilarang memakai foto stok pabrik asing atau gambar AI palsu. Setiap slot gambar dirender menggunakan komponen `PrintAssetPlaceholder`:
- **Tampilan:** Permukaan `Warm Paper` dengan grid dot mikro `16px` beropasitas `8%`, *crop marks* tipis di 4 sudut bingkai, dan garis registrasi silang samar di tengah.
- **Label Teknis Terukur (`JetBrains Mono`):** Menampilkan ID aset (`IMG-01`), rasio terkunci (`16:10`), dan deskripsi singkat objek (*"Mesin Offset 4 Warna · Area Produksi"*), dibingkai dengan `aspect-[16/10]` atau `aspect-[4/3]` yang **identik 1:1** dengan foto final agar pergantian aset nanti nol *layout shift* (CLS = `0`).

---

## 3. Skala Tipografi & Hierarki Visual

Pemuatan font menggunakan **`next/font/google`** (atau `@fontsource-variable/*` self-hosted) yang diikat ke CSS variables `--font-space-grotesk`, `--font-plus-jakarta-sans`, dan `--font-jetbrains-mono` pada `<html>`.

| Peran | Font Family | Berat | Ukuran (Mobile → Desktop) | Line Height | Tracking | Aturan Penggunaan |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Hero Display (`H1`)** | `Space Grotesk` | `700` (Bold) | `2.25rem` → `3.5rem` (`36px` → `56px`) | `1.06` | `-0.025em` | Maksimal 2–3 baris; hindari pemenggalan janggal dengan `text-balance` |
| **Section Heading (`H2`)** | `Space Grotesk` | `700` (Bold) | `1.75rem` → `2.375rem` (`28px` → `38px`) | `1.12` | `-0.02em` | Judul utama tiap section (`#kapabilitas` s.d. `#faq`) |
| **Card / Block Title (`H3`)** | `Space Grotesk` | `700` (Bold) | `1.125rem` → `1.375rem` (`18px` → `22px`) | `1.25` | `-0.015em` | Nama lini mesin, nama produk, langkah alur cetak |
| **Lead / Subheadline** | `Plus Jakarta Sans` | `400` / `500` | `1.0625rem` → `1.1875rem` (`17px` → `19px`) | `1.55` | `0em` | Maksimal panjang baris `62ch` |
| **Body Default** | `Plus Jakarta Sans` | `400` | `0.9375rem` → `1rem` (`15px` → `16px`) | `1.6` | `0em` | Paragraf penjelas, jawaban FAQ; batas keras `< 75ch` |
| **UI Label / Button** | `Plus Jakarta Sans` | `600` (SemiBold) | `0.875rem` (`14px`) | `1.2` | `0em` | Tombol CTA, label form, tab navigasi |
| **Technical Specs / Numbers** | `JetBrains Mono` | `500` | `0.75rem` → `0.875rem` (`12px` → `14px`) | `1.4` | `0.01em` | Wajib `font-variant-numeric: tabular-nums` untuk MOQ (`500–1.000 pcs`), lini warna (`1W / 2W / 4W`), gramasi (`150gsm`), rasio foto (`16:10`), dan kode finishing |

---

## 4. Pemetaan Komponen & Aturan Primitive Layer

### 4.1 Aturan Ketat 1 Layer Primitif (Anti-Collision)
Berdasarkan pemeriksaan `components.json` di workspace, proyek ini **sudah terkunci pada `base-nova` (`@base-ui/react` v1.5+)**.
- **WAJIB:** Semua komponen interaktif primitif (Accordion, Dialog/Drawer, Tabs, Select/Radio, Tooltip) **hanya** menggunakan **`@base-ui/react`** + **shadcn/ui (`base-nova`)** + komponen kompatibel Base UI dari **`coss ui` (`@coss/*`)**.
- **DILARANG:** Menginstal paket `@radix-ui/*` apa pun agar tidak terjadi duplikasi runtime, konflik focus-trap, dan inkonsistensi atribut `data-*`.
- **Prosedur Instalasi Registry:** Selalu jalankan `--dry-run` / `--view` sebelum menambah komponen registry, lalu petakan ulang seluruh warna/radius ke token `globals.css`.

### 4.2 Peta Komponen Per Kebutuhan

| Kebutuhan UI | Sumber / Paket (MIT / OSS) | Cara Pakai di Reda Printing |
| :--- | :--- | :--- |
| **Core Primitives (Button, Input, Textarea, Field, Accordion, Tabs, RadioGroup, Checkbox)** | `shadcn` (`base-nova`) / **`coss ui`** (`@coss/*`, Base UI + TW v4) | Fondasi seluruh form `#quote-builder`, tab lini mesin `#kapabilitas`, filter `#produk`, dan accordion `#faq` |
| **Ikonografi Utama** | **`@phosphor-icons/react`** (`regular` & `duotone`, stroke konsisten) | Menggantikan ikon generik Lucide untuk nuansa *print craft* yang lebih berkarakter (mis. `Printer`, `Stack`, `Scissors`, `Swatches`, `WhatsappLogo`, `Copy`, `Check`, `MapPin`). *(Catatan: hapus/ganti impor `lucide-react` yang tidak terpakai saat build agar 1 sistem ikon saja yang tampil.)* |
| **Animasi Angka Oplah & Metrik** | **`@number-flow/react`** | Khusus animasi transisi angka `tabular-nums` pada tampilan oplah (`500` → `2.500` pcs) di ringkasan `#quote-builder` (fallback instan saat `prefers-reduced-motion`) |
| **Micro-Interaction & Shared Layout** | **`framer-motion`** (sudah terpasang `^12.39.0`) + pola **Motion Primitives** (`layoutId` tab indicator) | Indikator aktif geser halus pada tab filter `#produk` & tab lini mesin `#kapabilitas` |
| **Feedback Salin Pesan WA** | **`sonner`** (toast ringan) atau inline confirmation badge | Konfirmasi cepat *"Spesifikasi disalin ke clipboard"* (durasi `2.5s`, non-blocking) saat user klik tombol fallback `Salin Spesifikasi` |
| **Tekstur Kertas Halus (Showpiece)** | **Inline SVG `<feTurbulence>`** (0 KB dependensi tambahan) | Lapisan *paper grain* ultra-halus (`opacity: 0.03`, `pointer-events: none`) pada kanvas Hero & Warm Paper agar terasa taktil tanpa membebani GPU/bundle |

---

## 5. Kontrak Motion & Budget Anti-Slop

Mengacu pada standar `motion-director` (Emil Kowalski & Apple interaction physics):

### 5.1 Motion Slop Budget (1 Showpiece Rule)
- **Maksimal 1 Showpiece Effect per halaman:** **Editorial Press-Sheet Reveal pada `#hero`** (kombinasi tekstur *paper grain* SVG statis + *masked clip-path reveal* presisi `clip-path: inset(0 0 100% 0)` → `inset(0 0 0 0)` pada visual frame & headline utama saat pertama kali dimuat, total durasi `≤ 420ms` dengan `--ease-press-out`).
- **Sisa halaman (`#kapabilitas` s.d. `#footer`):** **Dilarang** memasang *scroll-reveal fade-up* berulang di setiap kartu, *3D card tilt*, *floating parallax*, atau *glow border*. Fokus murni pada *functional micro-interactions* yang responsif.

### 5.2 Spesifikasi Interaksi & Properti Compositor-Only

| Interaksi | Durasi | Kurva / Spring | Properti Di-animasi |
| :--- | :---: | :--- | :--- |
| **Tombol CTA & Chip `:active` press** | `120ms` | `--ease-press-out` | `transform: scale(0.97)` |
| **Hover tombol & kartu produk** | `160ms` | `--ease-press-out` | `transform` (`translateY(-2px)` maks), `border-color`, `background-color` |
| **Tab Indicator (Filter Produk / Lini Mesin)** | `200ms` | Spring critically damped (`bounce: 0, duration: 0.22`) | Shared `layoutId` (`transform` FLIP) |
| **Accordion FAQ buka/tutup** | `200ms` | `--ease-press-out` | `opacity` + `clip-path` / CSS grid height transition terkontrol |
| **Mobile Menu Drawer** | `250ms` | `--ease-sheet-drawer` | `transform: translateX()`, `opacity` |
| **Preview Angka Oplah (`NumberFlow`)** | `220ms` | Critically damped (`bounce: 0`) | Composited digit transform (`tabular-nums`) |
| **Aksi Keyboard / Ketik Form** | `0ms` | — | **Tanpa animasi** (respons instan saat mengetik & navigasi Tab) |

### 5.3 Aturan Performa & `prefers-reduced-motion` (Wajib)
- **Compositor-only:** Hanya menganimasikan `transform`, `opacity`, dan `clip-path`. **Dilarang keras** menulis `transition: all` atau menganimasikan `width`, `height`, `top`, `left`, `margin`, `padding` di *hot frames*.
- **Wajib `prefers-reduced-motion: reduce`:**
  - Nonaktifkan *masked clip-path reveal* Hero (ganti ke *opacity fade* singkat `150ms` atau statis).
  - Nonaktifkan animasi `NumberFlow` & geser `layoutId` (perpindahan state langsung `0ms`).
  - Matikan `scroll-behavior: smooth` pada CSS global saat pengguna mengaktifkan *reduce motion*.

---

## 6. Wireframe Layout & Perilaku Responsif (Mobile-First)

Prioritas utama desain adalah **kecepatan pemindaian dan konversi ke `#quote-builder` di layar mobile (`375px`)**, lalu melebar menjadi tata letak editorial 12-kolom di desktop (`1280px–1440px`, max-width container `1200px`).

### 6.1 Header (`Navbar`) + Sticky Mobile Conversion Bar
```text
Desktop (≥ 1024px) — Height 72px, sticky top, bg Paper White/95 + hairline bawah:
[ Logo Utuh 1:1 ]   Kapabilitas   Produk   Alur Cetak   FAQ       [ Minta Penawaran (Maroon) ]

Mobile (< 1024px) — Height 64px:
[ Logo Utuh 1:1 ]                                   [ Minta Penawaran ] [ ☰ ]
```
- Di mobile, tersedia **Sticky Bottom Conversion Bar** (muncul setelah Hero lewat viewport, hilang saat `#quote-builder` terlihat di layar agar tidak menumpuk): menampilkan info singkat `MOQ 500+ pcs` + 1 tombol penuh `Isi Spesifikasi WA` (`min-h-[44px]`).

### 6.2 Section 1 — `#hero` (Asimetris 7 : 5 di Desktop, Stack di Mobile)
```text
Desktop (12-col):
+------------------------------------+  +-------------------------------+
| [Indigo Soft] Offset 1 · 2 · 4W    |  | ⌜                           ⌝ |
|                                    |  |    IMG-01 (16:10 Landscape)   |
| Cetak Offset Presisi untuk         |  |    Mesin Offset 4 Warna /     |
| Kebutuhan Bisnis dan Kemasan       |  |    Operator QC Lembar Cetak   |
| Brand Anda.                        |  | ⌞                           ⌟ |
|                                    |  +-------------------------------+
| Subheadline ringkas (< 62ch)...    |  | Tagline: Melayani sepenuh hati|
|                                    |  +-------------------------------+
| [ Hitung Spesifikasi & Tanya WA ]  |
| [ Lihat Kapabilitas ]              |
|                                    |
| ━━━ (garis tipis Amber Gold) ━━━━━ |
| 1/2/4 Warna · Finishing In-House · MOQ 500–1.000 pcs                  |
+------------------------------------+
```
- **Mobile (`375px`):** Teks & CTA utama muncul paling atas (above the fold), disusul frame visual `IMG-01` (`aspect-[4/3]` crop) di bawahnya agar pengguna mobile langsung melihat proposisi nilai dan tombol aksi tanpa perlu scroll panjang.

### 6.3 Section 2 — `#kapabilitas` (Lini Mesin Offset 1, 2, & 4 Warna)
```text
Desktop: 3-column architectural spec table (dipisahkan hairline vertikal 1px, bukan kartu melayang)
+-----------------------+-----------------------+-----------------------+
| [Indigo] 1 WARNA      | [Indigo] 2 WARNA      | [Indigo] 4 WARNA CMYK |
| IMG-02 (4:3)          | IMG-03 (4:3)          | IMG-04 (4:3)          |
| Efisien Teks & NCR    | Identitas Kantor      | Promosi & Kemasan     |
| • Nota / Faktur NCR   | • Kop Surat & Amplop  | • Brosur & Katalog    |
| • Formulir & Buku     | • Formulir 2 Warna    | • Dus Kemasan & Kal.  |
+-----------------------+-----------------------+-----------------------+
```
- **Mobile:** Segmented Tabs (`1 Warna` | `2 Warna` | `4 Warna`) atau tumpukan kartu ringkas dengan badge teknis `JetBrains Mono` di kanan atas.

### 6.4 Section 3 — `#produk` (Katalog Produk + Blok Finishing In-House)
- **Baris Filter:** Tab chip (`Semua` · `4 Warna / Promosi & Kemasan` · `1–2 Warna / Administrasi & Buku`) dengan shared-layout indicator.
- **Grid Produk:** 1 kolom (mobile) → 2 kolom (tablet) → 3 kolom (desktop). Setiap kartu berisi: Badge lini warna (Royal Indigo), Nama Produk (`H3`), deskripsi singkat 1–2 baris, tag MOQ (`JetBrains Mono`), dan tombol aksi **`Pilih ke Form Penawaran`** (otomatis scroll + pre-fill `#quote-builder`).
- **Sub-blok Finishing Potong & Jilid (Warm Paper strip):** 4 kolom kompak (`Pond / Die-Cut`, `Jilid Lem Panas`, `Jilid Jahit Kawat`, `Nomorator & Perforasi`) dengan ikon Phosphor duotone & penjelasan 1 baris.

### 6.5 Section 4 — `#galeri` (Showcase Hasil Cetak & Workshop)
- **Desktop:** Grid editorial asimetris 12 kolom (`IMG-05` lebar 7 kol + `IMG-08` lebar 5 kol; baris bawah `IMG-06` 6 kol + `IMG-07` 6 kol) dengan caption teknis di bawah tiap bingkai (`JetBrains Mono`: kode objek + jenis finishing).
- **Mobile:** 1 kolom vertikal rapi (atau horizontal snap-scroll opsional dengan indikator posisi) agar detail hasil cetak tetap besar dan terbaca.

### 6.6 Section 5 — `#alur-cetak` (Alur 4 Langkah + Kotak Panduan MOQ)
- **Desktop:** 4 langkah horizontal terhubung garis `1px` tipis (`1. Kirim Spesifikasi` → `2. Cek File & Penawaran` → `3. Acc Proof & Cetak` → `4. Finishing & Kirim`).
- **Kotak Panduan MOQ:** Panel `Warm Paper` dengan aksen garis kiri `3px` **Amber Gold** (`#F2A900`) — menjelaskan alasan ekonomis plat cetak offset (`500–1.000 pcs`) dengan bahasa ramah dan transparan.

### 6.7 Section 6 — `#quote-builder` (Fitur Inti — Split 7 : 5 di Desktop)
```text
Desktop (12-col, latar Warm Paper dengan form panel Paper White):
+------------------------------------------+  +---------------------------+
| FORM SPESIFIKASI CETAK (7 col)           |  | PREVIEW PESAN WA (5 col)  |
| 1. Jenis Produk (Select / Chip)          |  | (Sticky di desktop)       |
| 2. Lini Warna (Radio Card 1W/2W/4W)      |  | ⌜                       ⌝ |
| 3. Ukuran & Bahan (Preset + Custom)      |  | Halo Reda Printing, saya  |
| 4. Finishing (Checkbox: Pond, Lem, dll)  |  | ingin minta penawaran...  |
| 5. Oplah (Preset Chip + Input Angka)     |  | - Produk: Dus Kemasan     |
|    [Info non-blocking jika qty < 500]    |  | - Oplah: 2.000 pcs        |
| 6. Status File Desain (Radio)            |  | ...                       |
| 7. Nama / Usaha & Catatan Opsional       |  | ⌞                       ⌟ |
|                                          |  | [ Kirim ke WhatsApp ]     |
|                                          |  | [ Salin Spesifikasi ]     |
|                                          |  | *100% custom quote via WA |
+------------------------------------------+  +---------------------------+
```
- **Mobile (`375px`):** Form 1 kolom penuh (`min-h-[44px]` untuk semua input/chip), diikuti kartu **Preview Pesan WA** + tombol utama **`Kirim Spesifikasi ke WhatsApp`** (Crimson Maroon) dan tombol sekunder **`Salin Spesifikasi`** tepat di bawah form.

### 6.8 Section 7 (`#faq`) & Section 8 (`#footer`)
- **`#faq`:** Layout 2 kolom di desktop (kiri: judul + ajakan tanya langsung jika belum terjawab; kanan: 6–7 item Base UI Accordion dengan ikon `+`/`−` berputar `160ms`).
- **`#footer`:** Latar `Press Black` (`#141414`) atau `Warm Paper` dengan garis atas kuat; **rekomendasi `Warm Paper` + garis atas `Press Black` 2px** agar **logo lingkaran Reda Printing tetap tampil maksimal di atas latar terang** sesuai aturan proporsi 70% kanvas kertas, disertai tagline *"Melayani sepenuh hati"*, alamat workshop, jam operasional, dan tautan dari `src/data/site-config.ts`.

---

## 7. Kontrak Aksesibilitas & Kualitas Interaksi (WAI-ARIA)

1. **Target Sentuh & Fitts's Law:** Seluruh tombol, chip filter, checkbox/radio card, trigger accordion, dan tautan navigasi mobile wajib memiliki ukuran sentuh minimal **`44 × 44px`** (atau *expanded hit area* via `::after { inset: -6px }`).
2. **Navigasi Keyboard & Focus-Visible:**
   - Tersedia *Skip to main content* link (`sr-only focus:not-sr-only`) di paling atas halaman.
   - Semua elemen interaktif menampilkan cincin fokus jelas saat navigasi keyboard: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-secondary)]`.
   - Tabs mendukung tombol panah kiri/kanan (`@base-ui/react` bawaan); Mobile Drawer mengunci fokus (*focus trap*), menutup dengan `Escape`, dan mengembalikan fokus ke tombol hamburger saat ditutup.
3. **Aksesibilitas Form (`#quote-builder`):**
   - Setiap input terhubung eksplisit ke `<label htmlFor="...">`.
   - Pesan error validasi terhubung via `aria-describedby` dan `aria-invalid="true"`; fokus berpindah otomatis ke field pertama yang error saat submit gagal.
   - Panel *Live Preview WA* memakai `aria-live="polite"` hanya pada status konfirmasi salin/peringatan MOQ (bukan membaca ulang seluruh paragraf setiap ketikan).
4. **Media & Semantik:**
   - Satu `<h1>` per halaman (`#hero`), urutan heading bertingkat tanpa loncatan (`h1` → `h2` → `h3`).
   - Semua gambar asli memiliki `alt` deskriptif; elemen dekoratif (*crop marks*, *paper grain* SVG) diberi `aria-hidden="true"`.
   - Hormati `@media (prefers-reduced-motion: reduce)` dan `@media (prefers-contrast: more)`.

---

## 8. Gerbang Persetujuan (`ACC` Gate — Akhir Fase 2)

Dokumen `docs/DESIGN.md` ini menjadi kontrak desain dan motion tunggal untuk tahap build berikutnya. Mohon tinjau dan konfirmasi:
1. Apakah arah visual **"Editorial Print Craft"**, token `@theme` OKLCH, dan strategi placeholder teknis (`PrintAssetPlaceholder`) sudah sesuai ekspektasi Anda?
2. Apakah pemetaan stack komponen (**Base UI / `coss ui` + `@phosphor-icons/react` + `@number-flow/react` + `framer-motion`**, tanpa Radix) dan budget motion (**1 showpiece Hero + micro-interactions 120–250ms**) sudah pas?
3. Apakah wireframe 8 section (termasuk footer berlatar terang `Warm Paper` agar logo emblem lingkaran tampil utuh dan kontras) sudah siap untuk di-**ACC** dan dioper ke Codex untuk tahap build?
