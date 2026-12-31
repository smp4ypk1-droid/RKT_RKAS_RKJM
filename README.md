# RKT.ai: tampilan untuk GitHub Pages

Repositori ini hanya berisi tampilan aplikasi. Data, akun, dan API key tetap di Google Sheets dan Apps Script.

## Pemasangan pertama
1. Di Apps Script, ganti isi semua file `.gs` dengan versi terbaru.
2. Deploy > Kelola deployment > ikon pensil > Versi baru.
   Jalankan sebagai: **Saya**. Yang memiliki akses: **Siapa saja**. Lalu Deploy dan salin URL Web App (berakhiran `/exec`).
3. Buka `config.js`, tempel URL itu di antara tanda kutip.
4. Unggah semua isi folder ini (termasuk folder `aset`) ke repositori GitHub.
5. Settings > Pages > Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**, Save.
6. Tunggu 1-2 menit, lalu buka `https://NAMA-AKUN.github.io/NAMA-REPO/`.

## Memperbarui
Unggah ulang semua file **kecuali `config.js`**. Versi baru dipakai pada pembukaan kedua setelah diunggah.
Perubahan file `.gs` tetap dilakukan di Apps Script dengan membuat versi deployment baru pada deployment yang sama, supaya URL tidak berubah.

## Jangan diunggah ke sini
File `.gs`, password, API key, token bot, dan backup data sekolah.
