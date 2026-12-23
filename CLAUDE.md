# CLAUDE.md — BMJ Transindo (`bmjtransindo.biz.id`)

> Panduan arsitektur, desain, dan konvensi kode untuk proyek web katalog & booking rental mobil **BMJ Transindo** dengan konsep *"toko armada"* (adaptasi alur katalog + keranjang + checkout WhatsApp & Google Sheets ala Rahma Bakery).

---

## 1. Ringkasan Bisnis & Fokus Wilayah

* **Nama Brand:** BMJ Transindo
* **Domain Target:** `bmjtransindo.biz.id`
* **Model Bisnis:** Rental mobil (Lepas Kunci & Dengan Sopir / Rombongan)
* **Fokus Cabang (2 Lokasi Aktif — *jangan tampilkan Banyuwangi*):**
  1. **Cabang Jember** — *(menunggu pin/koordinat & alamat detail final dari owner)*
  2. **Cabang Bondowoso** — Jl. Sukowono No. 144, Tamanan, Kabupaten Bondowoso, Jawa Timur 68263 *(menunggu pin/koordinat presisi)*
* **Kontak Admin WA (Placeholder — konfirmasi ulang):** `6282336167099`

> **Catatan Penting:** Jangan membuat data fiktif untuk testimoni, foto unit, atau alamat detail Cabang Jember. Gunakan placeholder berlabel jelas `TODO:` sampai data resmi diberikan oleh owner.

---

## 2. Tech Stack & Deployment

* **Frontend:** React + TypeScript + Vite
* **Styling:** Tailwind CSS
* **Peta Interaktif:** Leaflet.js + CartoDB Dark Matter Tiles *(gratis tanpa API key & tanpa kartu kredit, cocok tema black-gold)* + tab cadangan *iframe* Google Maps standar gratis.
* **Ikon:** `lucide-react`
* **Backend Operasional (Zero Server Cost):**
  * **Google Sheets** sebagai database booking & jadwal unit.
  * **Google Apps Script (Web App)** sebagai endpoint submit order, generator ID `BMJ-YYYYMMDD-XXX`, deteksi bentrok tanggal dasar, dan pengirim email notifikasi + reminder harian pukul 07.00 WIB via `MailApp`.
* **Hosting:** Vercel atau GitHub Pages *(jangan gunakan Netlify)*.

---

## 3. Identitas Visual: Executive Matte Black & Brushed Gold

Hindari hitam murni (`#000000`) + kuning emas terang (`#FFD700`) agar nyaman dibaca di layar HP di luar ruangan.

| Token | Hex / Value | Penggunaan |
| :--- | :--- | :--- |
| `--bg-primary` | `#0B0D0F` | Background utama halaman (Obsidian matte) |
| `--bg-surface` | `#14171C` | Card armada, modal, drawer booking |
| `--border-gold` | `rgba(212, 175, 55, 0.22)` | Garis tepi halus card & divider |
| `--gold-primary` | `#D4AF37` | CTA utama, harga, marker peta, aksen judul |
| `--gold-hover` | `#E5C76B` | State hover tombol gold |
| `--text-primary` | `#F5F3EE` | Teks utama (Warm Off-White) |
| `--text-secondary` | `#A3A8B2` | Label deskripsi & metadata |
| `--status-available` | `#2ECC71` | Badge *Tersedia* |
| `--status-booked` | `#E74C3C` | Badge *Booked / Penuh* |
| `--wa-green` | `#25D366` | Ikon / tombol konfirmasi WhatsApp |

* **Tipografi:**
  * Judul / Hero: `Space Grotesk` atau `Syne` (tegas, modern otomotif).
  * Body & Angka Harga: `Plus Jakarta Sans` atau `Inter` dengan `tabular-nums` pada seluruh nominal Rupiah.

---

## 4. Data Armada & Aturan Harga (Sementara)

> **Keputusan klien (Des 2026), menggantikan aturan harga di bawah:** harga TIDAK dicantumkan di website maupun pesan WhatsApp (termasuk estimasi total/DP). Pelanggan diarahkan bertanya ke admin karena harga berubah saat peak season.

Diadaptasi dari lampiran WhatsApp owner. **Semua harga wajib disertai label eksplisit** `"/ 24 jam · Mulai dari"` serta badge mode layanan agar tidak terjadi salah ekspektasi di WA.

| ID | Nama Resmi | Kategori | Tarif Dasar (Rp/hari) | Catatan / `TODO` Konfirmasi Owner |
| :--- | :--- | :--- | ---: | :--- |
| `brio` | Honda Brio | `city-car` | `300_000` | Konfirmasi transmisi MT/AT & lepas kunci vs +sopir |
| `avanza` | Toyota Avanza | `mpv` | `350_000` | Konfirmasi varian (All New / Grand / FWD) & MT/AT |
| `reborn` | Toyota Innova Reborn | `mpv` | `550_000` | Konfirmasi diesel/bensin, MT/AT, dan include sopir/tidak |
| `zenix` | Toyota Innova Zenix | `mpv` | `700_000` | Konfirmasi tipe Bensin (G) atau Hybrid (V/Q) |
| `hiace` | Toyota Hiace | `travel` | `900_000` | Konfirmasi 11/14 seat (Commuter/Premio) & wajib +sopir |

---

## 5. Struktur Folder Proyek

```text
src/
├── components/
│   ├── Navbar.tsx              # Sticky header + badge jumlah Daftar Booking
│   ├── HeroBookingBar.tsx      # Hero + Quick Booking Bar (Cabang, Tgl Ambil/Kembali, Mode)
│   ├── FleetCard.tsx           # Card armada + badge Include/Exclude + tombol +Booking
│   ├── FleetModal.tsx          # Detail unit, add-on (Sopir, Overtime, Drop-Off)
│   ├── BookingDrawer.tsx       # "Keranjang" multi-unit + kalkulator estimasi otomatis
│   ├── CheckoutForm.tsx        # Form data penyewa, pilihan cabang, DP (QRIS/Transfer)
│   ├── BranchMap.tsx           # Leaflet Dark Theme + 2 marker emas (Jember & Bondowoso)
│   ├── TermsAndFaq.tsx         # Syarat lepas kunci, aturan overtime, kebijakan DP
│   └── Footer.tsx              # Info 2 cabang, link WA, SEO local summary
├── data/
│   ├── fleet.ts                # Data 5 unit armada
│   ├── locations.ts            # Data Cabang Jember & Cabang Bondowoso
│   └── addons.ts               # Biaya sopir, overtime, drop-off luar kota
├── types/
│   └── booking.ts              # Interface FleetItem, BookingItem, BranchLocation
├── utils/
│   ├── pricing.ts              # Hitung durasi hari × tarif unit + add-on + estimasi DP
│   └── whatsapp.ts             # Generator teks order rapi ke WA Admin
└── App.tsx
```

---

## 6. Alur Booking & Integrasi Data

1. **Quick Filter / Pilih Jadwal:** User memilih *Cabang Pengambilan* (`Jember` atau `Bondowoso`), *Tanggal & Jam Ambil*, *Tanggal & Jam Kembali*, serta *Mode Layanan* (`Lepas Kunci` atau `Dengan Sopir`).
2. **Daftar Booking (Multi-Unit):** User dapat menambahkan lebih dari 1 unit sekaligus (mis. `2x Avanza + 1x Hiace` untuk rombongan).
3. **Estimasi Otomatis (Bukan Auto-Confirm):** Harga dihitung real-time di `BookingDrawer`. Status order selalu **`Menunggu Cek Unit`**.
4. **Keamanan Data Pribadi:** **DILARANG** membuat fitur upload foto KTP/SIM di website atau Google Sheets publik. Verifikasi dokumen dilakukan langsung oleh admin via WhatsApp setelah slot unit terkonfirmasi.
5. **Submit Dual-Channel:**
   * `POST` payload JSON ke endpoint Google Apps Script (mengisi sheet `Orders` dengan status awal `Baru`).
   * Membuka URL `https://wa.me/{NOMOR_ADMIN}?text={PESAN_TERFORMAT}` di tab baru agar admin langsung menerima ringkasan booking.

### Format Pesan WhatsApp (`src/utils/whatsapp.ts`)

```text
Halo Admin BMJ Transindo, saya ingin booking armada:

ID Booking: BMJ-20261221-001
Cabang Ambil: Bondowoso (Jl. Sukowono No. 144, Tamanan)
Jadwal: 24 Des 2026 (08.00) - 26 Des 2026 (08.00) [2 Hari]
Layanan: Dengan Sopir

Daftar Unit:
1. Toyota Avanza (x1) - Rp700.000
2. Toyota Hiace (x1) - Rp1.800.000

Estimasi Total: Rp2.500.000 (Belum termasuk BBM/Tol/Parkir jika ada)
Estimasi DP (30%): Rp750.000
Metode Pembayaran: Transfer Bank / QRIS

Nama: [Nama]
Rute / Catatan: [Catatan]
Mohon info ketersediaan unitnya. Terima kasih!
```

---

## 7. SEO Lokal & Metadata

* **Target Keyword:** rental mobil Jember, sewa mobil Jember, rental mobil Bondowoso, sewa mobil Tamanan Bondowoso, sewa Hiace Jember Bondowoso.
* **Schema Markup:** Gunakan JSON-LD `AutoRental` / `LocalBusiness` untuk 2 lokasi (Jember dan Bondowoso) di `index.html`.

---

## 8. Aturan Coding untuk AI / Developer

* Gunakan TypeScript strict mode (`noImplicitAny`).
* Format mata uang Rupiah wajib memakai helper `Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })`.
* Mobile-first layout: pastikan tombol **Daftar Booking** dan **Pesan via WhatsApp** mudah dijangkau jempol di layar 360px–414px.
* Semua perubahan harga, alamat, dan nomor WA harus terpusat di `src/data/` agar mudah diperbarui saat data final dari owner masuk.