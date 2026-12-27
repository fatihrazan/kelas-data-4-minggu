import { sql, pil, kasus, tulis, R, S } from './alat.mjs';
const D = { alat:'sql', data:['toko'], catat:'Tabel: `pelanggan` (id_pelanggan, nama, kota, tgl_daftar), `produk` (id_produk, nama_produk, kategori, harga), `pesanan` (id_pesanan, id_pelanggan, tgl_pesan, tgl_tiba, status, kanal), `item` (id_pesanan, id_produk, jumlah, harga_satuan, diskon), `ulasan` (id_pesanan, skor).' };
const BERSIH = 'jumlah * harga_satuan * (1 - diskon)';
export default [
{ m:3, h:1, judul:'Bertanya ke database', ...D, sumber:[S.duckdb],
  pesan:'Aku Pak Bimo, manajer toko online perlengkapan rumah. Datanya ada di database, tetapi tim IT selalu sibuk. Kamu bisa mengambilnya langsung?',
  materi:[
  {j:'SELECT dan FROM',t:'SQL dibaca seperti permintaan: **ambil** kolom ini **dari** tabel itu. `*` berarti semua kolom. `LIMIT 5` membatasi hasil, dan sebaiknya dipakai saat pertama mengenal tabel.',k:R`SELECT nama, kota
FROM pelanggan
LIMIT 5`,b:'Satu baris di `pelanggan` mewakili satu orang. Biasakan menjawab ini untuk setiap tabel.'},
  {j:'WHERE menyaring baris',t:'`WHERE` ditulis setelah `FROM`. Teks diapit **kutip tunggal**. Pakai `AND` dan `OR`, dan beri kurung kalau keduanya dicampur. `IN (...)` untuk beberapa pilihan, `BETWEEN` untuk rentang.',k:R`SELECT nama_produk, harga
FROM produk
WHERE kategori = 'Dapur' AND harga < 100000`,b:'Kutip ganda di SQL berarti nama kolom, bukan teks.'},
  {j:'ORDER BY mengurutkan',t:'Bawaannya dari kecil ke besar. Tambahkan `DESC` untuk membaliknya. Tanpa `ORDER BY`, urutan hasil tidak dijamin.',k:R`SELECT nama_produk, harga
FROM produk
ORDER BY harga DESC
LIMIT 3`}],
  soal:[
  sql('Tampilkan `nama_produk` dan `harga` dari semua produk **kategori Dekorasi**.',"SELECT nama_produk, harga FROM produk WHERE kategori = 'Dekorasi'",'`WHERE kategori = ...` dengan kutip tunggal.',[['"Dekorasi"','syntax','Kutip ganda dibaca sebagai nama kolom. Untuk teks, pakai kutip tunggal.']],{q:'Tampilkan `nama_produk` dan `harga` dari produk **kategori Tekstil**.',sol:"SELECT nama_produk, harga FROM produk WHERE kategori = 'Tekstil'"}),
  sql('Siapa **5 pelanggan yang paling baru mendaftar**? Tampilkan `nama` dan `tgl_daftar`, terbaru dulu. Kalau tanggalnya sama, urutkan menurut `nama`.','SELECT nama, tgl_daftar FROM pelanggan ORDER BY tgl_daftar DESC, nama LIMIT 5','Urutkan menurun, lalu batasi.',[['ORDER BY tgl_daftar(?! DESC)','urut','Urutanmu dari yang paling lama. Tambahkan `DESC`.']],{q:'Tampilkan **3 produk termurah**: `nama_produk` dan `harga`, termurah dulu.',sol:'SELECT nama_produk, harga FROM produk ORDER BY harga LIMIT 3'},{urut:1}),
  sql('Tampilkan semua kolom pesanan yang **batal atau dikembalikan** lewat kanal **Aplikasi**.',"SELECT * FROM pesanan WHERE status IN ('batal','dikembalikan') AND kanal = 'Aplikasi'",'`IN` lebih aman daripada `OR`.',[["'batal' OR status = 'dikembalikan' AND",'pilih','`AND` dikerjakan sebelum `OR`, jadi pesanan batal dari semua kanal ikut masuk. Beri kurung pada bagian `OR`.']],{q:'Tampilkan semua kolom pelanggan dari **Solo atau Semarang** yang mendaftar mulai **2026-01-01**.',sol:"SELECT * FROM pelanggan WHERE kota IN ('Solo','Semarang') AND tgl_daftar >= '2026-01-01'"}),
  pil('Hasil kueri kosong, padahal kamu yakin ada pelanggan dari Yogyakarta: `WHERE kota = \'yogyakarta\'`. Kenapa?',['Tabelnya kosong','Huruf besar dan kecil dibedakan saat membandingkan teks','Harus memakai kutip ganda','WHERE tidak bisa untuk teks'],1,"Tulis persis `'Yogyakarta'`, atau bandingkan `lower(kota)`.",['Cek dengan `SELECT * ... LIMIT 5` dulu.',null,'Kutip ganda untuk nama kolom.','Bisa, asalkan penulisannya sama.'])]},
{ m:3, h:2, judul:'Menghitung dan mengelompokkan', ...D, sumber:[S.duckdb],
  pesan:'Dari mana pelanggan kita berasal? Dan kanal mana yang paling banyak pesanannya?',
  materi:[
  {j:'Fungsi ringkasan',t:'`COUNT(*)` menghitung baris, `COUNT(kolom)` hanya yang terisi, `COUNT(DISTINCT kolom)` nilai yang berbeda. Lalu ada `SUM`, `AVG`, `MIN`, dan `MAX`. `AS` memberi nama kolom hasil.',k:R`SELECT COUNT(*) AS semua, COUNT(tgl_tiba) AS punya_tgl_tiba
FROM pesanan`,b:'Selisihnya adalah pesanan yang tidak punya tanggal tiba, yaitu yang batal.'},
  {j:'GROUP BY',t:'`GROUP BY` mengumpulkan baris yang nilainya sama. Aturannya: setiap kolom di `SELECT` harus ada di `GROUP BY` atau berada di dalam fungsi ringkasan.',k:R`SELECT kategori, AVG(harga) AS rata_harga
FROM produk
GROUP BY kategori
ORDER BY rata_harga DESC`},
  {j:'WHERE dan HAVING',t:'`WHERE` menyaring **baris** sebelum dikelompokkan. `HAVING` menyaring **kelompok** setelah dihitung.',k:R`SELECT kategori, COUNT(*) AS n
FROM produk
GROUP BY kategori
HAVING COUNT(*) > 4`}],
  soal:[
  sql('Berapa **pelanggan di tiap kota**? Tampilkan `kota` dan jumlahnya.','SELECT kota, COUNT(*) AS n FROM pelanggan GROUP BY kota','Kelompokkan menurut kota, hitung barisnya.',[['SUM\\(','metode','`SUM` menjumlahkan angka. Untuk banyaknya orang, hitung barisnya.']],{q:'Berapa **pesanan di tiap kanal**? Tampilkan `kanal` dan jumlahnya.',sol:'SELECT kanal, COUNT(*) AS n FROM pesanan GROUP BY kanal'}),
  sql('Berapa **pelanggan berbeda** yang pernah memesan?','SELECT COUNT(DISTINCT id_pelanggan) FROM pesanan','Satu orang bisa memesan berkali-kali.',[['COUNT\\(id_pelanggan\\)|COUNT\\(\\*\\)','metode','Itu menghitung pesanan. Orang yang memesan 5 kali terhitung 5 kali. Tambahkan `DISTINCT`.']],{q:'Berapa **produk berbeda** yang pernah terjual?',sol:'SELECT COUNT(DISTINCT id_produk) FROM item'}),
  sql('Tampilkan `id_pelanggan` dan banyak pesanannya, hanya untuk yang memesan **lebih dari 30 kali**.','SELECT id_pelanggan, COUNT(*) AS n FROM pesanan GROUP BY id_pelanggan HAVING COUNT(*) > 30','Syarat pada hasil hitungan memakai `HAVING`.',[['WHERE COUNT','syntax','`WHERE` bekerja sebelum pengelompokan, jadi belum mengenal `COUNT`. Pakai `HAVING`.'],['>= ?30','baca','"Lebih dari 30" tidak termasuk 30.']],{q:'Tampilkan `id_produk` dan banyak baris itemnya, hanya untuk yang muncul **lebih dari 250 kali**.',sol:'SELECT id_produk, COUNT(*) AS n FROM item GROUP BY id_produk HAVING COUNT(*) > 250'}),
  sql('Untuk pesanan **selesai** saja, berapa pesanan per `kanal`?',"SELECT kanal, COUNT(*) FROM pesanan WHERE status = 'selesai' GROUP BY kanal",'Syarat per baris memakai `WHERE`, sebelum `GROUP BY`.',[['GROUP BY kanal, status','pilih','Ini memecah per status. Saring statusnya dengan `WHERE`.']],{q:'Untuk pesanan lewat **Website** saja, berapa pesanan per `status`?',sol:"SELECT status, COUNT(*) FROM pesanan WHERE kanal = 'Website' GROUP BY status"})]},
{ m:3, h:3, judul:'Menghitung uang', ...D, sumber:[S.duckdb],
  pesan:'Berapa sebenarnya pendapatan kita? Bagian keuangan dan pemasaran memberi angka berbeda.',
  materi:[
  {j:'Hitungan per baris, lalu diringkas',t:'Nilai satu baris item adalah `jumlah * harga_satuan * (1 - diskon)`. Letakkan seluruhnya di dalam `SUM` supaya dihitung per baris dulu.',k:R`SELECT SUM(jumlah * harga_satuan) AS sebelum_diskon,
       SUM(jumlah * harga_satuan * (1 - diskon)) AS setelah_diskon
FROM item`,b:'Dua angka ini sama-sama disebut "pendapatan" oleh orang berbeda. Inilah sumber angka yang tidak cocok antar divisi.'},
  {j:'CASE WHEN membuat kelompok sendiri',t:'`CASE WHEN syarat THEN hasil ... ELSE hasil END` bekerja seperti `IF` bertingkat. Diperiksa dari atas, dan berhenti di syarat pertama yang benar.',k:R`SELECT CASE WHEN harga < 100000 THEN 'murah'
            WHEN harga < 300000 THEN 'sedang'
            ELSE 'mahal' END AS kelas,
       COUNT(*) AS n
FROM produk
GROUP BY kelas`},
  {j:'Menghitung persentase',t:'Rata-rata dari angka 0 dan 1 adalah proporsi. Pola yang berguna: `AVG(CASE WHEN syarat THEN 1.0 ELSE 0 END) * 100`.',k:R`SELECT AVG(CASE WHEN diskon > 0 THEN 1.0 ELSE 0 END) * 100 AS persen_berdiskon
FROM item`}],
  soal:[
  sql('Berapa **pendapatan setelah diskon** dari seluruh tabel `item`?',`SELECT SUM(${BERSIH}) FROM item`,'Tulis seluruh perkalian di dalam `SUM`.',[['SUM\\(jumlah\\) ?\\* ?SUM','metode','Mengalikan dua total tidak sama dengan menjumlahkan hasil kali tiap baris.'],['\\* ?diskon(?!\\))','metode','Mengalikan dengan `diskon` memberi besar potongannya. Yang dibayar adalah `1 - diskon`.']],{q:'Berapa **total potongan harga** (nilai diskon dalam rupiah) dari seluruh `item`?',sol:'SELECT SUM(jumlah * harga_satuan * diskon) FROM item'}),
  sql('Berapa **persen pesanan yang batal**?',"SELECT AVG(CASE WHEN status = 'batal' THEN 1.0 ELSE 0 END) * 100 FROM pesanan",'Ubah menjadi 1 dan 0, rata-ratakan, kali 100.',[['^(?!.*100)','satuan','Hasilmu masih proporsi. Yang diminta persen, jadi kalikan 100.']],{q:'Berapa **persen pesanan yang dikembalikan**?',sol:"SELECT AVG(CASE WHEN status = 'dikembalikan' THEN 1.0 ELSE 0 END) * 100 FROM pesanan"}),
  sql('Kelompokkan `item` menjadi `tanpa` (diskon 0) dan `diskon`, lalu hitung **banyak barisnya**. Tampilkan nama kelompok dan jumlah.',"SELECT CASE WHEN diskon = 0 THEN 'tanpa' ELSE 'diskon' END AS k, COUNT(*) FROM item GROUP BY k",'`CASE WHEN` lalu `GROUP BY` nama kolomnya.',[],{q:'Kelompokkan `ulasan` menjadi `buruk` (skor 1 atau 2) dan `lainnya`, lalu hitung banyak barisnya.',sol:"SELECT CASE WHEN skor <= 2 THEN 'buruk' ELSE 'lainnya' END AS k, COUNT(*) FROM ulasan GROUP BY k"}),
  tulis('Keuangan melaporkan pendapatan setelah diskon tanpa pesanan batal. Pemasaran memakai harga sebelum diskon dari semua pesanan. Apa saranmu ke Pak Bimo?',['Menjelaskan bahwa keduanya memakai definisi berbeda','Mengusulkan satu definisi resmi','Menyebut kapan angka lain boleh dipakai'],'Keduanya tidak salah hitung, definisinya berbeda. Tetapkan "pendapatan bersih" = setelah diskon tanpa pesanan batal sebagai angka resmi, dan beri nama lain untuk nilai sebelum diskon.')]},
{ m:3, h:4, judul:'Tanggal dan nilai kosong', ...D, sumber:[S.duckdb],
  pesan:'Penjualan bulanan kita naik atau turun? Dan apakah pengiriman makin lambat?',
  materi:[
  {j:'Mengelompokkan per bulan',t:"`date_trunc('month', tanggal)` mengubah semua tanggal menjadi awal bulannya. `extract(month FROM tanggal)` hanya mengambil nomor bulan, sehingga Januari dari tahun berbeda akan tercampur.",k:R`SELECT date_trunc('month', tgl_daftar) AS bulan, COUNT(*) AS pendaftar
FROM pelanggan
GROUP BY bulan
ORDER BY bulan
LIMIT 4`},
  {j:'Selisih tanggal',t:'Dua tanggal bisa langsung dikurangkan, dan hasilnya jumlah hari.',k:R`SELECT id_pesanan, tgl_tiba - tgl_pesan AS lama_hari
FROM pesanan
LIMIT 3`},
  {j:'NULL bukan nol',t:'`NULL` berarti tidak diketahui. Membandingkannya dengan `=` tidak pernah benar, jadi pakai `IS NULL` atau `IS NOT NULL`. `AVG` dan `SUM` mengabaikan `NULL`. `COALESCE(x, 0)` mengganti yang kosong.',k:R`SELECT status, COUNT(*) AS n
FROM pesanan
WHERE tgl_tiba IS NULL
GROUP BY status`,b:'Kosongnya mengikuti satu status saja, jadi ini informasi, bukan data hilang.'}],
  soal:[
  sql('Berapa **pesanan per bulan**? Tampilkan bulan (awal bulan) dan jumlahnya, urut dari bulan pertama.',"SELECT date_trunc('month', tgl_pesan) AS bulan, COUNT(*) FROM pesanan GROUP BY bulan ORDER BY bulan",'`date_trunc`, kelompokkan, urutkan.',[],{q:'Berapa **pesanan batal per bulan**? Tampilkan awal bulan dan jumlahnya, urut.',sol:"SELECT date_trunc('month', tgl_pesan) AS bulan, COUNT(*) FROM pesanan WHERE status = 'batal' GROUP BY bulan ORDER BY bulan"},{urut:1}),
  sql('Berapa **rata-rata lama kirim** (hari) dari semua pesanan yang sudah tiba?','SELECT AVG(tgl_tiba - tgl_pesan) FROM pesanan WHERE tgl_tiba IS NOT NULL','Kurangkan dua tanggal di dalam `AVG`.',[['tgl_pesan - tgl_tiba','metode','Terbalik, hasilnya negatif. Tanggal yang lebih akhir ditulis dulu.'],['COALESCE','metode','Mengganti kosong dengan nol menurunkan rata-rata secara palsu.']],{q:'Berapa **lama kirim terlama** (hari)?',sol:'SELECT MAX(tgl_tiba - tgl_pesan) FROM pesanan'}),
  sql('Berapa pesanan yang **belum punya tanggal tiba**?','SELECT COUNT(*) FROM pesanan WHERE tgl_tiba IS NULL','Ingat cara membandingkan dengan NULL.',[['= ?NULL','syntax','`= NULL` tidak pernah bernilai benar. Pakai `IS NULL`.']],{q:'Berapa pesanan yang **sudah punya tanggal tiba**?',sol:'SELECT COUNT(*) FROM pesanan WHERE tgl_tiba IS NOT NULL'}),
  pil('Bulan terakhir, Oktober 2026, tampak turun. Data berakhir pada 27 Oktober. Kesimpulan yang tepat?',['Penjualan sedang turun','Bulannya belum lengkap, jadi bandingkan rata-rata per hari','Hapus Oktober tanpa disebut','Datanya rusak'],1,'Bulan yang tidak lengkap selalu tampak turun.',['Belum tentu, harinya lebih sedikit.',null,'Boleh dikeluarkan, asalkan ditulis alasannya.','Datanya baik, hanya berhenti sebelum akhir bulan.'])]},
{ m:4, h:1, judul:'Menyambung dua tabel', ...D, sumber:[S.join],
  pesan:'Kategori mana yang paling menghasilkan? Tapi kategori ada di tabel produk, sedangkan penjualan ada di tabel item.',
  materi:[
  {j:'JOIN lewat kunci',t:'`JOIN` memasangkan baris yang kuncinya sama. Beri nama pendek pada tabel (alias) supaya jelas kolomnya dari mana: `item i JOIN produk p ON i.id_produk = p.id_produk`.',k:R`SELECT i.id_pesanan, p.nama_produk, i.jumlah
FROM item i
JOIN produk p ON i.id_produk = p.id_produk
LIMIT 4`,b:'Kalau `ON` terlupa, setiap baris dipasangkan dengan semua baris tabel lain. Hasilnya meledak.'},
  {j:'Gabungkan, lalu kelompokkan',t:'Setelah tersambung, kolom dari kedua tabel bisa dipakai bersama di `SELECT`, `WHERE`, dan `GROUP BY`.',k:R`SELECT p.kategori, SUM(i.jumlah) AS barang
FROM item i
JOIN produk p ON i.id_produk = p.id_produk
GROUP BY p.kategori`}],
  soal:[
  sql('Berapa **pendapatan setelah diskon per kategori**? Tampilkan kategori dan nilainya, terbesar dulu.',`SELECT p.kategori, SUM(i.jumlah*i.harga_satuan*(1-i.diskon)) AS n FROM item i JOIN produk p ON i.id_produk=p.id_produk GROUP BY p.kategori ORDER BY n DESC`,'Sambungkan `item` dengan `produk` lewat `id_produk`.',[['p\\.harga','pilih','Pakai `harga_satuan` di `item`, yaitu harga saat transaksi. Harga di `produk` bisa sudah berubah.']],{q:'Berapa **barang terjual per kategori**? Tampilkan kategori dan jumlahnya, terbanyak dulu.',sol:'SELECT p.kategori, SUM(i.jumlah) AS n FROM item i JOIN produk p ON i.id_produk=p.id_produk GROUP BY p.kategori ORDER BY n DESC'},{urut:1}),
  sql('Berapa **pesanan per kota pelanggan**? Tampilkan kota dan jumlahnya.','SELECT c.kota, COUNT(*) FROM pesanan o JOIN pelanggan c ON o.id_pelanggan=c.id_pelanggan GROUP BY c.kota','Kota ada di tabel `pelanggan`.',[['FROM pelanggan(?!.*JOIN)','pilih','Itu menghitung pelanggan, bukan pesanan. Sambungkan dengan tabel `pesanan`.']],{q:'Berapa **rata-rata skor ulasan per kanal**? Tampilkan kanal dan rata-ratanya.',sol:'SELECT o.kanal, AVG(u.skor) FROM ulasan u JOIN pesanan o ON u.id_pesanan=o.id_pesanan GROUP BY o.kanal'}),
  sql('Apa **5 produk dengan barang terjual terbanyak**? Tampilkan `nama_produk` dan total jumlah.','SELECT p.nama_produk, SUM(i.jumlah) AS n FROM item i JOIN produk p ON i.id_produk=p.id_produk GROUP BY p.nama_produk ORDER BY n DESC LIMIT 5','Join, kelompokkan per nama, urutkan, batasi.',[['COUNT\\(','metode','`COUNT` menghitung baris item. Satu baris bisa berisi beberapa barang, jadi jumlahkan kolom `jumlah`.']],{q:'Apa **3 produk dengan pendapatan setelah diskon tertinggi**? Tampilkan `nama_produk` dan nilainya.',sol:'SELECT p.nama_produk, SUM(i.jumlah*i.harga_satuan*(1-i.diskon)) AS n FROM item i JOIN produk p ON i.id_produk=p.id_produk GROUP BY p.nama_produk ORDER BY n DESC LIMIT 3'},{urut:1}),
  pil('Tabel `item` punya 4.196 baris. Setelah `JOIN produk` lewat `id_produk`, jumlah barisnya tetap 4.196. Kenapa?',['Kebetulan','`id_produk` unik di tabel `produk`, jadi tiap item hanya mendapat satu pasangan','JOIN tidak pernah menambah baris','Ada baris yang hilang'],1,'Banyak ke satu tidak menambah baris. Yang menambah adalah saat kunci berulang di tabel yang disambungkan.',['Ini bisa diperkirakan dari kuncinya.',null,'Bisa bertambah kalau kuncinya berulang.','Kalau hilang, jumlahnya akan berkurang.'])]},
{ m:4, h:2, judul:'Yang tidak punya pasangan', ...D, sumber:[S.join],
  pesan:'Aku mau mengirim promo ke pelanggan yang sudah daftar tetapi belum pernah belanja. Ada berapa orang?',
  materi:[
  {j:'INNER dan LEFT JOIN',t:'`JOIN` biasa membuang baris tanpa pasangan. `LEFT JOIN` mempertahankan semua baris tabel **kiri**, dan kolom dari tabel kanan diisi `NULL` kalau tidak ada pasangannya.',k:R`SELECT p.nama_produk, i.id_pesanan
FROM produk p
LEFT JOIN item i ON p.id_produk = i.id_produk
WHERE p.id_produk >= 24
LIMIT 5`,b:'Produk tanpa penjualan muncul dengan `id_pesanan` kosong.'},
  {j:'Pola mencari yang tidak ada',t:'Gabungkan dengan `LEFT JOIN`, lalu simpan hanya baris yang kunci kanannya `IS NULL`.\n\nUntuk menghitung dengan nol, pakai `COUNT(kolom_kanan)`, bukan `COUNT(*)`, karena barisnya tetap ada satu.'}],
  soal:[
  sql('Tampilkan `nama_produk` yang **belum pernah terjual**.','SELECT p.nama_produk FROM produk p LEFT JOIN item i ON p.id_produk=i.id_produk WHERE i.id_produk IS NULL','LEFT JOIN dari `produk`, lalu `IS NULL`.',[['^(?!.*LEFT).*JOIN','pilih','`JOIN` biasa membuang produk tanpa penjualan, padahal itu yang dicari.']],{q:'Tampilkan `nama` pelanggan yang **belum pernah memesan** dan tinggal di **Bandung**.',sol:"SELECT c.nama FROM pelanggan c LEFT JOIN pesanan o ON c.id_pelanggan=o.id_pelanggan WHERE o.id_pesanan IS NULL AND c.kota='Bandung'"}),
  sql('**Berapa pelanggan** yang belum pernah memesan?','SELECT COUNT(*) FROM pelanggan c LEFT JOIN pesanan o ON c.id_pelanggan=o.id_pelanggan WHERE o.id_pesanan IS NULL','Pola yang sama, lalu dihitung.',[],{q:'**Berapa pesanan selesai** yang tidak punya ulasan?',sol:"SELECT COUNT(*) FROM pesanan o LEFT JOIN ulasan u ON o.id_pesanan=u.id_pesanan WHERE u.id_pesanan IS NULL AND o.status='selesai'"}),
  sql('Untuk **semua kota**, tampilkan kota dan banyak pelanggan yang **pernah memesan** (hitung orang, bukan pesanan).','SELECT c.kota, COUNT(DISTINCT o.id_pelanggan) FROM pelanggan c LEFT JOIN pesanan o ON c.id_pelanggan=o.id_pelanggan GROUP BY c.kota','`COUNT(DISTINCT o.id_pelanggan)` mengabaikan yang kosong.',[['COUNT\\(DISTINCT c\\.','pilih','Itu menghitung semua pelanggan. Ambil id dari tabel `pesanan`, yang kosong kalau belum pernah memesan.'],['COUNT\\(\\*\\)','metode','`COUNT(*)` menghitung pesanan, dan orang tanpa pesanan tetap terhitung satu.']],{q:'Untuk **semua kategori**, tampilkan kategori dan banyak produk yang **pernah terjual**.',sol:'SELECT p.kategori, COUNT(DISTINCT i.id_produk) FROM produk p LEFT JOIN item i ON p.id_produk=i.id_produk GROUP BY p.kategori'}),
  pil("`LEFT JOIN pesanan o ... WHERE o.status = 'selesai'` ternyata membuang pelanggan tanpa pesanan. Kenapa?",['LEFT JOIN rusak','Statusnya `NULL` untuk mereka, sehingga tidak lolos `WHERE`','Harus memakai RIGHT JOIN','Datanya ganda'],1,"Pindahkan syaratnya ke `ON`: `ON c.id = o.id AND o.status = 'selesai'`.",['Yang membuang adalah `WHERE`, bukan join-nya.',null,'Masalahnya tetap sama.','Tidak terkait duplikat.'])]},
{ m:4, h:3, judul:'Jebakan baris ganda', ...D, sumber:[S.join],
  pesan:'Kemarin aku menjumlahkan sendiri dan pendapatannya melonjak. Kok bisa berbeda jauh dari angkamu?',
  materi:[
  {j:'Satu ke banyak menggandakan',t:'Satu pesanan bisa punya 3 item. Kalau `pesanan` disambung ke `item`, baris pesanan itu muncul 3 kali. Menghitung `COUNT(*)` atau rata-rata skor setelahnya memberi bobot lebih pada pesanan besar.',k:R`SELECT COUNT(*) AS baris, COUNT(DISTINCT o.id_pesanan) AS pesanan
FROM pesanan o
JOIN item i ON o.id_pesanan = i.id_pesanan`,b:'Bandingkan dua angka ini setiap kali selesai menyambung tabel.'},
  {j:'Ringkas dulu dengan CTE',t:'`WITH nama AS (SELECT ...)` membuat tabel sementara yang bisa dipakai di kueri utama. Ringkas `item` menjadi satu baris per pesanan dulu, baru sambungkan.',k:R`WITH nilai AS (
  SELECT id_pesanan, SUM(jumlah * harga_satuan * (1 - diskon)) AS total
  FROM item
  GROUP BY id_pesanan
)
SELECT AVG(total) AS rata_per_pesanan
FROM nilai`,b:'Kueri panjang menjadi mudah dibaca karena tiap langkah punya nama.'}],
  soal:[
  sql('Berapa **rata-rata nilai per pesanan** (setelah diskon) untuk tiap `kanal`? Tampilkan kanal dan rata-ratanya.','WITH n AS (SELECT id_pesanan, SUM(jumlah*harga_satuan*(1-diskon)) t FROM item GROUP BY id_pesanan) SELECT o.kanal, AVG(n.t) FROM pesanan o JOIN n ON o.id_pesanan=n.id_pesanan GROUP BY o.kanal','Ringkas `item` per pesanan dulu, lalu sambungkan.',[['AVG\\(.*harga_satuan','metode','Ini rata-rata per **baris item**, bukan per pesanan. Jumlahkan per pesanan dulu.']],{q:'Berapa **rata-rata banyak barang per pesanan** untuk tiap `status`? Tampilkan status dan rata-ratanya.',sol:'WITH n AS (SELECT id_pesanan, SUM(jumlah) t FROM item GROUP BY id_pesanan) SELECT o.status, AVG(n.t) FROM pesanan o JOIN n ON o.id_pesanan=n.id_pesanan GROUP BY o.status'}),
  sql('Berapa **pesanan yang memuat produk kategori Dapur**? Hitung tiap pesanan sekali.',"SELECT COUNT(DISTINCT i.id_pesanan) FROM item i JOIN produk p ON i.id_produk=p.id_produk WHERE p.kategori='Dapur'",'Satu pesanan bisa memuat dua produk Dapur.',[['COUNT\\(\\*\\)|COUNT\\(i','metode','Pesanan dengan dua produk Dapur terhitung dua kali. Pakai `COUNT(DISTINCT ...)`.']],{q:'Berapa **pelanggan** yang pernah membeli produk kategori **Furnitur**?',sol:"SELECT COUNT(DISTINCT o.id_pelanggan) FROM item i JOIN produk p ON i.id_produk=p.id_produk JOIN pesanan o ON o.id_pesanan=i.id_pesanan WHERE p.kategori='Furnitur'"}),
  sql('Dengan CTE, cari berapa **pesanan yang nilainya (setelah diskon) di atas 1.000.000**.','WITH n AS (SELECT id_pesanan, SUM(jumlah*harga_satuan*(1-diskon)) t FROM item GROUP BY id_pesanan) SELECT COUNT(*) FROM n WHERE t > 1000000','CTE berisi total per pesanan, kueri utama menyaring dan menghitung.',[['WHERE .*harga_satuan.*> ?1000000','pilih','Itu menyaring per baris item. Nilai pesanan adalah jumlah semua itemnya.']],{q:'Berapa **pelanggan** yang total belanjanya (setelah diskon) di atas **20.000.000**?',sol:'WITH n AS (SELECT o.id_pelanggan, SUM(i.jumlah*i.harga_satuan*(1-i.diskon)) t FROM item i JOIN pesanan o ON o.id_pesanan=i.id_pesanan GROUP BY o.id_pelanggan) SELECT COUNT(*) FROM n WHERE t > 20000000'}),
  tulis('Jelaskan ke Pak Bimo, tanpa istilah teknis, kenapa angkanya melonjak saat tabel digabung.',['Memakai perumpamaan atau contoh kecil','Menyebut pesanan terhitung lebih dari sekali','Menyebut cara mencegahnya'],'Bayangkan nota berisi 3 barang difotokopi 3 kali, lalu total notanya dijumlahkan dari semua fotokopi. Kita hitung total per nota dulu, baru digabung.')]},
{ m:4, h:4, judul:'Tiga tabel atau lebih', ...D, sumber:[S.join],
  pesan:'Tolong cek: di kota mana furnitur paling laku? Aku mau membuka gudang kecil di sana.',
  materi:[
  {j:'Menyambung berantai',t:'Tambahkan `JOIN` satu per satu dan cek jumlah barisnya tiap kali. Mulai dari tabel yang **satu barisnya paling rinci**, di sini `item`, lalu sambungkan ke tabel penjelasnya.',k:R`SELECT c.kota, p.kategori, i.jumlah
FROM item i
JOIN pesanan o ON o.id_pesanan = i.id_pesanan
JOIN pelanggan c ON c.id_pelanggan = o.id_pelanggan
JOIN produk p ON p.id_produk = i.id_produk
LIMIT 4`},
  {j:'Urutan kerja SQL',t:'Ditulis: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY. Dikerjakan: **FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY**. Karena itu nama baru dari `SELECT` belum dikenal oleh `WHERE`.'}],
  soal:[
  sql('**Pendapatan furnitur (setelah diskon) per kota** untuk pesanan **selesai**, terbesar dulu. Tampilkan kota dan nilainya.',"SELECT c.kota, SUM(i.jumlah*i.harga_satuan*(1-i.diskon)) AS n FROM item i JOIN pesanan o ON o.id_pesanan=i.id_pesanan JOIN pelanggan c ON c.id_pelanggan=o.id_pelanggan JOIN produk p ON p.id_produk=i.id_produk WHERE p.kategori='Furnitur' AND o.status='selesai' GROUP BY c.kota ORDER BY n DESC",'Empat tabel, dua syarat, satu pengelompokan.',[["^(?!.*selesai)",'pilih','Pesanan batal dan dikembalikan ikut terhitung. Tambahkan syarat status.']],{q:'**Barang Tekstil terjual per kanal** untuk pesanan **selesai**, terbanyak dulu.',sol:"SELECT o.kanal, SUM(i.jumlah) AS n FROM item i JOIN pesanan o ON o.id_pesanan=i.id_pesanan JOIN produk p ON p.id_produk=i.id_produk WHERE p.kategori='Tekstil' AND o.status='selesai' GROUP BY o.kanal ORDER BY n DESC"},{urut:1}),
  sql('Rata-rata **skor ulasan per kota**, hanya kota dengan **minimal 150 ulasan**. Tampilkan kota dan rata-ratanya.','SELECT c.kota, AVG(u.skor) FROM ulasan u JOIN pesanan o ON o.id_pesanan=u.id_pesanan JOIN pelanggan c ON c.id_pelanggan=o.id_pelanggan GROUP BY c.kota HAVING COUNT(*)>=150','Batas banyaknya ulasan memakai `HAVING`.',[['> ?150','baca','"Minimal 150" termasuk 150, jadi `>=`.']],{q:'Rata-rata **skor per kategori produk**, hanya kategori dengan **minimal 200 baris**. Tampilkan kategori dan rata-ratanya.',sol:'SELECT p.kategori, AVG(u.skor) FROM ulasan u JOIN item i ON i.id_pesanan=u.id_pesanan JOIN produk p ON p.id_produk=i.id_produk GROUP BY p.kategori HAVING COUNT(*)>=200'}),
  kasus('Bagian kueri mana yang dipakai?',['WHERE','HAVING','GROUP BY','ORDER BY'],[['Hanya pesanan bulan Juni',0,'Menyaring baris.'],['Hanya kota dengan lebih dari 100 pesanan',1,'Menyaring hasil hitungan.'],['Satu baris untuk tiap kategori',2,'Mengelompokkan.'],['Yang terbesar di atas',3,'Mengurutkan.']]),
  tulis('Beri rekomendasi lokasi gudang ke Pak Bimo berdasarkan hasilmu, lengkap dengan satu risiko.',['Menyebut kota dan angkanya','Menghubungkan ke keputusan gudang','Menyebut risiko atau data yang kurang'],'Sebutkan kota teratas dan selisihnya dengan posisi kedua. Risikonya: data baru 10 bulan dan belum memuat ongkos sewa gudang.')]},
{ m:5, h:1, judul:'Peringkat dengan window', ...D, sumber:[S.window],
  pesan:'Aku butuh produk terlaris di **tiap** kategori, bukan terlaris keseluruhan.',
  materi:[
  {j:'Window function tidak menciutkan baris',t:'`GROUP BY` mengubah banyak baris menjadi satu. Window function menghitung dari banyak baris tetapi **setiap baris tetap ada**. Tandanya kata `OVER`.\n\n`PARTITION BY` membagi kelompok, dan `ORDER BY` di dalam `OVER` menentukan urutannya.',k:R`SELECT nama_produk, kategori, harga,
       RANK() OVER (PARTITION BY kategori ORDER BY harga DESC) AS peringkat
FROM produk
LIMIT 6`,b:'Peringkat dimulai lagi dari 1 di tiap kategori.'},
  {j:'ROW_NUMBER, RANK, DENSE_RANK',t:'Untuk nilai yang sama: `ROW_NUMBER` tetap memberi nomor berbeda, `RANK` memberi nomor sama lalu melompat, dan `DENSE_RANK` memberi nomor sama tanpa melompat.'},
  {j:'Menyaring peringkat',t:'`WHERE` tidak bisa memakai window function karena dikerjakan lebih awal. Bungkus dengan CTE, atau pakai `QUALIFY` di DuckDB.',k:R`SELECT nama_produk, kategori, harga
FROM produk
QUALIFY RANK() OVER (PARTITION BY kategori ORDER BY harga DESC) = 1`}],
  soal:[
  sql('Tampilkan **produk termurah di tiap kategori**: `kategori`, `nama_produk`, `harga`.','SELECT kategori, nama_produk, harga FROM produk QUALIFY RANK() OVER (PARTITION BY kategori ORDER BY harga)=1','Peringkat 1 dengan harga menaik.',[['DESC','urut','`DESC` memberi yang termahal.'],['GROUP BY','metode','`MIN` dengan `GROUP BY` memberi harganya, tetapi tidak menjamin nama produknya cocok.']],{q:'Tampilkan **produk termahal kedua** di tiap kategori: `kategori`, `nama_produk`, `harga`.',sol:'SELECT kategori, nama_produk, harga FROM produk QUALIFY ROW_NUMBER() OVER (PARTITION BY kategori ORDER BY harga DESC)=2'}),
  sql('Produk dengan **barang terjual terbanyak di tiap kategori**: `kategori`, `nama_produk`, total jumlah.','WITH t AS (SELECT p.kategori, p.nama_produk, SUM(i.jumlah) n FROM item i JOIN produk p ON p.id_produk=i.id_produk GROUP BY 1,2) SELECT * FROM t QUALIFY RANK() OVER (PARTITION BY kategori ORDER BY n DESC)=1','Hitung total per produk di CTE, lalu beri peringkat.',[['LIMIT 1','pilih','`LIMIT 1` hanya memberi satu produk untuk seluruh toko.']],{q:'**Dua kota dengan pesanan terbanyak di tiap kanal**: `kanal`, `kota`, jumlah pesanan.',sol:'WITH t AS (SELECT o.kanal, c.kota, COUNT(*) n FROM pesanan o JOIN pelanggan c ON c.id_pelanggan=o.id_pelanggan GROUP BY 1,2) SELECT * FROM t QUALIFY RANK() OVER (PARTITION BY kanal ORDER BY n DESC)<=2'}),
  sql('Tampilkan pesanan **pertama** tiap pelanggan: `id_pelanggan`, `id_pesanan`. Pakai `id_pesanan` terkecil.','SELECT id_pelanggan, id_pesanan FROM pesanan QUALIFY ROW_NUMBER() OVER (PARTITION BY id_pelanggan ORDER BY id_pesanan)=1','Kelompoknya pelanggan, urutannya id pesanan.',[],{q:'Tampilkan pesanan **terakhir** tiap pelanggan: `id_pelanggan`, `id_pesanan` terbesar.',sol:'SELECT id_pelanggan, id_pesanan FROM pesanan QUALIFY ROW_NUMBER() OVER (PARTITION BY id_pelanggan ORDER BY id_pesanan DESC)=1'}),
  pil('Dua produk sama-sama terjual 100 dan menjadi yang terbanyak. Fungsi mana yang menampilkan keduanya saat disaring `= 1`?',['ROW_NUMBER','RANK','Tidak ada','LIMIT 1'],1,'`RANK` memberi nomor 1 pada keduanya. `ROW_NUMBER` memilih salah satu secara sembarang.',['Hanya salah satu yang mendapat 1.',null,'`RANK` dan `DENSE_RANK` bisa.','Hanya memberi satu baris.'])]},
{ m:5, h:2, judul:'Tren dan total berjalan', ...D, sumber:[S.window],
  pesan:'Bulan ini naik berapa persen dari bulan lalu? Direksi selalu menanyakan itu.',
  materi:[
  {j:'LAG melihat baris sebelumnya',t:'`LAG(kolom) OVER (ORDER BY waktu)` mengambil nilai dari baris sebelumnya. Baris pertama hasilnya `NULL` karena tidak ada pendahulunya. `LEAD` melihat baris berikutnya.',k:R`WITH b AS (
  SELECT date_trunc('month', tgl_daftar) AS bulan, COUNT(*) AS n
  FROM pelanggan GROUP BY 1
)
SELECT bulan, n, LAG(n) OVER (ORDER BY bulan) AS bulan_lalu
FROM b ORDER BY bulan LIMIT 4`,b:'Pertumbuhan = (n − bulan_lalu) ÷ bulan_lalu × 100.'},
  {j:'Total berjalan',t:'`SUM(x) OVER (ORDER BY waktu)` menjumlahkan dari awal sampai baris itu. Untuk rata-rata bergerak 3 bulan, tambahkan `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`.',k:R`WITH b AS (
  SELECT date_trunc('month', tgl_pesan) AS bulan, COUNT(*) AS n
  FROM pesanan GROUP BY 1
)
SELECT bulan, n, SUM(n) OVER (ORDER BY bulan) AS kumulatif
FROM b ORDER BY bulan LIMIT 4`},
  {j:'Porsi dari total',t:'`SUM(x) OVER ()` dengan kurung kosong memberi total seluruhnya di setiap baris, berguna untuk menghitung persen.'}],
  soal:[
  sql('Tampilkan `bulan`, jumlah pesanan, dan **total berjalan** pesanan, urut per bulan.',"WITH b AS (SELECT date_trunc('month',tgl_pesan) bulan, COUNT(*) n FROM pesanan GROUP BY 1) SELECT bulan, n, SUM(n) OVER (ORDER BY bulan) FROM b ORDER BY bulan",'`SUM(n) OVER (ORDER BY bulan)`.',[['OVER ?\\(\\)','metode','Tanpa `ORDER BY` di dalam `OVER`, semua baris mendapat total keseluruhan.']],{q:'Tampilkan `bulan`, jumlah pelanggan mendaftar, dan **total berjalannya**, urut per bulan.',sol:"WITH b AS (SELECT date_trunc('month',tgl_daftar) bulan, COUNT(*) n FROM pelanggan GROUP BY 1) SELECT bulan, n, SUM(n) OVER (ORDER BY bulan) FROM b ORDER BY bulan"},{urut:1}),
  sql('Tampilkan `bulan` dan **persen perubahan** jumlah pesanan dari bulan sebelumnya, urut per bulan. Bulan pertama kosong.',"WITH b AS (SELECT date_trunc('month',tgl_pesan) bulan, COUNT(*) n FROM pesanan GROUP BY 1) SELECT bulan, (n-LAG(n) OVER (ORDER BY bulan))*100.0/LAG(n) OVER (ORDER BY bulan) FROM b ORDER BY bulan",'(sekarang − lalu) × 100.0 ÷ lalu.',[['/ ?n ','metode','Pembaginya harus bulan **sebelumnya**, bukan bulan sekarang.'],['LEAD','pilih','`LEAD` melihat bulan berikutnya.']],{q:'Tampilkan `bulan` dan **selisih** jumlah pesanan dari bulan sebelumnya, urut per bulan.',sol:"WITH b AS (SELECT date_trunc('month',tgl_pesan) bulan, COUNT(*) n FROM pesanan GROUP BY 1) SELECT bulan, n-LAG(n) OVER (ORDER BY bulan) FROM b ORDER BY bulan"},{urut:1}),
  sql('Tampilkan `kategori` dan **persen pendapatannya** (setelah diskon) dari total semua kategori.','WITH t AS (SELECT p.kategori, SUM(i.jumlah*i.harga_satuan*(1-i.diskon)) n FROM item i JOIN produk p ON p.id_produk=i.id_produk GROUP BY 1) SELECT kategori, n*100.0/SUM(n) OVER () FROM t','Bagi dengan `SUM(n) OVER ()`.',[],{q:'Tampilkan `kota` dan **persen pesanannya** dari total semua pesanan.',sol:'WITH t AS (SELECT c.kota, COUNT(*) n FROM pesanan o JOIN pelanggan c ON c.id_pelanggan=o.id_pelanggan GROUP BY 1) SELECT kota, n*100.0/SUM(n) OVER () FROM t'}),
  pil('Bulan pertama toko punya 10 pesanan, bulan kedua 30. Cara melapor yang paling jujur?',['Naik 200%','Naik dari 10 menjadi 30 pesanan (200%)','Melonjak tajam','Naik 20%'],1,'Persentase dari angka dasar yang kecil terdengar besar. Sertakan angka aslinya.',['Benar, tetapi pembaca tidak tahu dasarnya hanya 10.',null,'Tidak ada angkanya.','Itu selisih pesanan, bukan persen.'])]},
{ m:5, h:3, judul:'Kebiasaan pelanggan', ...D, sumber:[S.window],
  pesan:'Apakah pelanggan kita kembali lagi? Iklan mencari orang baru mahal sekali.',
  materi:[
  {j:'Pembeli berulang',t:'Hitung pesanan per pelanggan di CTE, lalu ringkas hasilnya. Pembagi yang dipakai menentukan artinya: dari **semua pelanggan** atau dari **yang pernah membeli**.',k:R`WITH n AS (
  SELECT id_pelanggan, COUNT(*) AS kali FROM pesanan GROUP BY 1
)
SELECT kali, COUNT(*) AS orang
FROM n GROUP BY kali ORDER BY kali LIMIT 5`},
  {j:'RFM sederhana',t:'**Recency**: kapan terakhir membeli. **Frequency**: berapa kali. **Monetary**: berapa rupiah. Tiga angka ini cukup untuk memilih siapa yang dihubungi lebih dulu.',k:R`SELECT id_pelanggan, MAX(tgl_pesan) AS terakhir, COUNT(*) AS kali
FROM pesanan
GROUP BY id_pelanggan
ORDER BY kali DESC LIMIT 3`},
  {j:'Pelanggan utama',t:'Pendapatan sering terkumpul pada sedikit orang. `NTILE(5)` membagi pelanggan menjadi 5 kelompok sama besar menurut urutan, sehingga porsi kelompok teratas bisa dihitung.'}],
  soal:[
  sql('Dari pelanggan yang **pernah memesan**, berapa **persen** yang memesan **lebih dari sekali**?','WITH n AS (SELECT id_pelanggan, COUNT(*) k FROM pesanan GROUP BY 1) SELECT AVG(CASE WHEN k>1 THEN 1.0 ELSE 0 END)*100 FROM n','CTE berisi banyak pesanan per orang.',[['FROM pelanggan','pilih','Pembagimu semua pelanggan, termasuk yang belum pernah memesan.']],{q:'Dari pelanggan yang pernah memesan, berapa **persen** yang memesan **minimal 5 kali**?',sol:'WITH n AS (SELECT id_pelanggan, COUNT(*) k FROM pesanan GROUP BY 1) SELECT AVG(CASE WHEN k>=5 THEN 1.0 ELSE 0 END)*100 FROM n'}),
  sql('Berapa pelanggan yang pesanan **terakhirnya sebelum 2026-08-01**? Mereka calon untuk dihubungi lagi.',"WITH n AS (SELECT id_pelanggan, MAX(tgl_pesan) t FROM pesanan GROUP BY 1) SELECT COUNT(*) FROM n WHERE t < '2026-08-01'",'`MAX(tgl_pesan)` per orang, lalu saring.',[["FROM pesanan WHERE tgl_pesan <",'pilih','Itu menghitung orang yang pernah memesan sebelum Agustus, walaupun mereka memesan lagi setelahnya.']],{q:'Berapa pelanggan yang pesanan **pertamanya mulai 2026-06-01**?',sol:"WITH n AS (SELECT id_pelanggan, MIN(tgl_pesan) t FROM pesanan GROUP BY 1) SELECT COUNT(*) FROM n WHERE t >= '2026-06-01'"}),
  sql('Berapa **persen pendapatan** (setelah diskon) yang berasal dari **20% pelanggan teratas**? Pakai `NTILE(5)`.','WITH n AS (SELECT o.id_pelanggan, SUM(i.jumlah*i.harga_satuan*(1-i.diskon)) t FROM item i JOIN pesanan o ON o.id_pesanan=i.id_pesanan GROUP BY 1), k AS (SELECT t, NTILE(5) OVER (ORDER BY t DESC) g FROM n) SELECT SUM(CASE WHEN g=1 THEN t ELSE 0 END)*100/SUM(t) FROM k','Kelompok 1 adalah 20% teratas kalau diurutkan menurun.',[['ORDER BY t\\)','urut','Tanpa `DESC`, kelompok 1 adalah pelanggan dengan belanja terkecil.']],{q:'Berapa **persen pesanan** yang berasal dari **10% pelanggan tersering**? Pakai `NTILE(10)`.',sol:'WITH n AS (SELECT id_pelanggan, COUNT(*) t FROM pesanan GROUP BY 1), k AS (SELECT t, NTILE(10) OVER (ORDER BY t DESC) g FROM n) SELECT SUM(CASE WHEN g=1 THEN t ELSE 0 END)*100.0/SUM(t) FROM k'}),
  tulis('Beri dua saran ke Pak Bimo untuk membuat pelanggan kembali, berdasarkan angkamu.',['Memakai angka dari kueri','Menyebut kelompok pelanggan yang spesifik','Bisa diukur hasilnya'],'Pola: "Hubungi sekian pelanggan yang tidak membeli sejak Agustus dengan voucher kecil. Ukur berapa persen yang kembali dalam 30 hari."')]},
{ m:5, h:4, judul:'Kueri yang bisa dipercaya', ...D, sumber:[S.duckdb, S.window],
  pesan:'Laporan ini akan dipakai tiap minggu oleh orang lain. Tolong buat yang rapi dan bisa diperiksa.',
  materi:[
  {j:'Memeriksa kualitas data',t:'Sebelum percaya pada angka, uji dugaanmu: apakah kuncinya unik, apakah ada nilai yang tidak masuk akal, dan apakah semua baris punya pasangan.',k:R`SELECT COUNT(*) AS baris, COUNT(DISTINCT id_pesanan) AS unik,
       MIN(tgl_pesan) AS awal, MAX(tgl_pesan) AS akhir
FROM pesanan`,b:'Kalau `baris` dan `unik` sama, id-nya aman dipakai sebagai kunci.'},
  {j:'Menulis untuk orang lain',t:'Satu CTE untuk satu langkah, beri nama sesuai isinya, dan tulis komentar `--` pada keputusan yang tidak jelas alasannya. Hindari `SELECT *` di laporan akhir.',k:R`-- Pendapatan bersih: setelah diskon, tanpa pesanan batal
WITH pesanan_sah AS (
  SELECT * FROM pesanan WHERE status <> 'batal'
)
SELECT COUNT(*) AS pesanan_sah FROM pesanan_sah`}],
  soal:[
  sql('Buktikan bahwa tidak ada pengiriman yang tiba **sebelum** dipesan: hitung barisnya.','SELECT COUNT(*) FROM pesanan WHERE tgl_tiba < tgl_pesan','Bandingkan dua kolom tanggal.',[],{q:'Hitung baris `item` yang `harga_satuan`-nya **berbeda** dari harga di tabel `produk`.',sol:'SELECT COUNT(*) FROM item i JOIN produk p ON p.id_produk=i.id_produk WHERE i.harga_satuan<>p.harga'}),
  sql('**Laporan bulanan**: `bulan`, pesanan sah (status bukan batal), dan pendapatan setelah diskon dari pesanan sah. Urut per bulan.',"SELECT date_trunc('month',o.tgl_pesan) bulan, COUNT(DISTINCT o.id_pesanan), SUM(i.jumlah*i.harga_satuan*(1-i.diskon)) FROM pesanan o JOIN item i ON i.id_pesanan=o.id_pesanan WHERE o.status<>'batal' GROUP BY 1 ORDER BY 1",'Hati-hati: setelah join, hitung pesanan dengan `DISTINCT`.',[['COUNT\\(\\*\\)','metode','Setelah disambung ke `item`, `COUNT(*)` menghitung baris item. Pakai `COUNT(DISTINCT o.id_pesanan)`.']],{q:'**Laporan per kanal**: `kanal`, pesanan sah (bukan batal), dan pendapatan setelah diskon dari pesanan sah.',sol:"SELECT o.kanal, COUNT(DISTINCT o.id_pesanan), SUM(i.jumlah*i.harga_satuan*(1-i.diskon)) FROM pesanan o JOIN item i ON i.id_pesanan=o.id_pesanan WHERE o.status<>'batal' GROUP BY 1"},{urut:1}),
  kasus('Angka dua laporan berbeda. Periksa apa dulu?',['Definisi','Periode','Baris ganda','Filter'],[['Pendapatan A sebelum diskon, B sesudah',0,'Istilahnya sama, artinya berbeda.'],['A sampai 31 Oktober, B sampai 27 Oktober',1,'Batas waktunya tidak sama.'],['Total A tiga kali lipat setelah ditambah tabel item',2,'Baris berlipat karena join.'],['B hanya kanal Aplikasi',3,'Cakupannya berbeda.']]),
  tulis('Tulis catatan singkat untuk laporan mingguanmu: definisi pendapatan, yang tidak dihitung, dan cara memeriksanya.',['Definisi jelas','Menyebut yang dikecualikan','Ada satu cara memeriksa'],'Pendapatan = jumlah × harga saat transaksi × (1 − diskon). Pesanan batal tidak dihitung. Cek: jumlah pesanan di laporan harus sama dengan COUNT(DISTINCT id_pesanan) berstatus bukan batal.')]}
];
