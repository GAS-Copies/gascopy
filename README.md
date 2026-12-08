# GAS File Copier by Wina

PWA untuk mengunggah ZIP/TXT/HTML, lalu menyalin nama dan isi tiap file dengan satu klik untuk ditempel ke Google Apps Script.

## Hubungkan ke GitHub + aktifkan Pages
1. Buat repo baru di GitHub (misalnya `gas-file-copier`).
2. Upload semua isi folder ini (termasuk folder `.github` dan `icons`), atau lewat terminal:
   ```bash
   git init
   git add .
   git commit -m "GAS File Copier PWA"
   git branch -M main
   git remote add origin https://github.com/USERNAME/gas-file-copier.git
   git push -u origin main
   ```
3. Di GitHub: **Settings → Pages → Source: GitHub Actions**. Workflow `pages.yml` akan deploy otomatis setiap push ke `main`.
4. Buka `https://USERNAME.github.io/gas-file-copier/`, lalu pilih **Install aplikasi** (atau menu browser → Add to Home screen).

## Hubungkan PWA ke Google Apps Script
PWA ini adalah cangkang (shell) yang bisa di-install dan memuat web app Apps Script Anda di dalamnya.
1. Deploy Apps Script: **Deploy → New deployment → Web app**, Execute as **Me**, Who has access **Anyone**. Salin URL yang berakhiran `/exec`.
2. Hubungkan URL itu dengan salah satu cara:
   - buka PWA, klik **⚙ Config**, tempel link script, lalu **Simpan & hubungkan**; atau
   - isi `url` di file `config.js` (format `window.GASCOPIER = { url: '...\/exec', nama: '...' }`) lalu push ke GitHub (berlaku untuk semua perangkat); atau
   - buka `https://USERNAME.github.io/gas-file-copier/?gas=URL_EXEC` sekali.
3. Tombol **Apps Script** memuat web app Google, tombol **Lokal** memakai versi bawaan yang tetap jalan offline.

Bar atas (tombol Apps Script, Lokal, Config, Install) sudah disembunyikan. Untuk membuka kembali menu Config: ketuk 3 kali cepat di pojok kiri atas layar, atau buka alamat dengan tambahan `?config`.

## Versi Google Apps Script
Lihat folder `apps-script/` di paket terpisah: `Code.gs`, `Index.html`, `appsscript.json`.
