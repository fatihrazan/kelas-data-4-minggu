import { py, pil, kasus, tulis, R, S } from './alat.mjs';
import { lama } from './lama.mjs';
const J = { alat:'py', data:['penjualan_toko.csv'], siap:R`df = pd.read_csv("penjualan_toko.csv", parse_dates=["tgl_pesan"])`, catat:'`df`: penjualan toko Pak Bimo, satu baris satu produk dalam satu pesanan.' };
export default [
lama(22,{ m:15, h:1, sumber:[S.merge], pesan:'Saatnya proyekmu sendiri. Klien barumu adalah marketplace Olist di Brasil, datanya nyata: sekitar 100.000 pesanan. Tentukan sendiri pertanyaannya.', olist:1 }),
{ m:15, h:2, judul:'Berpikir seperti pemilik bisnis', ...J, sumber:[S.openintro],
  pesan:'Pak Bimo: analis yang kusukai bukan yang grafiknya paling indah, tetapi yang paham dari mana uang datang dan pergi.',
  materi:[
  {j:'Dari penjualan ke laba',t:'**Laba kotor** = penjualan − modal barang. **Laba kontribusi** = laba kotor − biaya yang ikut naik per pesanan, misalnya kemasan, ongkir yang ditanggung, dan komisi. Baru setelah itu dikurangi biaya tetap seperti gaji dan sewa.',k:R`penjualan, margin, biaya_pesanan = 650000, 0.28, 45000
print("laba kotor:", penjualan * margin)
print("kontribusi:", penjualan * margin - biaya_pesanan)`},
  {j:'Biaya mendapat pelanggan',t:'**CAC** = biaya pemasaran ÷ pelanggan baru. **LTV** sederhana = laba kontribusi per pesanan × banyaknya pesanan selama menjadi pelanggan. Kalau LTV lebih kecil dari CAC, setiap pelanggan baru membuat rugi.'},
  {j:'Titik impas',t:'Banyaknya pesanan supaya tidak rugi = **biaya tetap ÷ laba kontribusi per pesanan**. Angka ini membuat target terasa nyata.'},
  {j:'Corong dan tempat bocornya',t:'Kunjungan → masuk keranjang → bayar → membeli lagi. Hitung persen lolos tiap tahap. Perbaiki tahap yang kebocorannya besar **dan** bisa diubah, bukan sekadar yang persentasenya terkecil.'}],
  soal:[
  py('Margin kotor 28%, biaya per pesanan Rp45.000. Hitung **laba kontribusi rata-rata per pesanan** dari `df`.','per_pesanan = \nhasil = ','hasil=df["penjualan"].sum()/df["id_pesanan"].nunique()*0.28-45000','Nilai per pesanan × margin − biaya.',[['df\\["penjualan"\\]\\.mean','metode','Itu rata-rata per baris produk. Hitung per pesanan dulu.']],{q:'Kalau margin turun menjadi **24%** dan biaya per pesanan tetap Rp45.000, berapa laba kontribusi per pesanan?',s:'hasil = ',sol:'hasil=df["penjualan"].sum()/df["id_pesanan"].nunique()*0.24-45000'}),
  py('Biaya tetap Rp25.000.000 per bulan. Dengan laba kontribusi Rp135.000 per pesanan, berapa **pesanan minimal** supaya impas? (bulatkan ke atas)','hasil = ','hasil=186','`int(np.ceil(...))`.',[['round\\(|// ','baca','185 pesanan belum menutup biaya. Bulatkan ke atas dengan `np.ceil`.']],{q:'Biaya tetap Rp18.000.000 dan laba kontribusi Rp75.000 per pesanan. Berapa pesanan minimal supaya impas?',s:'hasil = ',sol:'hasil=240'}),
  py('Iklan Rp12.000.000 mendatangkan 80 pelanggan baru. Tiap pelanggan rata-rata 3 pesanan dengan kontribusi Rp40.000. Berapa **untung atau rugi per pelanggan** (LTV − CAC)?','cac = \nltv = \nhasil = ','hasil=3*40000-12000000/80','CAC = 150.000.',[['cac ?- ?ltv','metode','Terbalik. Untung = LTV − CAC.']],{q:'Iklan Rp9.000.000 mendatangkan 100 pelanggan, 4 pesanan masing-masing, kontribusi Rp30.000. Berapa LTV − CAC?',s:'hasil = ',sol:'hasil=4*30000-90000'}),
  kasus('Corong: 10.000 kunjungan → 2.000 keranjang → 400 bayar → 60 beli lagi. Benar atau salah?',['Benar','Salah'],[['Persen dari keranjang ke bayar adalah 20%',0,'400 ÷ 2.000.'],['Konversi keseluruhan sampai bayar adalah 20%',1,'400 ÷ 10.000 = 4%.'],['Menggandakan kunjungan pasti menggandakan pembayaran',1,'Kunjungan tambahan bisa berkualitas lebih rendah.'],['15% pembeli membeli lagi',0,'60 ÷ 400.']])]},
lama(24,{ m:15, h:3, sumber:[S.groupby], pesan:'Klien Olist menunggu gambaran awal. Latih langkahnya di data mini ini, lalu terapkan ke data aslimu.', olist:1 }),
lama(25,{ m:15, h:4, sumber:[S.openintro, S.merge], pesan:'Sudah waktunya menjawab pertanyaan utama proyekmu. Satu pertanyaan, satu jawaban, dan periksa penjelasan lainnya.', olist:1 }),
{ m:16, h:1, judul:'Merancang cerita dari data', ...J, sumber:[S.dasbor],
  pesan:'Direksi Olist cuma punya sepuluh menit. Apa yang ingin mereka ingat besok pagi?',
  materi:[
  {j:'Satu pesan utama',t:'Tulis pesanmu dalam satu kalimat: **siapa** harus melakukan **apa**, **karena apa**. Kalau tidak muat satu kalimat, ceritanya belum siap. Semua grafik harus mendukung kalimat itu. Yang tidak mendukung dipindah ke lampiran.'},
  {j:'Situasi, masalah, jawaban',t:'**Situasi**: hal yang sudah disepakati semua orang. **Masalah**: yang berubah atau mengganggu. **Jawaban**: saranmu. Ditambah bukti dan langkah berikutnya, ini cukup untuk satu presentasi.'},
  {j:'Angka yang bisa dibayangkan',t:'"27% pesanan telat" lebih mudah diingat sebagai "lebih dari 1 dari 4 pesanan". Beri pembanding untuk angka besar, dan bulatkan.',k:R`telat = 0.27
print("sekitar 1 dari", round(1 / telat, 1), "pesanan")`}],
  soal:[
  kasus('Bagian cerita yang mana?',['Situasi','Masalah','Jawaban','Bukti'],[['"Penjualan furnitur menopang toko sejak awal tahun."',0,'Latar yang disepakati.'],['"Namun skor ulasan di Bandung turun."',1,'Hal yang mengganggu.'],['"Pindahkan stok kursi ke gudang yang lebih dekat."',2,'Saran.'],['"Pesanan yang tiba di atas 6 hari mendapat skor 1 poin lebih rendah."',3,'Angka pendukung.']]),
  pil('Mana pesan utama terbaik?',['Analisis data ulasan pelanggan 2026','Ada beberapa temuan menarik tentang pengiriman','Tim operasional sebaiknya memprioritaskan pengiriman ke dua kota, karena di sanalah keterlambatan paling menurunkan ulasan','Skor ulasan rata-rata 3,7'],2,'Ada pelaku, tindakan, dan alasannya.',['Ini judul topik.','Pembaca belum tahu harus melakukan apa.',null,'Angka tanpa arti dan tanpa tindakan.']),
  py('Buat kalimat persis `X dari 10 pesanan berasal dari Aplikasi`, dengan X dibulatkan dari data (pesanan unik).','p = \nhasil = f""','n=df.drop_duplicates("id_pesanan")["kanal"].value_counts(normalize=True)["Aplikasi"]\nhasil=f"{round(n*10)} dari 10 pesanan berasal dari Aplikasi"','Hitung proporsi pesanan unik, kali 10, bulatkan.',[],{q:'Buat kalimat persis `X dari 100 pesanan dibatalkan`, X dibulatkan dari data (pesanan unik).',s:'hasil = f""',sol:'n=(df.drop_duplicates("id_pesanan")["status"]=="batal").mean()\nhasil=f"{round(n*100)} dari 100 pesanan dibatalkan"'}),
  tulis('Tulis kerangka cerita proyek Olist-mu: pesan utama satu kalimat, situasi, masalah, jawaban, dan tiga bukti.',['Pesan utama satu kalimat dengan tindakan','Urutan situasi, masalah, jawaban','Tiga bukti dengan angka'],'Mulai dari pesan utama. Kalau pembaca hanya ingat satu kalimat, kalimat mana yang kamu inginkan?')]},
lama(26,{ m:16, h:2, sumber:[S.dasbor], pesan:'Kerangkanya sudah kuat. Sekarang buat halaman dan grafik utamanya.', olist:1 }),
lama(27,{ m:16, h:3, sumber:[S.dasbor], pesan:'Hari ini presentasi. Direksi akan bertanya, dan tidak semuanya ramah.', olist:1, tanya:[
  ['Kenapa kami harus percaya angka ini?','Sebutkan sumber, periode, dan satu pemeriksaan yang kamu lakukan.'],
  ['Bukankah ada penyebab lain?','Sebutkan satu penjelasan lain, dan apakah sudah kamu periksa.'],
  ['Berapa biaya saranmu, dan kapan balik modal?','Beri perkiraan dengan asumsi yang disebutkan, atau katakan data apa yang kurang.'],
  ['Kalau kami hanya bisa melakukan satu hal minggu ini, apa?','Satu tindakan, satu penanggung jawab, satu ukuran.'],
  ['Apa risiko terbesar kalau kamu salah?','Sebutkan dampaknya dan cara mengetahuinya lebih awal.']] }),
{ m:16, h:4, judul:'Portofolio yang dibaca orang', ...J, siap:'', data:[], sumber:[S.tabpub],
  pesan:'Selamat! Semua klienmu puas. Sekarang giliran calon pemberi kerja yang melihat hasilmu.',
  materi:[
  {j:'Studi kasus, bukan daftar alat',t:'Perekrut membaca cepat. Untuk tiap proyek tulis: **masalah** (1 kalimat), **yang kamu lakukan** (2 sampai 3 kalimat), **hasil** (angka atau keputusan), dan **yang kamu pelajari**. Alat disebut di akhir.'},
  {j:'README yang baik',t:'Isinya: judul berupa temuan, satu gambar utama, ringkasan, cara menjalankan, sumber data beserta lisensinya, dan batasan. Hapus sel percobaan dari notebook, lalu jalankan ulang dari atas.'},
  {j:'Jujur tentang prosesnya',t:'Sebutkan data tiruan sebagai latihan, dan sebutkan bantuan yang kamu pakai. Kamu akan ditanya detailnya saat wawancara, jadi tulis hanya yang bisa kamu jelaskan.'}],
  soal:[
  kasus('Perbaiki atau pertahankan kalimat portofolio ini?',['Pertahankan','Perbaiki'],[['"Menguasai Python, SQL, Excel, Tableau, dan Power BI."',1,'Tunjukkan lewat hasil, bukan daftar.'],['"Menemukan bahwa pesanan telat mendapat skor 1,5 poin lebih rendah, dan mengusulkan prioritas gudang."',0,'Ada temuan dan tindakan.'],['"Proyek latihan dengan data tiruan toko perlengkapan rumah."',0,'Jujur dan jelas.'],['"Menaikkan penjualan 200%." (padahal data latihan)',1,'Klaim yang tidak terjadi.']]),
  tulis('Tulis studi kasus proyek terbaikmu: masalah, yang dilakukan, hasil, dan pelajaran.',['Empat bagian lengkap','Ada angka','Dimulai dari masalah, bukan alat'],'"Manajer toko tidak tahu kategori mana yang menopang penjualan. Aku menyatukan lima tabel dengan SQL dan menemukan furnitur menyumbang lebih dari separuh. Aku belajar memeriksa baris ganda setelah JOIN."'),
  tulis('Tempel tautan portofoliomu (GitHub, Kaggle, atau Tableau Public), lalu tulis 3 pertanyaan wawancara yang mungkin muncul beserta jawabanmu.',['Ada tautan','Tiga pertanyaan','Jawabannya konkret'],'Contoh: "Kenapa memakai median?" → "Karena ada pesanan furnitur yang sangat besar, jadi rata-rata tidak mewakili pesanan biasa."')]}
];
