# Kepulauan Data

Belajar analisis data lewat tujuh proyek bisnis selama 16 minggu: Excel, SQL, Python, web scraping, statistik, Tableau, Power BI, dan storytelling. Kode, kueri, dan rumus dijalankan dan diperiksa langsung di browser.

**Buka:** https://fatihrazan.github.io/kelas-data-4-minggu/
Versi pertama (4 minggu): https://fatihrazan.github.io/kelas-data-4-minggu/lama/

## Susunan repo

| Folder | Isi |
| --- | --- |
| `sumber/` | Kode Next.js dan isi pelajaran. Ubah di sini |
| `sumber/isi/` | Materi dan soal: `p1.mjs` sampai `p7.mjs`, `latihan.mjs`, `studio.mjs`, `ujian.mjs`, `proyek.mjs` |
| `py/` | Python untuk browser (Pyodide 0.28.3, pandas, matplotlib, scipy, scikit-learn, Beautiful Soup) |
| `sql/` | DuckDB-Wasm 1.33.1-dev57.0, disalin dari paket npm |
| `konfigurasi.json` | Alamat Supabase untuk sinkronisasi. Hanya Project URL dan publishable key |
| `lama/` | Versi 4 minggu |
| lainnya di akar | Hasil bangunan. Jangan diubah langsung, karena akan tertimpa |

## Mengubah isi

```sh
cd sumber
npm install
npm run dev     # http://localhost:3000/kelas-data-4-minggu/ (Python dan SQL butuh folder py/ dan sql/, lihat catatan)
npm run uji     # uji mesin rumus, pivot, dan pemeriksa jawaban
npm run rakit   # bangun situs dan salin ke akar repo
```

Commit dan push setelah `npm run rakit`. GitHub Pages memperbarui situsnya sendiri.

Catatan: saat `npm run dev`, tautkan `../py` dan `../sql` ke dalam `public/`. Hapus lagi sebelum `npm run rakit`.

## Sinkronisasi

Petunjuk dan skrip SQL ada di halaman Akun. **Jangan pernah menaruh secret key atau kata sandi database di repo ini.**

## Teknologi

Next.js (ekspor statis), TypeScript, Tailwind CSS, Radix UI, CodeMirror, DuckDB-Wasm, Pyodide, Supabase.

Data latihan adalah data buatan. Dataset ujian diunduh sendiri dari Kaggle dan tidak dikirim ke mana pun. Isi `py/` adalah proyek open source dengan lisensinya masing-masing.
