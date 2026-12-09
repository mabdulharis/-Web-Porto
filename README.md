# Portofolio Muhamad Abdul Harits, S.Kom.

Website portofolio statis (HTML, CSS, JavaScript) tanpa build tool.

## Struktur
```
index.html
404.html
favicon.svg
css/style.css
js/main.js
assets/img/      (semua foto dan tangkapan layar)
```

## Cara online di GitHub Pages
1. Buat repository baru di GitHub, misalnya `portofolio`.
   Untuk alamat `username.github.io`, beri nama repository `username.github.io`.
2. Upload semua isi folder ini ke repository (`index.html` harus berada di root).
3. Buka **Settings > Pages**. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1-2 menit. Situs tersedia di `https://username.github.io/portofolio/`.

Atau lewat terminal:
```
git init
git add .
git commit -m "Portofolio"
git branch -M main
git remote add origin https://github.com/USERNAME/portofolio.git
git push -u origin main
```

## Mengubah isi
- Teks: edit `index.html`. Foto: ganti file di `assets/img/` dengan nama yang sama.
- Warna: ubah variabel di bagian `:root` pada `css/style.css`.
- Font dimuat dari Google Fonts, jadi perlu koneksi internet. Tanpa itu halaman memakai font cadangan.
