# KiddieMath

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-8-CA4245?logo=reactrouter&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Offline-5A0FC8?logo=pwa&logoColor=white)

KiddieMath adalah aplikasi belajar matematika interaktif untuk anak-anak. Anak yang dapat
mengenal angka, berlatih penjumlahan, pengurangan, dan perkalian, lalu menguji
kemampuannya lewat permainan. Setiap level yang diselesaikan memberi poin, dan seluruh
progres tersimpan otomatis di browser.

---

## Fitur

### Halaman Utama

- Menu **Belajar**, **Bermain**, dan **Hadiah** dengan ilustrasi maskot Shadow si kura-kura.

### Pelajaran

- Empat materi: **Mengenal Angka**, **Penjumlahan**, **Pengurangan**, dan **Perkalian**.
- Masing-masing materi memiliki **10 level** dengan tingkat kesulitan yang bertambah.
- Soal disajikan sebagai token visual: angka, operator, emoji benda, dan kotak jawaban `?`.
  Materi mengenal angka menampilkan benda (🍎, ⭐, 🐢, dan lainnya) untuk dihitung.
- Tombol pelajaran membuka pilihan **Materi** (latihan soal) atau **Video**.
  Halaman video punya pemutar tersendiri tanpa soal; selama videonya belum diunggah,
  pemutar menampilkan status **Belum tersedia** dan **Segera datang**.
- Tiga pilihan jawaban berwarna pada setiap soal.
- Jawaban salah memberi umpan balik dan kesempatan mencoba lagi tanpa kehilangan progres.
- Jawaban benar menandai level selesai dan membuka level berikutnya.
- Grid level menampilkan status **Selesai**, **Mulai**, atau **Terkunci**.
- Bar progres dan jumlah poin ditampilkan di header.
- Level yang sudah selesai dapat dibuka kembali tanpa mendapat poin tambahan.

### Permainan

- **Petualangan Angka**: menyelesaikan misi cerita bersama Shadow. Anak memilih satu dari
  tiga jalan berwarna (A/B/C) sebagai jawaban, dengan tombol petunjuk dan balon percakapan
  maskot sebagai umpan balik.
- **Balon Berhitung**: memecahkan balon angka secara berurutan dari yang terkecil ke
  terbesar. Jika urutannya salah, anak diminta mengulang urutan dari awal.
- Setiap permainan memiliki 10 level, indikator progres, dan layar penyelesaian.
- Poin dari permainan masuk ke akun progres yang sama dengan pelajaran.

### Poin, Progres, dan Level

- Setiap level yang baru diselesaikan memberi **100 poin**.
- Ada 6 jalur aktivitas (4 pelajaran + 2 permainan), sehingga total maksimal **6.000 poin**.
- Poin tidak diberikan dua kali untuk level yang sama.
- Progres disimpan otomatis di `localStorage` dan tetap ada setelah halaman ditutup.
- Progres tersinkron antar-tab pada browser yang sama.
- Data lama dari versi sebelumnya dimigrasikan otomatis ke format penyimpanan baru.
- Jika penyimpanan browser gagal (misalnya mode privat atau kuota penuh), aplikasi
  menampilkan peringatan dan membatalkan perubahan agar poin tidak hilang.

### Mode Offline

- Service worker dibuat otomatis oleh Workbox saat build produksi.
- Halaman di-cache dengan strategi **NetworkFirst** (timeout 3 detik) dan font dengan
  **CacheFirst**.
- Sepuluh rute aplikasi dipanaskan saat kunjungan online pertama agar dapat dibuka offline.
- Seluruh manifest rute dikirim bersama dokumen awal, sehingga perpindahan halaman
  tetap berjalan tanpa koneksi.
- Cache halaman diberi versi per build sehingga HTML lama tidak menunjuk ke aset
  yang sudah dihapus setelah pembaruan.
- Cache lama dari versi sebelumnya dibersihkan otomatis.
- Saat offline dan cache belum siap, muncul dialog khusus dengan tombol **Coba lagi**.
- Status online/offline dipantau secara langsung dan cache diperbarui saat koneksi kembali.

> Mode offline hanya aktif pada **build produksi** dan hanya berjalan di **HTTPS** atau
> **localhost**. Diperlukan satu kunjungan online agar service worker dan halaman
> terpasang. `bun run dev` tidak mengaktifkan service worker.

### Musik Latar

- Dua lagu anak diputar bergantian secara berulang sebagai musik latar.
- Musik hanya aktif di halaman utama (dashboard). Begitu anak menavigasi ke pelajaran atau
  permainan, musik berhenti otomatis, dan menyala lagi saat kembali ke halaman utama.
- Tombol speaker di pojok kanan bawah untuk menyalakan atau mematikan musik.
- Pilihan mute disimpan di `localStorage` dan diingat pada kunjungan berikutnya.
- Volume musik dibuat rendah (30%) agar tidak mengganggu aktivitas belajar.
- Lagu sudah di-precache sehingga tersedia secara offline.

> Browser modern memblokir autoplay bersuara sebelum ada interaksi pengguna. Aplikasi
> mencoba memutar musik segera; jika diblokir, musik mulai otomatis pada **sentuhan,
> klik, atau tombol pertama**. Ini adalah batasan browser, bukan bug aplikasi.

### Antarmuka dan Aksesibilitas

- Seluruh teks antarmuka menggunakan bahasa Indonesia.
- Desain ceria dengan warna cerah, ilustrasi SVG, dan maskot Shadow.
- Tata letak adaptif menggunakan `dvh`, `clamp()`, dan varian `max-sm` untuk ponsel.
- Label ARIA pada tombol, bar progres, dialog offline, dan status jawaban.
- Pengumuman status jawaban melalui `aria-live` untuk pembaca layar.
- Gaya fokus yang jelas pada elemen interaktif.
- Judul halaman dan deskripsi meta yang berbeda untuk setiap rute.

---

## Teknologi

| Kategori | Teknologi |
| --- | --- |
| Bahasa | TypeScript 5.9 |
| UI | React 19 |
| Framework | React Router 8 (framework mode, SSR) |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| State & persistensi | Zustand 5 dengan middleware `persist` |
| PWA & offline | `vite-plugin-pwa` 2 + Workbox 7 |
| Ikon | `lucide-react` |
| Utility class | `clsx` |
| Font | Inter via Google Fonts |
| Runtime & package manager | Bun (direkomendasikan), kompatibel dengan Node.js |
| SSR server | `@react-router/serve` |

---

## Struktur Proyek

```text
smartboard-learning/
├── app/
│   ├── app.css                    # Konfigurasi Tailwind dan font
│   ├── root.tsx                   # Layout root, hidrasi progres, offline
│   ├── routes.ts                  # Peta rute aplikasi
│   ├── assets/
│   │   └── Shadow.png             # Maskot kura-kura
│   ├── components/
│   │   ├── BackgroundMusic.tsx    # Playlist musik dan tombol mute
│   │   ├── GameActivity.tsx       # Mesin permainan (petualangan & balon)
│   │   ├── LessonVideoPlayer.tsx  # Pemutar video pembelajaran
│   │   ├── MathActivity.tsx       # Mesin pelajaran dan grid level
│   │   └── OfflineSupport.tsx     # Service worker, cache offline, dialog offline
│   ├── data/
│   │   └── math-activities.ts     # Soal dan konfigurasi 4 materi
│   ├── routes/
│   │   ├── _index.tsx
│   │   ├── pelajaran.tsx
│   │   ├── pelajaran.mengenal-angka.tsx
│   │   ├── pelajaran.penjumlahan.tsx
│   │   ├── pelajaran.pengurangan.tsx
│   │   ├── pelajaran.perkalian.tsx
│   │   ├── bermain.tsx
│   │   ├── bermain.petualangan-angka.tsx
│   │   └── bermain.balon-berhitung.tsx
│   └── stores/
│       └── progress.ts            # Store poin, level, migrasi, dan sinkronisasi
├── public/
│   ├── favicon.ico
│   ├── Lagu abc Lagu anak Lagu anak Indonesia.mp3
│   └── Belajar Bentuk Angka ( Lagu Anak PAUD) DenDis Channel.mp3
├── Dockerfile
├── package.json
├── react-router.config.ts
├── tsconfig.json
└── vite.config.ts
```

---

## Persyaratan

- **Bun 1.4+** (direkomendasikan karena repositori menyertakan `bun.lock`)
- atau **Node.js 20+** dengan npm
- Browser modern yang mendukung service worker (Chrome, Edge, Firefox, Safari)

---

## Instalasi dan Menjalankan

### 1. Clone repositori

```bash
git clone git@github.com:I-Kail-I/smartboard-learning.git
cd smartboard-learning
```

### 2. Pasang dependensi

```bash
bun install
```

Alternatif dengan npm:

```bash
npm install
```

### 3. Jalankan mode pengembangan

```bash
bun run dev
```

Aplikasi berjalan di `http://localhost:3000`.

### 4. Build dan jalankan versi produksi

```bash
bun run build
bun run start
```

Perintah `start` menjalankan server SSR dari `build/server/index.js`. Port dapat diubah
melalui variabel lingkungan:

```bash
PORT=8080 bun run start
```

Gunakan versi produksi ini untuk menguji service worker, mode offline, dan musik.

---

## Perintah yang Tersedia

| Perintah | Deskripsi |
| --- | --- |
| `bun run dev` | Menjalankan server pengembangan Vite dengan HMR. |
| `bun run build` | Membuat build produksi di folder `build/` beserta service worker. |
| `bun run start` | Menjalankan server produksi dari hasil build. |
| `bun run typecheck` | Menjalankan type generation React Router dan pemeriksaan TypeScript. |

Belum ada test suite otomatis. Verifikasi perubahan dilakukan dengan `bun run typecheck`
dan `bun run build`.

---

## Rute Aplikasi

| Rute | Halaman |
| --- | --- |
| `/` | Halaman utama dan tiga menu aktivitas |
| `/pelajaran` | Daftar materi pelajaran dan total poin |
| `/pelajaran/mengenal-angka` | Latihan mengenal dan menghitung angka |
| `/pelajaran/penjumlahan` | Latihan penjumlahan |
| `/pelajaran/pengurangan` | Latihan pengurangan |
| `/pelajaran/perkalian` | Latihan perkalian |
| `/bermain` | Daftar permainan |
| `/bermain/petualangan-angka` | Permainan Petualangan Angka |
| `/bermain/balon-berhitung` | Permainan Balon Berhitung |

---

## Cara Kerja Penyimpanan Progres

Seluruh progres disimpan dalam satu store Zustand dengan kunci `kiddiemath:progress`:

```json
{
  "state": {
    "points": 1200,
    "completed": {
      "addition": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      "adventure": [1, 2]
    }
  },
  "version": 1
}
```

- Level harus berurutan. Level 3 hanya terbuka setelah level 1 dan 2 selesai.
- Data divalidasi saat dibaca; nilai poin yang tidak valid diabaikan dan level yang tidak
  berurutan dibuang.
- Data versi lama (`kiddiemath:points` dan kunci `*:completed-levels`) dimigrasikan sekali,
  lalu kunci lama dihapus.
- Perubahan dari tab lain diterapkan melalui event `storage`.
- Jika penulisan ke `localStorage` gagal, store mengembalikan state sebelumnya dan
  menampilkan pesan kesalahan.

---

## Catatan PWA dan Offline

Konfigurasi PWA berada di `vite.config.ts`:

- `registerType: "autoUpdate"` dan `skipWaiting: true` agar versi baru langsung aktif.
- Precache mencakup JS, CSS, HTML, gambar, ikon, dan berkas audio.
- Batas ukuran berkas precache dinaikkan menjadi 5 MiB agar kedua lagu ikut tersimpan.
- Cache runtime:
  - `kiddiemath-pages-<build>` untuk navigasi HTML (NetworkFirst, 30 entri, 30 hari).
    Nama cache berubah tiap build agar HTML lama tidak dipakai bersama aset baru.
  - `kiddiemath-fonts` untuk font Google (CacheFirst, 20 entri, 1 tahun).
- `OfflineSupport.tsx` mendaftarkan `/sw.js`, memanaskan seluruh rute ke
  `kiddiemath-pages-<build>`, menghapus cache halaman versi lama, dan menampilkan
  dialog saat offline tanpa cache.

Untuk menguji mode offline:

1. Jalankan `bun run build` lalu `bun run start`.
2. Buka aplikasi di `http://localhost:3000` (atau HTTPS) dan tunggu hingga halaman dimuat.
3. Matikan koneksi (DevTools → Network → Offline) lalu muat ulang halaman.
4. Pastikan pelajaran, permainan, dan musik tetap berjalan.

---

## Deployment

Hasil build terdiri dari:

- `build/client/` — aset statis, manifest, dan service worker.
- `build/server/` — kode server SSR.

Jalankan dengan `bun run start` (atau `npm run start`) di server yang mendukung HTTPS.
Service worker dan mode offline memerlukan HTTPS, kecuali saat diakses melalui
`localhost`.

### Catatan Docker

Repositori menyertakan `Dockerfile` multi-stage berbasis Bun 1.4 Alpine. Saat ini tahap
build masih memakai `npm ci` dan mengharapkan `package-lock.json`, sedangkan repositori
hanya menyertakan `bun.lock`. Sesuaikan Dockerfile (misalnya menjadi
`bun install --frozen-lockfile` dan `bun run build`) atau tambahkan lockfile yang sesuai
sebelum melakukan deploy dengan Docker.

---

## Kontribusi

1. Buat branch baru dari branch pengembangan, misalnya `feat/nama-fitur`.
2. Ikuti struktur, penamaan, dan gaya kode yang sudah ada.
3. Pastikan `bun run typecheck` dan `bun run build` berhasil.
4. Ajukan pull request dengan deskripsi perubahan yang jelas.

---

## Kredit dan Lisensi

- Maskot **Shadow** dan ilustrasi permainan menjadi identitas visual proyek ini.
- Lagu latar digunakan untuk keperluan pembelajaran. Hak cipta lagu tetap milik pembuat
  dan pemilik aslinya, termasuk lagu dari kanal YouTube **DenDis Channel**.
- Proyek ini belum menyertakan berkas `LICENSE`. Hubungi pemilik repositori sebelum
  menggunakan atau mendistribusikan ulang kode ini.
