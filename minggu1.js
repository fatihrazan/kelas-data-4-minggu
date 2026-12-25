// Isi pelajaran. t: kode | pil (pilihan) | kasus (banyak soal, opsi sama) | tulis | manajer
const R = String.raw;
window.HARI = [];
const BERSIH = R`df = pd.read_csv("kedai_bersih.csv", parse_dates=["tanggal"])`;
const OMZET = BERSIH + R`
df["omzet"] = df["jumlah"] * df["harga"]`;
HARI.push(
{ n:1, judul:'Mengenal data', proyek:'Kedai kopi', data:['kedai.csv'], siap:R`df = pd.read_csv("kedai.csv")`,
  ingat:[['Impor pandas dengan nama pd','import pandas as pd'],['Baca file data.csv ke variabel df','df = pd.read_csv("data.csv")'],['Tampilkan 5 baris pertama df','df.head()|df.head(5)|df[:5]'],['Lihat jumlah baris dan kolom df','df.shape'],['Lihat tipe data dan jumlah isi tiap kolom','df.info()']],
  konsep:`Sebelum menghitung apa pun, jawab dulu: **satu baris mewakili apa?** Salah menjawab ini membuat semua hitungan sesudahnya salah.

Lalu periksa ukurannya (\`shape\`), tipe kolomnya (\`info\`), dan ringkasan angkanya (\`describe\`). Kolom angka yang terbaca sebagai teks (\`object\`) adalah tanda data perlu dibersihkan.`,
  contoh:R`print(df.shape)
df.info()
df.describe()`,
  soal:[
  {t:'pil',q:'Jalankan contoh di atas, lalu lihat `df.head()`. Satu baris mewakili apa?',o:['Satu pelanggan','Satu transaksi satu jenis produk','Satu hari penjualan','Satu cabang'],a:1,e:'Tiap baris punya `id`, produk, dan jumlahnya sendiri. Jadi menghitung baris berarti menghitung transaksi, bukan pelanggan atau gelas.'},
  {t:'kode',q:'Simpan **jumlah baris** `df` ke variabel `hasil`.',s:'hasil = ',sol:'hasil = df.shape[0]',h:'`df.shape` berisi dua angka: baris dan kolom. Ambil yang pertama.'},
  {t:'kode',q:'Berapa kali tiap metode pembayaran dipakai? Hitung isi kolom `bayar`.',s:'hasil = df["bayar"]',sol:'hasil = df["bayar"].value_counts()',h:'Ada satu perintah pada kolom yang menghitung kemunculan tiap nilai.'},
  {t:'pil',q:'Menurut `df.info()`, kolom mana yang seharusnya angka tetapi terbaca sebagai teks?',o:['jumlah','jam','harga','id'],a:2,e:'`harga` bertipe object karena sebagian isinya ditulis seperti `Rp18.000`. Kita bersihkan di hari 3.'},
  {t:'kode',q:'Ambil **nilai terbesar** di kolom `jumlah`. Apakah wajar untuk satu transaksi kopi?',s:'hasil = ',sol:'hasil = df["jumlah"].max()',h:'Pilih kolomnya dulu, lalu panggil perintah nilai maksimum.'},
  {t:'tulis',q:'Tulis 5 pertanyaan bisnis yang bisa dijawab data ini. Sebutkan juga keputusan apa yang terbantu oleh tiap pertanyaan.',r:'Lima pertanyaan spesifik yang bisa dijawab dari kolom tanggal, jam, cabang, produk, kategori, jumlah, harga, bayar; masing-masing terkait keputusan nyata. Pertanyaan tentang pelanggan atau keuntungan tidak bisa dijawab karena kolomnya tidak ada.',c:'Contoh: "Jam berapa cabang UGM paling ramai?" membantu menentukan jumlah barista per giliran.'}]},
{ n:2, judul:'Memilih baris dan kolom', proyek:'Kedai kopi', data:['kedai_bersih.csv'], siap:BERSIH,
  konsep:`Hampir semua pertanyaan bisnis dimulai dengan **menyaring**: cabang mana, jam berapa, produk apa.

Syarat di dalam \`df[...]\` menghasilkan daftar benar/salah, lalu pandas mengambil yang benar. Untuk dua syarat pakai \`&\` (dan) atau \`|\` (atau), dan beri kurung di tiap syarat.`,
  contoh:R`pagi = df[(df["jam"] < 10) & (df["cabang"] == "UGM")]
print(len(pagi))
pagi[["jam", "produk", "jumlah"]].head()`,
  soal:[
  {t:'kode',q:'Ambil semua transaksi dari cabang **Seturan**.',s:'hasil = df[ ]',sol:'hasil = df[df["cabang"]=="Seturan"]',h:'Bandingkan kolom `cabang` dengan teks "Seturan" memakai dua tanda sama dengan.'},
  {t:'kode',q:'Berapa transaksi dengan `jumlah` **lebih dari 2**? Jawab dengan satu angka.',s:'hasil = ',sol:'hasil = len(df[df["jumlah"]>2])',h:'Saring dulu, lalu hitung panjangnya dengan `len()`.'},
  {t:'kode',q:'Ambil transaksi **Latte** yang dibayar dengan **QRIS**.',s:'hasil = df[(  ) & (  )]',sol:'hasil = df[(df["produk"]=="Latte")&(df["bayar"]=="QRIS")]',h:'Dua syarat, masing-masing di dalam kurung, disambung dengan `&`.'},
  {t:'kode',q:'Buat kolom baru `omzet` di `df` (jumlah × harga), lalu simpan **total omzet** ke `hasil`.',s:'df["omzet"] = \nhasil = ',sol:'df["omzet"]=df["jumlah"]*df["harga"]\nhasil = df["omzet"].sum()',h:'Dua kolom bisa langsung dikalikan. Setelah itu jumlahkan kolom barunya.'},
  {t:'kode',q:'Ambil transaksi **setelah jam 18** (jam 19 ke atas) untuk kategori **Makanan**, hanya kolom `cabang`, `produk`, dan `jumlah`.',s:'hasil = ',sol:'hasil = df.loc[(df["jam"]>=19)&(df["kategori"]=="Makanan"),["cabang","produk","jumlah"]]',h:'`df.loc[syarat, daftar_kolom]` menyaring baris dan memilih kolom sekaligus.'},
  {t:'pil',q:'Kode `df[df["jam"] > 10 & df["jam"] < 14]` error. Penyebabnya?',o:['Kolom jam bertipe teks','Tiap syarat belum diberi kurung','Seharusnya memakai kata `and`','Tidak boleh dua syarat pada kolom yang sama'],a:1,e:'`&` dikerjakan lebih dulu daripada `>` dan `<`, jadi tanpa kurung Python salah mengelompokkan syaratnya.'}]},
{ n:3, judul:'Cleaning data', proyek:'Kedai kopi', data:['kedai.csv'], siap:R`df = pd.read_csv("kedai.csv")`,
  konsep:`Cleaning adalah serangkaian **keputusan**, bukan resep. Untuk tiap masalah, tanya: kenapa bisa terjadi, seberapa banyak, dan apa akibatnya kalau dibuang atau diisi?

Urutan yang aman: duplikat, penulisan teks, tipe data, nilai janggal, lalu nilai kosong. Catat alasan tiap keputusan.`,
  contoh:R`print(df["cabang"].unique())
print(df["harga"].unique())
df.isna().sum()`,
  soal:[
  {t:'kode',q:'Hitung **nilai kosong per kolom**.',s:'hasil = ',sol:'hasil = df.isna().sum()',h:'`isna()` menandai yang kosong, lalu jumlahkan.'},
  {t:'kode',q:'Buang baris yang **duplikat persis**.',s:'hasil = ',sol:'hasil = df.drop_duplicates()',h:'Ada satu perintah DataFrame khusus untuk ini.'},
  {t:'kode',q:'Rapikan `cabang`: buang spasi di tepi dan jadikan **huruf besar semua**. Simpan daftar nama uniknya ke `hasil`.',s:'rapi = df["cabang"]\nhasil = ',sol:'hasil = df["cabang"].str.strip().str.upper().unique()',h:'Perintah teks pada kolom diawali `.str`. Yang satu membuang spasi, yang satu mengubah ke huruf besar.'},
  {t:'kode',q:'Ubah `harga` menjadi **angka bulat**. Buang `Rp` dan titik ribuannya. Simpan kolom hasilnya.',s:'hasil = df["harga"]',sol:'hasil = df["harga"].str.replace("Rp","",regex=False).str.replace(".","",regex=False).astype(int)',h:'Pakai `.str.replace("Rp", "", regex=False)` dua kali untuk dua hal berbeda, lalu `.astype(int)`.'},
  {t:'kode',q:'Beberapa transaksi mencatat `jumlah` **100**, padahal normalnya 1 sampai 4. Hitung ada **berapa baris** seperti itu.',s:'hasil = ',sol:'hasil = (df["jumlah"]==100).sum()',h:'Perbandingan menghasilkan benar/salah. Menjumlahkannya berarti menghitung yang benar.'},
  {t:'pil',q:'Sekitar 45 nilai `jumlah` kosong dari sekitar 1.400 transaksi. Pilihan mana yang paling masuk akal?',o:['Isi dengan 0 supaya tidak kosong','Isi dengan median, lalu catat keputusan ini','Hapus kolom jumlah','Biarkan dan jangan disebut di laporan'],a:1,e:'Nol berarti tidak ada yang terjual, padahal transaksinya ada. Median (1) wajar dan tidak ditarik oleh angka 100. Yang penting keputusannya dicatat.'},
  {t:'tulis',q:'`bayar` kosong pada sekitar 90 baris. Apa yang kamu lakukan, dan kenapa? Sebutkan juga siapa yang akan kamu tanya.',r:'Pilihan masuk akal: beri label "Tidak tercatat" atau abaikan hanya untuk analisis pembayaran, tidak membuang transaksinya karena omzetnya sah. Menanyakan kasir/pemilik/sistem kasir. Ada alasan.',c:'Beri label "Tidak tercatat". Transaksinya tetap sah untuk menghitung omzet, jadi tidak dibuang. Tanya kasir apakah kosongnya terjadi di jam atau cabang tertentu.'}]},
{ n:4, judul:'Meringkas dengan groupby', proyek:'Kedai kopi', data:['kedai_bersih.csv'], siap:OMZET, catat:'Kolom `omzet` sudah dibuat.',
  konsep:`Kata **"per"** di pertanyaan bisnis hampir selalu berarti \`groupby\`. "Omzet per cabang" artinya: kelompokkan menurut cabang, ambil omzet, lalu jumlahkan.

Pilih ringkasannya dengan sadar: **sum** untuk besar total, **mean** untuk nilai per transaksi, **count** untuk seberapa sering.`,
  contoh:R`df.groupby("kategori")["omzet"].agg(["sum", "mean", "count"])`,
  soal:[
  {t:'kode',q:'Hitung **total omzet per cabang**.',s:'hasil = ',sol:'hasil = df.groupby("cabang")["omzet"].sum()',h:'Pola: `df.groupby(kelompok)[kolom].ringkasan()`.'},
  {t:'kode',q:'Hitung total omzet per **produk**, urut dari **terbesar**.',s:'hasil = ',urut:1,sol:'hasil = df.groupby("produk")["omzet"].sum().sort_values(ascending=False)',h:'Sambung hasil groupby dengan `sort_values`, lalu atur arahnya.'},
  {t:'kode',q:'Jam berapa **jumlah transaksi** paling banyak? Jawab dengan satu angka jam.',s:'hasil = ',sol:'hasil = df["jam"].value_counts().idxmax()',h:'Hitung kemunculan tiap jam, lalu cari label dengan nilai terbesar: `idxmax()`.'},
  {t:'kode',q:'Buat tabel total omzet dengan **baris = produk** dan **kolom = cabang**.',s:'hasil = df.pivot_table()',sol:'hasil = df.pivot_table(index="produk",columns="cabang",values="omzet",aggfunc="sum")',h:'Isi empat hal: `index`, `columns`, `values`, dan `aggfunc`.'},
  {t:'kode',q:'Hitung **rata-rata omzet per hari** untuk tiap cabang. Hati-hati: ini bukan rata-rata per transaksi.',s:'harian = \nhasil = ',sol:'h = df.groupby(["cabang","tanggal"])["omzet"].sum()\nhasil = h.groupby("cabang").mean()',h:'Dua langkah: jumlahkan per cabang dan tanggal dulu, lalu ambil rata-ratanya per cabang.'},
  {t:'pil',q:'Cabang A: total 10 juta dari 500 transaksi. Cabang B: total 8 juta dari 200 transaksi. Kesimpulan yang tepat?',o:['A lebih baik dalam segala hal','B menjual lebih mahal per transaksi, A lebih ramai','B lebih ramai','Datanya tidak bisa dibandingkan'],a:1,e:'A sekitar 20 ribu per transaksi, B 40 ribu. Total dan rata-rata menjawab pertanyaan yang berbeda.'}]},
{ n:5, judul:'Histogram dan boxplot', proyek:'Kedai kopi', ringan:1, data:['kedai_bersih.csv'], siap:OMZET, catat:'Kolom `omzet` sudah dibuat.',
  konsep:`Baca setiap grafik dengan **empat kalimat**: sumbunya apa, polanya bagaimana, apa yang janggal, lalu artinya untuk bisnis.

**Histogram** menunjukkan sebaran satu angka: di mana data menumpuk dan seberapa panjang ekornya. **Boxplot** membandingkan sebaran antar kelompok: garis tengah = median, kotak = 50% data di tengah, titik = nilai yang jauh dari yang lain.`,
  contoh:R`harian = df.groupby("tanggal")["omzet"].sum()
harian.hist(bins=15)
plt.xlabel("Omzet per hari (Rp)")
plt.ylabel("Jumlah hari")
plt.show()`,
  soal:[
  {t:'pil',img:'g1.png',alt:'Histogram omzet per transaksi dengan puncak di kiri dan ekor panjang ke kanan',q:'Bagaimana bentuk sebaran omzet per transaksi ini?',o:['Simetris, rata-rata sama dengan median','Miring ke kanan: kebanyakan kecil, sedikit yang besar','Miring ke kiri: kebanyakan besar','Rata di semua nilai'],a:1,e:'Puncaknya di kiri dan ekornya memanjang ke kanan. Karena itu rata-rata lebih tinggi daripada median, dan median lebih mewakili transaksi biasa.'},
  {t:'pil',img:'g2.png',alt:'Boxplot omzet harian tiga cabang',q:'Kesimpulan mana yang didukung boxplot ini?',o:['UGM selalu mengalahkan Seturan setiap hari','UGM biasanya paling besar, tetapi sebagian harinya setara dengan Seturan','Seturan merugi karena garisnya sampai nol','Kaliurang tidak pernah lebih dari 200 ribu'],a:1,e:'Median UGM paling tinggi, tetapi kotaknya masih tumpang tindih dengan kotak Seturan. Jadi "biasanya lebih besar", bukan "selalu". Nilai nol berarti tidak ada penjualan, bukan rugi.'},
  {t:'kode',q:'Buat **histogram** kolom `omzet` dengan 20 batang, dan beri nama sumbu x.',s:'df["omzet"]\nplt.show()',cek:R`ax = plt.gcf().axes
assert ax, "Belum ada grafik yang tergambar."
assert len(ax[0].patches) == 20, f"Histogrammu punya {len(ax[0].patches)} batang, seharusnya 20."
assert ax[0].get_xlabel(), "Beri nama sumbu x dengan plt.xlabel(...)."`,sol:'df["omzet"].hist(bins=20)\nplt.xlabel("Omzet per transaksi (Rp)")',h:'`.hist(bins=...)` lalu `plt.xlabel("...")`.'},
  {t:'kode',q:'Berapa **selisih** antara rata-rata dan median `omzet`? (rata-rata dikurangi median)',s:'hasil = ',sol:'hasil = df["omzet"].mean()-df["omzet"].median()',h:'Dua perintah ringkasan pada kolom yang sama, lalu dikurangkan.'},
  {t:'tulis',img:'g3.png',alt:'Grafik garis omzet harian cabang Seturan dengan satu hari jatuh ke nol',q:'Baca grafik omzet harian cabang Seturan ini dengan empat kalimat: sumbu, pola, janggal, arti.',r:'Sumbu: tanggal dan omzet harian (Rp). Pola: naik turun, dan puncaknya sering jatuh di akhir pekan. Janggal: 14 November omzet nol padahal hari Sabtu, saat biasanya ramai. Arti: cek apakah cabang tutup atau data hilang sebelum menarik kesimpulan.',c:'Sumbu: omzet harian dalam rupiah, Oktober sampai November. Pola: naik turun, puncaknya sering di akhir pekan. Janggal: Sabtu 14 November nol. Arti: tanya apakah cabang tutup atau datanya hilang, sebelum dihitung sebagai penurunan.'}]},
{ n:6, judul:'Laporan kedai kopi', proyek:'Kedai kopi', data:['kedai.csv','kedai_bersih.csv'], siap:R`df = pd.read_csv("kedai.csv")`, mandiri:1,
  konsep:`Hari ini tidak ada contoh kode. Rangkai sendiri dari data mentah sampai saran, mengikuti **alur 7 langkah** di halaman Contekan.

Kalau macet, tulis dulu dengan kata-kata apa yang ingin kamu ketahui, baru cari perintahnya.`,
  contoh:R`# Ruang bebas. df masih berupa data mentah.
`,
  soal:[
  {t:'kode',q:'Bersihkan data mentah sampai siap pakai: buang duplikat, rapikan `cabang` (tanpa spasi tepi, huruf besar semua), `harga` jadi angka, buang baris dengan `jumlah` 100, isi `jumlah` kosong dengan **median**. Buat kolom `omzet`, lalu simpan **total omzet per cabang**.',s:'# langkah 1: duplikat\n\nhasil = ',tinggi:1,sol:'d=df.drop_duplicates().copy()\nd["cabang"]=d["cabang"].str.strip().str.upper()\nd["harga"]=d["harga"].str.replace("Rp","",regex=False).str.replace(".","",regex=False).astype(int)\nd=d[d["jumlah"]!=100].copy()\nd["jumlah"]=d["jumlah"].fillna(d["jumlah"].median())\nd["omzet"]=d["jumlah"]*d["harga"]\nhasil=d.groupby("cabang")["omzet"].sum()',h:'Kerjakan satu per satu dan cetak hasilnya tiap langkah. Buang angka 100 sebelum menghitung median.'},
  {t:'kode',q:'Untuk soal ini, baca `kedai_bersih.csv`. Hitung **rata-rata jumlah transaksi per hari** untuk tiap **hari dalam minggu** (0 = Senin, 6 = Minggu).',s:'d = pd.read_csv("kedai_bersih.csv", parse_dates=["tanggal"])\nhasil = ',tinggi:1,sol:'d = pd.read_csv("kedai_bersih.csv", parse_dates=["tanggal"])\nh=d.groupby("tanggal").size()\nhasil=h.groupby(h.index.dayofweek).mean()',h:'Hitung transaksi per tanggal dengan `.size()`. Indeksnya berupa tanggal, jadi punya `.dayofweek`.'},
  {t:'kode',q:'Dari `kedai_bersih.csv`: produk apa yang omzetnya **paling besar sebelum jam 11** di cabang UGM? Jawab dengan nama produk.',s:'d = pd.read_csv("kedai_bersih.csv")\nhasil = ',tinggi:1,sol:'d = pd.read_csv("kedai_bersih.csv")\nd["o"]=d.jumlah*d.harga\nhasil=d[(d.jam<11)&(d.cabang=="UGM")].groupby("produk")["o"].sum().idxmax()',h:'Saring, buat omzet, kelompokkan per produk, lalu ambil label terbesarnya.'},
  {t:'tulis',besar:1,q:'Tulis laporan untuk pemilik kedai: **3 temuan** dengan angka, **3 saran** yang bisa dilakukan minggu depan, dan **1 keterbatasan** data.',r:'Tiga temuan dengan angka dari data, tiga saran yang mengikuti temuan dan bisa dilakukan, satu keterbatasan jujur (tidak ada biaya/keuntungan, hanya 2 bulan, ada asumsi cleaning). Bahasa untuk orang bisnis, bukan istilah teknis.',c:'Pola laporan: "Akhir pekan cabang Seturan menerima X transaksi per hari, naik Y% dari hari kerja. Saran: tambah satu barista Sabtu dan Minggu. Batasan: data belum memuat biaya, jadi keuntungan belum diketahui."'}]}
);
