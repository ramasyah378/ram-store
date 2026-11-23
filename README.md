# RAM STORE Website

Website statis untuk katalog paket dan konsultasi pesanan melalui WhatsApp.

## 1. Atur nomor WhatsApp
Buka `script.js`, cari:
```js
const WHATSAPP_NUMBER = "628xxxxxxxxxx";
```
Ganti dengan nomor WhatsApp bisnis kamu, gunakan format internasional tanpa `+`, spasi, atau strip. Contoh: `6281234567890`.

## 2. Jalankan di komputer
Cukup buka `index.html` di browser. Untuk pengembangan, bisa gunakan ekstensi Live Server di VS Code.

## 3. Upload ke GitHub
1. Buat repository baru, misalnya `ram-store`.
2. Upload semua isi folder ini (index.html, style.css, script.js, README.md, dan folder assets).
3. Pastikan `index.html` berada di root repository.

## 4. Deploy gratis dengan GitHub Pages
1. Buka repository GitHub → **Settings** → **Pages**.
2. Pada **Build and deployment**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Tunggu proses selesai. URL website akan muncul di halaman Pages.

Alternatif: import repository ke Vercel atau Netlify dan gunakan pengaturan default untuk static site.

## Catatan
- Website ini tidak memproses pembayaran online; tombol checkout hanya menyiapkan pesan WhatsApp.
- Pastikan informasi, harga, estimasi, dan layanan yang ditawarkan akurat. Layanan hanya boleh ditawarkan dan dilakukan sesuai ketentuan hukum/peraturan yang berlaku.
- Jika file banner tidak ada di folder `assets`, bagian banner akan menampilkan fallback teks.
