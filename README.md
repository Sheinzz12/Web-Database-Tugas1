# SI-MBG - Sistem Monitoring Makan Bergizi Gratis

Website statis (HTML + CSS + JavaScript) yang bisa langsung dipublikasikan lewat **GitHub Pages**.
Tidak butuh PHP atau MySQL: data demo (dari `db_mbg.sql`) disimpan di `localStorage` browser.

**Login demo:** ID `admin` - Sandi `123`

## Cara publikasi di GitHub Pages

1. Buat repository baru di GitHub, lalu upload semua file ini (`index.html`, `app.js`, `style.css`, `README.md`, `.nojekyll`) ke root repository.
2. Buka **Settings > Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1-2 menit, situs akan aktif di `https://USERNAME.github.io/NAMA-REPO/`.

## Catatan

- Perubahan data (tambah/edit/hapus) hanya tersimpan di browser masing-masing pengunjung, tidak dibagikan antar perangkat.
- Tombol **Reset Data Demo** di sidebar mengembalikan data ke kondisi awal.
- Aturan relasi dan validasi dari database asli (kunci duplikat, relasi, cascade) ditiru di sisi browser.
- Jika butuh data yang dipakai bersama banyak pengguna, perlu backend sungguhan (PHP + MySQL di hosting, atau layanan seperti Supabase/Firebase).
