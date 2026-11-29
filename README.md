# Sikat. — Shoes Cleaning

Website landing page untuk bisnis cuci sepatu. Dibangun dengan React 18, Vite 6, JavaScript/JSX, Custom CSS, dan Lucide React.

## 1. Jalankan di komputer

Pastikan Node.js versi 18 atau lebih baru sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite (biasanya http://localhost:5173).

## 2. Personalisasi sebelum dipublikasikan

Buka `src/App.jsx`, lalu ubah bagian konfigurasi paling atas:

- `WHATSAPP_NUMBER`: nomor WhatsApp bisnis, format internasional tanpa tanda `+`. Contoh Indonesia: `62812xxxxxxxx`.
- `BUSINESS_ADDRESS`: alamat outlet atau area layanan.
- `INSTAGRAM_URL`: tautan Instagram bisnis.
- `services`: nama layanan, deskripsi, estimasi waktu, dan harga. Harga yang ada saat ini hanya contoh awal.

Periksa juga teks website agar sesuai dengan layanan, kebijakan, jam operasional, dan area layanan bisnis Anda.

## 3. Build untuk produksi

```bash
npm run build
```

Vite menghasilkan website siap deploy di folder `dist`.

## 4. Upload ke GitHub

1. Buat repository baru di GitHub, misalnya `sikat-shoe-cleaning`.
2. Ekstrak ZIP ini.
3. Buka terminal pada folder hasil ekstrak, lalu jalankan:

```bash
git init
git add .
git commit -m "Initial Sikat website"
git branch -M main
git remote add origin https://github.com/USERNAME/sikat-shoe-cleaning.git
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub Anda.

## 5. Deploy ke Vercel

1. Login ke https://vercel.com menggunakan akun GitHub.
2. Pilih **Add New → Project**.
3. Import repository `sikat-shoe-cleaning`.
4. Vercel biasanya mendeteksi Vite secara otomatis.
5. Pastikan Build Command `npm run build` dan Output Directory `dist`.
6. Klik **Deploy**.

Setiap push baru ke branch utama GitHub akan memicu deployment baru.

## Catatan

- Tidak membutuhkan backend atau database untuk versi awal ini.
- Form pemesanan membuka WhatsApp dengan pesan yang sudah disiapkan.
- Ganti nomor WhatsApp contoh sebelum website dipublikasikan.
- Pastikan harga, alamat, tautan sosial media, dan informasi layanan sudah benar.
