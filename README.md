# Teduh: Template Dashboard Salon Kecantikan (Vue + Three.js)

Template antarmuka untuk salon kecantikan (landing page bergaya sampul majalah + halaman masuk + dasbor reservasi, layanan, terapis, stok produk, member) berbasis **Vue 3**, **Vite**, **Vue Router**, **Tailwind CSS v4**, dan **Three.js**.
Seluruhnya statis: tidak butuh server backend maupun database. Data di dalam template adalah **data contoh (dummy)** yang bisa Anda ganti dengan data dari API Anda sendiri.

Fitur utama:

- Landing page dengan adegan 3D botol serum dan cermin bulat (Three.js) (dimuat setelah halaman siap, otomatis berhenti saat tidak terlihat).
- Halaman masuk, daftar, dan lupa kata sandi (tampilan saja).
- Dasbor dengan sidebar yang bisa diciutkan (desktop) dan menu laci (ponsel), grafik, tabel dengan pencarian/urutan/halaman, form di modal, notifikasi.
- Mode **terang / gelap / ikuti sistem**, tersimpan di browser tanpa kedipan saat halaman dibuka.
- Dua bahasa: **Indonesia** (bawaan) dan **Inggris**.
- Format Rupiah dan tanggal Indonesia.
- Font dan ikon tersimpan lokal (tanpa CDN), Content Security Policy ketat.

## Kebutuhan

- Node.js **20.19 atau lebih baru** (disarankan versi LTS terbaru) dan npm.

## Memulai

```bash
npm ci            # pasang dependency persis sesuai package-lock.json
npm run dev       # jalankan server pengembangan (alamatnya tampil di terminal, biasanya port 5173)
```

Perintah lain:

| Perintah | Kegunaan |
| --- | --- |
| `npm run build` | Membuat situs statis siap unggah di folder `build/` |
| `npm run preview` | Mencoba hasil build secara lokal |

## Struktur singkat

```
index.html                  halaman induk (CSP, skrip tema)
src/main.js                 titik awal aplikasi
src/router.js               daftar halaman (rute)
src/App.vue                 pemilih tata letak (auth / dasbor)
src/app.css                 warna, font, radius (token desain)
src/lib/i18n/id.json        teks Bahasa Indonesia
src/lib/i18n/en.json        teks Bahasa Inggris
src/lib/components/         Button, Card, Badge, Stat, Input, Select, Modal, DataTable, dll.
src/lib/charts/             grafik garis, batang, donat (SVG)
src/lib/layout/             sidebar, navbar, breadcrumb, tombol tema & bahasa
src/lib/three/scenes/       adegan 3D pada landing page
src/lib/data/salon.js       data contoh salon (reservasi, layanan, terapis, produk, member)
src/lib/config/nav.js       menu sidebar
src/routes/                 halaman (landing, auth, dashboard/...)
static/                     file statis (favicon, skrip tema)
```

## Kustomisasi

### Warna

Semua warna ada di `src/app.css`:

- `--color-primary-50` sampai `950` (hijau matcha, hue 130) dan `--color-accent-50` sampai `950` (cokelat hojicha, hue 55) di blok `@theme`, format `oklch`.
- Blok `:root` (mode terang) dan `.dark` (mode gelap): warna latar, permukaan, garis, teks, dan warna utama yang dipakai komponen.

Komponen memakai kelas seperti `bg-surface`, `text-fg`, `text-muted`, `bg-primary`, sehingga mengganti token cukup untuk mengubah seluruh tampilan, termasuk mode gelap.

### Font

Font dipasang dari paket `@fontsource-variable/*` dan diimpor di `src/app.css`. Untuk mengganti, pasang font lain
(`npm i -E @fontsource-variable/nama-font`), ganti baris `@import`, lalu ubah `--font-sans` / `--font-display`.

### Bahasa & teks

Semua teks antarmuka ada di `src/lib/i18n/id.json` dan `en.json` (struktur kuncinya harus sama). Di komponen, teks dipanggil dengan
`t('kunci.bertitik')` (impor dari `src/lib/i18n/index.js`). Bahasa bawaan diatur oleh `DEFAULT_LOCALE` di file yang sama.

### Menu & halaman

- Tambah halaman dasbor: buat file baru `src/routes/dashboard/NamaHalaman.vue`.
- Daftarkan di `src/router.js`, contoh:
  `{ path: '/dashboard/nama-halaman', component: () => import('./routes/dashboard/NamaHalaman.vue'), meta: { layout: 'dashboard' } },`
- Tambahkan ke menu di `src/lib/config/nav.js`, lalu tambahkan teks menunya di kedua file bahasa.
- Untuk link internal gunakan `link('/dashboard/nama-halaman')` dari `src/lib/utils/paths.js` (atau `<RouterLink>`) agar tetap benar bila situs dipasang di sub-folder.

### Data

Data contoh dibuat oleh `src/lib/data/dummy.js`. Ganti dengan data dari API Anda (mis. `fetch` di `onMounted` lalu simpan ke `ref`).
Jika memanggil API di domain lain, tambahkan domain tersebut ke `connect-src` pada meta Content Security Policy di `index.html`.

### Visual 3D

Adegan 3D ada di `src/lib/three/scenes/cover.js` dan dipasang lewat komponen `ThreeCanvas.vue`. Komponen ini memuat Three.js hanya setelah halaman siap,
membatasi resolusi, berhenti saat tidak terlihat, menghormati pengaturan "kurangi animasi", dan menampilkan gambar pengganti bila perangkat tidak mendukung WebGL.

## Build & deploy

```bash
npm run build
```

Isi folder `build/` bisa diunggah ke hosting statis apa pun (Nginx, Apache, Netlify, Vercel, Cloudflare Pages, GitHub Pages, dll.).

- Situs dipasang di **sub-folder** (mis. `domain-anda.com/aplikasi/`)? Build dengan `BASE_PATH=/aplikasi npm run build`.
- Template ini adalah aplikasi satu halaman (SPA). Setiap rute di `src/router.js` juga dibuatkan `nama-halaman/index.html`, dan untuk alamat yang tidak dikenal arahkan server ke `200.html`.

Contoh Nginx:

```nginx
location / {
    try_files $uri $uri/ /200.html;
}
```

## Catatan keamanan

Template ini menyertakan Content Security Policy (meta tag di `index.html`; skrip hanya dari domain sendiri, tanpa skrip inline). Jika Anda menambahkan skrip, font, gambar, atau API dari domain lain,
tambahkan domain tersebut ke direktif yang sesuai. Jangan menyimpan kunci API rahasia di kode frontend.

## Lisensi

Lihat `LICENSE.txt`. Singkatnya: boleh dipakai untuk proyek pribadi maupun proyek klien, **tidak boleh** dijual ulang atau dibagikan ulang sebagai template.

© SumberDev
