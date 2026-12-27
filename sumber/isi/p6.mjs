import { py, pil, kasus, tulis, ketik, isian, R, S } from './alat.mjs';
import { lama } from './lama.mjs';
const J = { alat:'py', data:['penjualan_toko.csv'], siap:R`df = pd.read_csv("penjualan_toko.csv", parse_dates=["tgl_pesan"])`, catat:'`df`: penjualan toko Pak Bimo, satu baris satu produk dalam satu pesanan.' };
const TB = { alat:'luar', app:'Tableau Public', data:['penjualan_toko.csv'], unduh:['penjualan_toko.csv'], catat:'Dikerjakan di Tableau Public (browser atau aplikasi), lalu hasilnya diisi di sini. Data ini tiruan, jadi aman dipublikasikan.' };
const PB = { alat:'luar', app:'Power BI Desktop', data:['penjualan_toko.csv','toko'], unduh:['toko/pelanggan.csv','toko/produk.csv','toko/pesanan.csv','toko/item.csv'], catat:'Dikerjakan di Power BI Desktop (Windows), lalu hasilnya diisi di sini. Tanpa Windows, kamu tetap bisa menjawab bagian konsep dan DAX.' };
export default [
lama(8,{ m:12, h:1, sumber:[S.dasbor], pesan:'Pak Bimo: aku ingin layar yang kubuka tiap pagi. Tapi sebelum itu, ajari timku memilih grafik yang benar.' }),
lama(9,{ m:12, h:2, sumber:[S.dasbor], pesan:'Laporan lama kami penuh grafik, tetapi rapatnya malah berdebat soal artinya. Apa yang salah?' }),
{ m:12, h:3, judul:'Menyederhanakan grafik', ...J, sumber:[S.dasbor],
  pesan:'Grafiknya benar, tetapi mataku lelah. Bisa dibuat langsung terlihat intinya?',
  materi:[
  {j:'Buang yang tidak membantu',t:'Garis bantu tebal, bingkai, legenda untuk satu seri, dan warna berbeda tanpa arti hanya menambah beban. Untuk tiap elemen, tanya: kalau dihapus, apakah ada informasi yang hilang?'},
  {j:'Warna untuk menunjuk',t:'Pakai satu warna netral untuk semua, lalu **satu warna kuat** untuk yang ingin ditunjuk. Jangan mengandalkan merah dan hijau saja, karena sebagian orang sulit membedakannya.',k:R`s = df.groupby("kategori")["penjualan"].sum().sort_values() / 1e6
warna = ["#c9c9d6"] * 4 + ["#e8457c"]
ax = s.plot(kind="barh", color=warna)
ax.set_title("Furnitur menyumbang lebih dari separuh penjualan")
ax.set_xlabel("Juta rupiah")
plt.show()`},
  {j:'Beri catatan di tempatnya',t:'`ax.annotate("teks", xy=(x, y))` menaruh keterangan tepat di titiknya, dan `ax.text` menulis di posisi tertentu. Pembaca tidak perlu bolak-balik ke legenda.',k:R`b = df.groupby(df["tgl_pesan"].dt.month)["id_pesanan"].nunique()
ax = b.plot(marker="o")
ax.set_ylim(0)
ax.annotate("data hanya sampai 27 Okt", xy=(10, b[10]), xytext=(6.2, 60), arrowprops={"arrowstyle": "->"})
ax.set_xlabel("Bulan")
plt.show()`}],
  soal:[
  py('Buat **batang mendatar** penjualan per `kota`, diurutkan, dengan **tepat satu batang berwarna berbeda** dan judul minimal 4 kata.','s = df.groupby("kota")["penjualan"].sum().sort_values()\n\nplt.show()','s=df.groupby("kota")["penjualan"].sum().sort_values()\ns.plot(kind="barh",color=["#ccccdd"]*6+["#e8457c"])\nplt.title("Satu kota memimpin penjualan toko")','`color=` menerima daftar warna, satu per batang.',[],{q:'Buat batang mendatar **banyak baris per kanal**, diurutkan, satu batang berwarna berbeda, judul minimal 4 kata.',s:'s = df["kanal"].value_counts().sort_values()\n\nplt.show()',sol:'s=df["kanal"].value_counts().sort_values()\ns.plot(kind="barh",color=["#ccccdd"]*2+["#e8457c"])\nplt.title("Aplikasi paling banyak dipakai pembeli")'},{cek:R`ax = plt.gcf().axes
assert ax and ax[0].patches, "Belum ada batang yang tergambar."
p = ax[0].patches
w = [b.get_width() for b in p]
assert w == sorted(w) or w == sorted(w, reverse=True), "Urutkan batangnya menurut nilai."
from collections import Counter
c = Counter(tuple(b.get_facecolor()) for b in p)
assert len(c) == 2 and min(c.values()) == 1, "Pakai satu warna netral, dan satu warna lain untuk tepat satu batang."
assert len(ax[0].get_title().split()) >= 4, "Tulis judul berupa temuan, minimal 4 kata."`}),
  kasus('Dipertahankan atau dibuang?',['Pertahankan','Buang'],[['Legenda untuk grafik satu garis',1,'Judul sudah menjelaskan.'],['Satuan di sumbu',0,'Tanpa satuan, angka tidak bermakna.'],['Efek 3D pada batang',1,'Membuat panjang batang sulit dibaca.'],['Catatan pada titik yang janggal',0,'Menjawab pertanyaan yang pasti muncul.'],['Enam warna untuk enam batang sejenis',1,'Warnanya tidak membawa arti.']]),
  pil('Grafik mana yang paling cocok untuk membandingkan penjualan 26 produk?',['Pie chart 26 potong','Batang mendatar diurutkan, tampilkan 10 teratas','26 garis dalam satu grafik','Batang tegak dengan nama miring'],1,'Nama panjang terbaca mendatar, dan pembaca biasanya hanya butuh yang teratas.',['Potongan sekecil itu tidak bisa dibandingkan.',null,'Garisnya akan kusut.','Nama miring melelahkan dibaca.']),
  tulis('Ambil satu grafik yang pernah kamu buat atau lihat. Tulis tiga perbaikan yang akan kamu lakukan dan alasannya.',['Tiga perbaikan konkret','Tiap perbaikan punya alasan'],'Contoh: "Legenda kuhapus dan nama seri kutulis di ujung garis, supaya pembaca tidak bolak-balik."')]},
{ m:12, h:4, judul:'Memilih angka yang layak dipantau', ...J, sumber:[S.dasbor],
  pesan:'Semua orang mengusulkan angka untuk dasbor. Sekarang ada 40. Mana yang penting?',
  materi:[
  {j:'KPI yang berguna',t:'Sebuah KPI layak dipantau kalau: ada **keputusan** yang berubah karenanya, ada **pemiliknya**, dan ada **pembandingnya** (target atau periode lalu). Kalau tidak, itu hanya hiasan.'},
  {j:'Mendahului dan mengikuti',t:'**Indikator hasil** seperti penjualan memberi tahu yang sudah terjadi. **Indikator awal** seperti kunjungan atau keterlambatan kirim memberi waktu untuk bertindak. Dasbor yang baik memuat keduanya.'},
  {j:'Pohon metrik',t:'Penjualan = pesanan × nilai per pesanan. Memecah angka seperti ini menunjukkan **dari mana** perubahan berasal.',k:R`g = df.groupby(df["tgl_pesan"].dt.month).agg(penjualan=("penjualan", "sum"), pesanan=("id_pesanan", "nunique"))
g["per_pesanan"] = (g["penjualan"] / g["pesanan"]).round()
g.head(4)`}],
  soal:[
  py('Hitung **rata-rata nilai per pesanan** (total penjualan ÷ pesanan unik).','hasil = ','hasil=df["penjualan"].sum()/df["id_pesanan"].nunique()','Satu pesanan bisa berisi beberapa baris.',[['penjualan"\\]\\.mean','metode','Itu rata-rata per baris produk, bukan per pesanan.'],['len\\(df','metode','`len(df)` menghitung baris produk. Hitung pesanan unik.']],{q:'Hitung **rata-rata banyak barang per pesanan**.',s:'hasil = ',sol:'hasil=df["jumlah"].sum()/df["id_pesanan"].nunique()'}),
  py('Penjualan September dibanding Agustus: berapa **persen** perubahannya?','hasil = ','b=df.groupby(df["tgl_pesan"].dt.month)["penjualan"].sum()\nhasil=(b[9]/b[8]-1)*100','Bulan 9 dibagi bulan 8, kurangi 1.',[['b\\[8\\] ?/ ?b\\[9\\]','metode','Terbalik. Pembaginya bulan yang lebih awal.']],{q:'Pesanan **unik** September dibanding Agustus: berapa **persen** perubahannya?',s:'hasil = ',sol:'b=df.groupby(df["tgl_pesan"].dt.month)["id_pesanan"].nunique()\nhasil=(b[9]/b[8]-1)*100'}),
  kasus('Layak menjadi KPI di dasbor harian Pak Bimo?',['Ya','Tidak'],[['Persen pesanan telat minggu ini, dibanding target 5%',0,'Ada tindakan dan ada pembanding.'],['Jumlah pengikut media sosial sejak awal berdiri',1,'Hampir selalu naik, tidak mengubah keputusan harian.'],['Nilai per pesanan, dibanding bulan lalu',0,'Mengarahkan promo bundel.'],['Total produk di katalog',1,'Jarang berubah.']]),
  tulis('Pilih 4 KPI untuk Pak Bimo. Untuk masing-masing tulis: definisi, pembanding, dan keputusan yang bergantung padanya.',['Empat KPI','Ada definisi dan pembanding','Ada keputusan untuk tiap KPI'],'Contoh satu: "Persen dikembalikan = pesanan dikembalikan ÷ pesanan sah. Pembanding: rata-rata 3 bulan. Kalau naik, cek produk dan pengemasannya."')]},
{ m:13, h:1, judul:'Tableau: lembar pertama', ...TB, sumber:[S.tabpub, S.dasbor],
  pesan:'Direksi memakai Tableau. Unduh datanya, buat akun Tableau Public, dan kenalan dulu dengan layarnya.',
  materi:[
  {j:'Menyambungkan data',t:'Buka Tableau Public, pilih **Create** lalu unggah `penjualan_toko.csv`. Di halaman **Data Source**, cek tipe tiap kolom: `tgl_pesan` harus bergambar kalender. Lalu buka **Sheet 1**.\n\nYang kamu simpan di Tableau Public bisa dilihat semua orang. Jangan mengunggah data rahasia.'},
  {j:'Dimensi, ukuran, biru, hijau',t:'**Dimension** adalah kelompok, **Measure** adalah angka yang diringkas. Field **biru** (discrete) membuat judul kolom, field **hijau** (continuous) membuat sumbu.\n\nTarik `kategori` ke Rows dan `penjualan` ke Columns: langsung menjadi batang dengan `SUM(penjualan)`.'},
  {j:'Mengubah ringkasan',t:'Klik kanan pil → **Measure** → pilih Sum, Average, Count, atau **Count (Distinct)**. Karena satu pesanan punya beberapa baris, banyaknya pesanan harus dihitung dengan Count (Distinct) pada `id_pesanan`.'}],
  soal:[
  isian('Tarik `penjualan` ke Text. Berapa **total penjualan** seluruh data? (boleh dibulatkan ke juta, misalnya 1.575)','round(df.penjualan.sum()/1e6)','Total ada di satu angka saat tidak ada pemecahan.',{tol:.002,satuan:'juta rupiah'}),
  isian('Berapa **pesanan unik** di data ini?','df.id_pesanan.nunique()','Count (Distinct) pada `id_pesanan`.',{salah:[['len(df)','metode','Itu banyaknya baris. Ubah menjadi Count (Distinct).']]}),
  isian('Kategori dengan penjualan **terkecil**?','df.groupby("kategori").penjualan.sum().idxmin()','Urutkan batangnya.',{teks:1}),
  pil('`id_pesanan` masuk sebagai Measure dan menampilkan SUM. Apa yang dilakukan?',['Biarkan saja','Ubah menjadi Dimension, atau hitung dengan Count (Distinct)','Hapus kolomnya','Ubah menjadi tanggal'],1,'Nomor pesanan adalah penanda, bukan jumlah.',['Jumlah nomor pesanan tidak bermakna.',null,'Kolom ini dibutuhkan untuk menghitung pesanan.','Bukan tanggal.'])]},
{ m:13, h:2, judul:'Tableau: kolom hitung dan LOD', ...TB, sumber:[S.dasbor],
  pesan:'Aku butuh persen pengembalian dan nilai per pesanan. Kolomnya tidak ada di data.',
  materi:[
  {j:'Calculated field',t:'**Analysis → Create Calculated Field**. Hitungan per baris ditulis biasa. Hitungan rasio harus memakai agregasi di kedua sisi: `SUM([penjualan]) / COUNTD([id_pesanan])`.\n\nJangan merata-ratakan rasio yang sudah dihitung per baris.'},
  {j:'Rasio dengan syarat',t:'Persen pesanan dikembalikan: `COUNTD(IF [status] = "dikembalikan" THEN [id_pesanan] END) / COUNTD([id_pesanan])`. `IF` tanpa `ELSE` menghasilkan kosong, dan `COUNTD` mengabaikan yang kosong.'},
  {j:'LOD: menghitung di tingkat lain',t:'`{ FIXED [id_pesanan] : SUM([penjualan]) }` menghitung nilai **per pesanan** apa pun yang sedang ditampilkan. Setelah itu bisa dirata-ratakan per kota.'}],
  soal:[
  ketik('Tulis calculated field untuk **nilai per pesanan**: total `[penjualan]` dibagi pesanan unik `[id_pesanan]`.',['SUM([penjualan])/COUNTD([id_pesanan])'],'`SUM(...) / COUNTD(...)`.','Agregasi di kedua sisi membuat rasionya benar di setiap tingkat.',[['COUNT\\(\\[','metode','`COUNT` menghitung baris. Pakai `COUNTD` untuk pesanan unik.'],['^AVG','metode','`AVG` merata-ratakan baris produk, bukan pesanan.']]),
  isian('Berapa **nilai per pesanan** di **Bandung**? (rupiah, boleh dibulatkan ke ribuan)','(lambda d: d.penjualan.sum()/d.id_pesanan.nunique())(df[df.kota=="Bandung"])','Kota ke Rows, calculated field ke Text.',{tol:.004}),
  isian('Berapa **persen pesanan dikembalikan** untuk kanal **Website**? (dalam persen, 1 desimal)','(lambda d: d[d.status=="dikembalikan"].id_pesanan.nunique()/d.id_pesanan.nunique()*100)(df[df.kanal=="Website"])','Pakai rasio dengan `COUNTD` dan `IF`.',{tol:.02,satuan:'%'}),
  ketik('Tulis ekspresi LOD: total `[penjualan]` untuk tiap `[id_pesanan]`.',['{FIXED [id_pesanan]:SUM([penjualan])}'],'`{ FIXED [dimensi] : agregasi }`.','LOD FIXED mengabaikan dimensi yang sedang ditampilkan.')]},
{ m:13, h:3, judul:'Tableau: merakit dasbor', ...TB, sumber:[S.dasbor],
  pesan:'Sekarang satukan. Aku membukanya di laptop saat sarapan, waktuku satu menit.',
  materi:[
  {j:'Rancang di kertas dulu',t:'Tentukan **tujuan dan pembacanya**, lalu gambar kotaknya. Letakkan tampilan terpenting di **kiri atas**, karena dari sanalah orang mulai membaca. Batasi **dua atau tiga** tampilan, dan rancang di ukuran layar yang benar-benar dipakai.'},
  {j:'Filter dan aksi',t:'Tampilkan filter seperlunya. Dengan **Dashboard → Actions → Filter**, mengeklik satu batang akan menyaring grafik lain. Beri petunjuk singkat supaya pengguna tahu grafiknya bisa diklik.'},
  {j:'Memeriksa sebelum dibagikan',t:'Cocokkan totalnya dengan sumber lain, misalnya hasil SQL minggu lalu. Coba semua pilihan filter, dan minta satu orang membacanya tanpa penjelasan darimu.'}],
  soal:[
  isian('Dengan filter `status = selesai`, berapa **penjualan September 2026**? (juta rupiah, 1 desimal)','df[(df.status=="selesai")&(df.tgl_pesan.str.startswith("2026-09"))].penjualan.sum()/1e6','Filter status, lalu bulan.',{tol:.004,satuan:'juta rupiah'}),
  isian('Dengan filter `status = selesai`, **kota** mana yang penjualannya terbesar?','df[df.status=="selesai"].groupby("kota").penjualan.sum().idxmax()','Batang per kota, urutkan.',{teks:1}),
  pil('Dasbormu berisi 9 grafik dan 6 filter. Pak Bimo bingung. Perbaikan pertama?',['Perkecil semua grafik','Sisakan 2 sampai 3 tampilan yang menjawab pertanyaan utamanya','Tambah halaman petunjuk','Ganti warna latar'],1,'Tampilan yang terlalu banyak membuat gambaran besarnya hilang.',['Menjadi lebih sulit dibaca.',null,'Dasbor yang butuh buku petunjuk belum selesai.','Tidak menyelesaikan masalahnya.']),
  tulis('Tempel tautan dasbor Tableau Public-mu, lalu tulis satu kalimat: keputusan apa yang bisa diambil Pak Bimo dari sana.',['Ada tautan','Keputusannya spesifik'],'"Pak Bimo bisa melihat kota mana yang turun minggu ini dan langsung menghubungi pengelolanya."')]},
{ m:13, h:4, judul:'Tableau: cerita dan umpan balik', ...TB, sumber:[S.dasbor, S.tabpub],
  pesan:'Dua direktur sudah melihat dasbormu dan bertanya hal yang berbeda. Bisa disesuaikan?',
  materi:[
  {j:'Menerima masukan',t:'Pisahkan masukan menjadi tiga: **salah** (angka keliru, perbaiki sekarang), **kurang** (pertanyaan yang belum terjawab), dan **selera** (warna, posisi). Tanyakan "keputusan apa yang ingin diambil?" sebelum menambah grafik.'},
  {j:'Story points',t:'**Story** di Tableau menyusun beberapa tampilan menjadi urutan. Cocok untuk presentasi: masalah → penyebab → saran. Tiap titik diberi kalimat temuan.'}],
  soal:[
  kasus('Masukan ini termasuk apa?',['Salah','Kurang','Selera'],[['"Total ini berbeda dari laporan keuangan"',0,'Cek definisi dan filternya dulu.'],['"Aku ingin tahu per kanal"',1,'Pertanyaan yang belum terjawab.'],['"Birunya kurang tua"',2,'Boleh, tetapi bukan prioritas.'],['"Bulan Oktober kok anjlok?"',1,'Tambahkan catatan bahwa datanya belum lengkap.']]),
  isian('Direktur bertanya: dari penjualan **Furnitur**, berapa **persen** yang lewat **Marketplace**? (1 desimal)','(lambda d: d[d.kanal=="Marketplace"].penjualan.sum()/d.penjualan.sum()*100)(df[df.kategori=="Furnitur"])','Filter kategori, lalu persen dari total.',{tol:.01,satuan:'%'}),
  tulis('Susun Story tiga titik untuk direksi. Tulis satu kalimat temuan untuk tiap titik.',['Tiga titik berurutan','Tiap titik berupa kalimat temuan','Berakhir pada saran'],'1. Furnitur menopang lebih dari separuh penjualan. 2. Sebagian besar datang dari dua kanal. 3. Uji gratis ongkir furnitur di kanal ketiga selama dua minggu.')]},
{ m:14, h:1, judul:'Power BI: memuat dan merapikan', ...PB, sumber:[S.pbi],
  pesan:'Kantor cabang memakai Power BI, bukan Tableau. Datanya masih terpisah dalam empat file.',
  materi:[
  {j:'Memuat dengan Power Query',t:'**Home → Get data → Text/CSV**, lalu pilih **Transform Data**, bukan Load. Di Power Query, setiap langkah tercatat di **Applied Steps** dan akan diulang otomatis saat data diperbarui.\n\nCek tipe kolom: `diskon` harus desimal. Kalau angkanya aneh, periksa pengaturan **Locale**, karena titik dan koma desimal bisa tertukar.'},
  {j:'Langkah yang sering dipakai',t:'**Remove Duplicates**, **Replace Values**, **Split Column**, **Merge Queries** (seperti JOIN), dan **Append Queries** (menumpuk baris). Kolom baru dibuat lewat **Add Column → Custom Column**.'}],
  soal:[
  isian('Muat `item.csv`. Berapa **baris** isinya?','len(item)','Lihat pojok kiri bawah, atau pakai Count rows.'),
  ketik('Di Power Query, tulis rumus Custom Column untuk **nilai baris**: `[jumlah]` × `[harga_satuan]` × (1 − `[diskon]`).',['[jumlah]*[harga_satuan]*(1-[diskon])'],'Nama kolom diapit kurung siku.','Rumus ini sama dengan yang kamu tulis di SQL pada Proyek 2.',[['\\*\\[diskon\\]$','metode','Itu besar potongannya. Yang dibayar adalah `1 - [diskon]`.']]),
  kasus('Langkah Power Query mana?',['Merge','Append','Remove Duplicates','Replace Values'],[['Menambahkan kategori dari tabel produk ke tabel item',0,'Seperti JOIN.'],['Menyatukan file Januari dan Februari yang kolomnya sama',1,'Menumpuk baris.'],['Mengubah "ugm" menjadi "UGM"',3,'Mengganti nilai.'],['Nota yang tercatat dua kali',2,'Membuang baris ganda.']])]},
{ m:14, h:2, judul:'Power BI: model bintang', ...PB, sumber:[S.bintang],
  pesan:'Kolegaku menggabungkan semuanya menjadi satu tabel raksasa. Katanya lebih mudah. Kamu setuju?',
  materi:[
  {j:'Tabel fakta dan tabel dimensi',t:'**Fakta** mencatat kejadian dan barisnya banyak, seperti `item`. **Dimensi** menjelaskan siapa, apa, dan kapan, seperti `produk` dan `pelanggan`; dipakai untuk menyaring dan mengelompokkan.\n\nSusunannya mirip bintang: fakta di tengah, dimensi di sekelilingnya.'},
  {j:'Hubungan satu ke banyak',t:'Di **Model view**, tarik `produk[id_produk]` ke `item[id_produk]`. Sisi "1" ada di dimensi, sisi "*" di fakta. Filter mengalir dari sisi 1 ke sisi banyak. Kalau muncul "many-to-many", biasanya ada kunci ganda di dimensinya.'},
  {j:'Tabel tanggal',t:'Buat satu tabel berisi semua tanggal tanpa bolong, lalu hubungkan ke tanggal pesanan. Fungsi waktu DAX membutuhkan ini.'}],
  soal:[
  kasus('Fakta atau dimensi?',['Fakta','Dimensi'],[['item',0,'Satu baris satu barang dalam pesanan, terus bertambah.'],['produk',1,'Menjelaskan barangnya.'],['pelanggan',1,'Menjelaskan pembelinya.'],['kalender',1,'Dipakai untuk menyaring waktu.'],['kunjungan situs per menit',0,'Mencatat kejadian.']]),
  isian('Setelah model tersambung, buat visual **jumlah barang per kategori**. Berapa untuk **Tekstil**?','item.merge(produk,on="id_produk").query("kategori==\'Tekstil\'").jumlah.sum()','`produk[kategori]` dan jumlah dari `item[jumlah]`.',{salah:[['item.jumlah.sum()','pilih','Kamu mendapat total semua kategori. Itu tanda hubungan antar tabelnya belum tersambung.']]}),
  pil('Visual menampilkan angka yang **sama** untuk semua kategori. Penyebab paling mungkin?',['Datanya memang sama','Tabel `produk` belum terhubung dengan `item`','DAX salah ketik','Terlalu banyak kategori'],1,'Tanpa hubungan, filter kategori tidak sampai ke tabel item.',['Hampir tidak mungkin persis sama.',null,'Belum tentu ada DAX di sana.','Jumlah kategori tidak berpengaruh.'])]},
{ m:14, h:3, judul:'Power BI: DAX', ...PB, sumber:[S.calculate, S.bintang],
  pesan:'Aku mau angka yang ikut berubah saat kotanya kuklik. Dan persen pengembalian di sebelahnya.',
  materi:[
  {j:'Measure dan calculated column',t:'**Measure** dihitung saat visual ditampilkan, mengikuti filter yang aktif, dan tidak disimpan. **Calculated column** dihitung per baris saat data dimuat, lalu disimpan. Untuk total dan rasio, pakai measure.'},
  {j:'SUMX menghitung per baris',t:'`SUMX(tabel, ekspresi)` menghitung ekspresi di tiap baris, lalu menjumlahkannya:\n\n`Penjualan = SUMX(item, item[jumlah] * item[harga_satuan] * (1 - item[diskon]))`'},
  {j:'CALCULATE mengubah filter',t:'`CALCULATE(ekspresi, filter)` menghitung ekspresi dengan filter tambahan. Kalau kolomnya sudah difilter, filter baru **menimpa** yang lama, kecuali dibungkus `KEEPFILTERS`.\n\n`DIVIDE(a, b)` lebih aman daripada `/` karena tidak error saat pembaginya nol.'}],
  soal:[
  ketik('Tulis ekspresi DAX (tanpa nama measure) untuk **penjualan setelah diskon** dari tabel `item`.',['SUMX(item,item[jumlah]*item[harga_satuan]*(1-item[diskon]))'],'`SUMX(tabel, hitungan per baris)`.','Hitungan dilakukan per baris, baru dijumlahkan.',[['^SUM\\(item\\[jumlah\\]\\)','metode','Mengalikan total dengan total memberi hasil yang salah. Hitung per baris dengan `SUMX`.'],['^SUM\\(','syntax','`SUM` hanya menerima satu kolom. Untuk ekspresi, pakai `SUMX`.']]),
  ketik('Dengan measure `[Penjualan]`, tulis ekspresi untuk penjualan kategori **Furnitur** saja (kolom `produk[kategori]`).',['CALCULATE([Penjualan],produk[kategori]="Furnitur")'],'`CALCULATE(measure, tabel[kolom] = "nilai")`.','Filter ini menimpa filter kategori yang sedang aktif di visual.'),
  ketik('Tulis ekspresi **persen Furnitur** dari `[Furnitur]` dan `[Penjualan]` yang aman dari pembagian nol.',['DIVIDE([Furnitur],[Penjualan])'],'Gunakan fungsi pembagian khusus.','`DIVIDE` memberi hasil kosong kalau pembaginya nol.',[['/','metode','Hasilnya benar, tetapi tidak aman saat pembaginya nol. Pakai `DIVIDE`.']]),
  isian('Berapa hasil **persen Furnitur** untuk seluruh data? (dalam persen, 1 desimal)','df[df.kategori=="Furnitur"].penjualan.sum()/df.penjualan.sum()*100','Tampilkan di Card.',{tol:.006,satuan:'%'})]},
{ m:14, h:4, judul:'Power BI: laporan dan dasbor', ...PB, sumber:[S.dasbor, S.calculate],
  pesan:'Terakhir: satu halaman laporan untuk rapat Senin, dan bandingkan dengan versi Tableau-mu.',
  materi:[
  {j:'Halaman laporan',t:'Baris atas: 3 atau 4 **Card** KPI. Tengah: grafik utama. Samping: **Slicer** bulan dan kota. Atur **Edit interactions** supaya klik tidak menyaring visual yang tidak perlu.'},
  {j:'Perbandingan waktu',t:'Dengan tabel tanggal yang terhubung: `CALCULATE([Penjualan], DATEADD(kalender[tanggal], -1, MONTH))` memberi bulan sebelumnya.'},
  {j:'Tableau atau Power BI',t:'Keduanya menjawab kebutuhan yang mirip. Pilihannya sering ditentukan oleh apa yang sudah dipakai kantornya. Yang berpindah bersamamu adalah kemampuan memilih angka, model data, dan rancangan halaman.'}],
  soal:[
  ketik('Tulis ekspresi penjualan **bulan sebelumnya** dari `[Penjualan]` dan `kalender[tanggal]`.',['CALCULATE([Penjualan],DATEADD(kalender[tanggal],-1,MONTH))','CALCULATE([Penjualan],PREVIOUSMONTH(kalender[tanggal]))'],'`CALCULATE` dan `DATEADD`.','Fungsi waktu membutuhkan tabel tanggal yang lengkap.'),
  isian('Berapa **penjualan Agustus 2026** untuk semua status? (juta rupiah, 1 desimal)','df[df.tgl_pesan.str.startswith("2026-08")].penjualan.sum()/1e6','Slicer bulan ke Agustus.',{tol:.004,satuan:'juta rupiah'}),
  tulis('Bandingkan pengalamanmu di Tableau dan Power BI: satu hal yang lebih mudah di masing-masing, dan mana yang kamu pilih untuk Pak Bimo.',['Satu kelebihan untuk masing-masing','Pilihan dengan alasan yang terkait kebutuhan Pak Bimo'],'"Membuat grafik lebih cepat di Tableau. Hubungan antar tabel dan jadwal pembaruan lebih rapi di Power BI. Karena kantornya sudah memakai Microsoft, aku sarankan Power BI."'),
  tulis('Tulis catatan serah terima dasbor: sumber data, cara memperbarui, definisi KPI, dan siapa yang dihubungi.',['Empat bagian lengkap','Definisi KPI jelas'],'Sumber: empat CSV dari sistem toko. Perbarui: ganti file, klik Refresh. Penjualan = setelah diskon, semua status kecuali disebut lain. Kontak: namamu.')]}
];
