// Materi pembuka tiap hari: j = judul, t = penjelasan, k = contoh kode, b = cara membaca hasilnya.
window.MATERI = {
1:[
{j:'DataFrame adalah tabel',t:'pandas menyimpan data dalam **DataFrame**: tabel dengan baris dan kolom, seperti lembar Excel. Biasanya diberi nama `df`. Perintah `head()` menampilkan lima baris pertama, dan itu hal pertama yang dilakukan pada data baru.',k:R`df.head()`,b:'Baca satu baris sebagai kalimat: "transaksi nomor sekian, pada tanggal sekian jam sekian, di cabang ini, membeli produk ini sebanyak ini". Kalau kamu bisa membuat kalimat itu, kamu sudah tahu arti satu baris.'},
{j:'Ukuran dan tipe kolom',t:'`df.shape` memberi dua angka: jumlah baris lalu jumlah kolom. Ambil salah satunya dengan `[0]` atau `[1]`.\n\n`df.dtypes` menunjukkan tipe tiap kolom. `int64` dan `float64` adalah angka, sedangkan `object` biasanya teks.',k:R`print(df.shape)
print("jumlah kolom:", df.shape[1])
df.dtypes`,b:'Bandingkan tipe dengan arti kolomnya. Kolom yang seharusnya angka tetapi bertipe `object` pasti berisi sesuatu yang bukan angka murni.'},
{j:'Mengambil satu kolom dan meringkasnya',t:'Tulis `df["nama_kolom"]` untuk mengambil satu kolom. Hasilnya disebut **Series**. Setelah itu kamu bisa memanggil ringkasan: `.min()`, `.max()`, `.mean()`, atau `.nunique()` untuk banyaknya nilai berbeda.\n\nUntuk kolom kategori, `value_counts()` menghitung kemunculan tiap nilai, diurutkan dari yang terbanyak.',k:R`print(df["jam"].min(), "sampai", df["jam"].max())
print(df["produk"].nunique(), "produk berbeda")
df["kategori"].value_counts()`,b:'Selalu tanya: apakah angka ini masuk akal? Kedai yang buka jam 7 sampai 21 wajar. Kalau muncul jam 3, itu perlu diperiksa.'},
{j:'Menyimpan jawaban',t:'Tanda `=` menyimpan nilai ke sebuah nama. Di semua soal, simpan jawabanmu ke variabel bernama `hasil`, lalu klik **Periksa**. Halaman ini membandingkan isi `hasil` dengan kunci.',k:R`hasil = df["jam"].mean()
hasil`,b:'Baris terakhir yang hanya berisi nama variabel akan ditampilkan. Pakai cara ini untuk mengintip isi variabel kapan saja.'}],
2:[
{j:'Syarat menghasilkan benar atau salah',t:'`df["jam"] < 8` tidak mengambil data. Ia menghasilkan `True` atau `False` untuk setiap baris. Daftar inilah yang dipakai pandas untuk memilih baris.\n\nPerbandingannya: `==` sama dengan, `!=` tidak sama dengan, `>`, `>=`, `<`, `<=`. Ingat, satu tanda `=` berarti menyimpan, dua tanda `==` berarti membandingkan.',k:R`syarat = df["jam"] < 8
print(syarat.head())
print("yang benar:", syarat.sum())`,b:'`True` dihitung 1 dan `False` dihitung 0. Karena itu `.sum()` pada syarat berarti "ada berapa baris yang memenuhi".'},
{j:'Menyaring baris',t:'Masukkan syarat ke dalam kurung siku: `df[syarat]`. Yang tersisa hanya baris yang bernilai `True`.\n\nTeks harus ditulis persis sama, termasuk huruf besarnya, dan diapit tanda kutip.',k:R`tunai = df[df["bayar"] == "Tunai"]
print(len(tunai), "dari", len(df), "transaksi")
tunai.head(3)`,b:'Bandingkan jumlah baris sebelum dan sesudah. Hasil 0 baris hampir selalu berarti salah ketik.'},
{j:'Dua syarat sekaligus',t:'Pakai `&` untuk **dan**, `|` untuk **atau**. Setiap syarat wajib diberi kurung.\n\nPola yang bisa kamu hafal: `df[(syarat satu) & (syarat dua)]`.',k:R`mahal_malam = df[(df["harga"] > 20000) & (df["jam"] >= 20)]
matcha_atau_latte = df[(df["produk"] == "Matcha") | (df["produk"] == "Latte")]
print(len(mahal_malam), len(matcha_atau_latte))`,b:'`&` mempersempit hasil, `|` memperluasnya. Kalau hasil `&` lebih banyak dari salah satu syaratnya, ada yang keliru.'},
{j:'Memilih kolom dan membuat kolom baru',t:'Untuk beberapa kolom, masukkan **daftar** nama: `df[["jam", "produk"]]`. Perhatikan kurungnya dobel.\n\n`df.loc[syarat, daftar_kolom]` memilih baris dan kolom sekaligus. Kolom baru dibuat dengan menuliskan namanya di kiri tanda `=`.',k:R`df["sore"] = df["jam"] >= 15
print(df.loc[df["jumlah"] == 4, ["jam", "produk", "sore"]].head())
df.sort_values("jam", ascending=False)[["jam", "produk"]].head(3)`,b:'Operasi pada kolom berlaku untuk semua baris sekaligus, jadi tidak perlu perulangan.'}],
3:[
{j:'Menemukan masalah sebelum memperbaiki',t:'Empat hal yang selalu dicari: **nilai kosong**, **baris ganda**, **penulisan tidak seragam**, dan **angka janggal**.\n\n`isna()` menandai yang kosong, `duplicated()` menandai baris yang sama persis dengan baris sebelumnya, dan `unique()` menampilkan semua variasi tulisan.',k:R`print("bayar kosong:", df["bayar"].isna().sum())
print("baris ganda:", df.duplicated().sum())
print(df["cabang"].unique())`,b:'Bagi manusia hanya ada tiga cabang. Bagi komputer, `UGM`, `ugm`, dan ` UGM` adalah tiga hal berbeda, sehingga hitungan per cabang akan terpecah.'},
{j:'Merapikan teks dengan .str',t:'Perintah untuk teks pada kolom selalu diawali `.str`: `strip()` membuang spasi di tepi, `lower()` dan `upper()` menyeragamkan huruf, `replace(lama, baru)` mengganti bagian teks. Perintahnya bisa disambung.',k:R`contoh = pd.Series([" Jogja", "jogja", "JOGJA "])
rapi = contoh.str.strip().str.lower()
print(rapi.unique())
harga = pd.Series(["Rp7.500", "9000"])
harga.str.replace("Rp", "", regex=False)`,b:'`regex=False` memberi tahu pandas bahwa teks yang dicari dibaca apa adanya. Ini penting untuk titik, karena titik punya arti khusus dalam pola teks.'},
{j:'Mengubah tipe data',t:'Setelah teksnya bersih, ubah tipenya: `.astype(int)` untuk angka bulat, `pd.to_datetime()` untuk tanggal.\n\nKalau formatnya hari/bulan/tahun, sebutkan dengan `format="%d/%m/%Y"` supaya 03/11 tidak dibaca sebagai 11 Maret.',k:R`t = pd.to_datetime(df["tanggal"], format="%d/%m/%Y")
print(t.min().date(), "sampai", t.max().date())
pd.Series(["12", "30"]).astype(int).sum()`,b:'Memeriksa tanggal paling awal dan paling akhir adalah cara cepat memastikan formatnya terbaca benar.'},
{j:'Nilai kosong dan nilai janggal',t:'Pilihannya tiga: **buang** barisnya, **isi** dengan nilai wajar, atau **beri label** seperti "Tidak tercatat". Pilih menurut sebabnya, bukan menurut kebiasaan.\n\nMedian lebih aman daripada rata-rata kalau ada angka ekstrem.',k:R`x = pd.Series([1, 1, 2, 1, 100])
print("rata-rata:", x.mean(), "| median:", x.median())
df["bayar"].fillna("Tidak tercatat").value_counts()`,b:'Satu angka 100 menarik rata-rata jauh ke atas, sedangkan median tetap. Memberi label membuat jumlah yang kosong tetap terlihat di laporan.'}],
4:[
{j:'Cara kerja groupby',t:'`groupby` bekerja dalam tiga langkah: **pecah** data menurut kelompok, **hitung** ringkasan tiap kelompok, lalu **gabungkan** hasilnya.\n\nBaca kodenya dari kiri ke kanan: `df.groupby("bayar")["jumlah"].sum()` berarti "untuk tiap cara bayar, ambil jumlah, lalu totalkan".',k:R`df.groupby("bayar")["jumlah"].sum()`,b:'Label di kiri disebut **indeks**. Kamu bisa mengambil satu nilai dengan namanya, misalnya `hasil["QRIS"]`.'},
{j:'Memilih ringkasan yang tepat',t:'`sum` menjawab "berapa totalnya", `mean` menjawab "berapa biasanya per baris", dan `size()` atau `count` menjawab "seberapa sering".\n\n`agg` menghitung beberapa ringkasan sekaligus.',k:R`df.groupby("bayar")["omzet"].agg(["sum", "mean", "count"]).round()`,b:'Total QRIS jauh lebih besar, tetapi nilai per transaksinya hampir sama dengan yang lain. Artinya QRIS unggul karena lebih sering dipakai, bukan karena pembelinya belanja lebih banyak.'},
{j:'Mengurutkan dan mencari yang terbesar',t:'`sort_values()` mengurutkan dari kecil ke besar. Tambahkan `ascending=False` untuk membaliknya.\n\n`max()` memberi **nilainya**, sedangkan `idxmax()` memberi **labelnya**. Pertanyaan "yang mana" membutuhkan `idxmax()`.',k:R`s = df.groupby("kategori")["jumlah"].sum()
print(s.sort_values(ascending=False))
print("nilai:", s.max(), "| label:", s.idxmax())`,b:'Kalau pertanyaannya "kategori apa", jawabannya label. Kalau "berapa", jawabannya nilai.'},
{j:'Dua kelompok sekaligus',t:'`pivot_table` membuat tabel dua arah: `index` menjadi baris, `columns` menjadi kolom, `values` yang dihitung, `aggfunc` cara menghitungnya.\n\nUntuk rata-rata **per hari**, totalkan dulu per hari, baru dirata-rata. Kalau langsung dirata-rata, hasilnya rata-rata per transaksi.',k:R`print(df.pivot_table(index="bayar", columns="kategori", values="jumlah", aggfunc="sum"))
harian = df.groupby("tanggal")["omzet"].sum()
print("per hari:", round(harian.mean()), "| per transaksi:", round(df["omzet"].mean()))`,b:'Dua angka terakhir sama-sama "rata-rata omzet", tetapi berbeda jauh. Selalu lengkapi dengan kata "per apa".'}],
5:[
{j:'Histogram: di mana data menumpuk',t:'Histogram membagi angka ke dalam rentang (**bin**), lalu menghitung isi tiap rentang. Sumbu x adalah nilainya, sumbu y adalah banyaknya data.\n\nYang dibaca: letak **puncak**, arah **kemiringan**, dan panjang **ekor**.',k:R`df["jam"].hist(bins=15)
plt.xlabel("Jam transaksi")
plt.ylabel("Jumlah transaksi")
plt.show()`,b:'Ada dua daerah ramai, pagi dan sore sampai malam. Dua puncak biasanya berarti ada dua kelompok perilaku yang berbeda.'},
{j:'Rata-rata, median, dan kemiringan',t:'Kalau ekornya panjang ke kanan, beberapa nilai besar menarik rata-rata ke atas, sehingga **rata-rata lebih besar dari median**. Kalau simetris, keduanya berdekatan.\n\nMedian menggambarkan "yang biasa terjadi". Kuartil 25% dan 75% menunjukkan rentang separuh data di tengah.',k:R`x = df["harga"]
print("rata-rata", round(x.mean()), "| median", x.median())
x.quantile([0.25, 0.5, 0.75])`,b:'Di sini rata-rata sedikit di atas median, jadi harganya hanya sedikit miring ke kanan.'},
{j:'Boxplot: membandingkan kelompok',t:'Garis di dalam kotak adalah **median**. Kotaknya memuat 50% data di tengah. Garis di luar kotak menunjukkan rentang wajar, dan titik adalah nilai yang jauh dari lainnya.\n\nKotak tinggi berarti nilainya sangat bervariasi. Kotak yang saling tumpang tindih berarti kedua kelompok sering kali mirip.',k:R`df.boxplot(column="omzet", by="kategori")
plt.suptitle("")
plt.title("Omzet per transaksi menurut kategori")
plt.show()`,b:'Bandingkan garis tengahnya dulu, lalu tinggi kotaknya. Pada Makanan dan Non-kopi, garis tengahnya menempel di dasar kotak karena banyak transaksi bernilai sama. Titik di atas adalah transaksi besar, bukan otomatis kesalahan.'},
{j:'Empat kalimat untuk setiap grafik',t:'**Sumbu:** apa yang ditunjukkan dan satuannya. **Pola:** bentuk umumnya. **Janggal:** yang menyimpang. **Arti:** apa yang sebaiknya dilakukan atau diperiksa.\n\nKalimat keempat paling sering terlewat, padahal itulah yang dibutuhkan orang bisnis.',k:R`df.groupby("jam").size().plot(kind="bar")
plt.ylabel("Jumlah transaksi")
plt.show()`,b:'Contoh: "Grafik ini menunjukkan jumlah transaksi tiap jam selama dua bulan. Ramai sekitar jam 9 dan jam 17 sampai 18. Jam 7 paling sepi di pagi hari. Jadwalkan barista tambahan di dua jam ramai itu."'}],
6:[
{j:'Rencana sebelum kode',t:'Tulis langkahmu sebagai komentar dulu, baru isi kodenya. Dengan begitu kamu tidak perlu mengingat semuanya sekaligus.\n\nUrutan cleaning penting: buang duplikat, rapikan teks, ubah tipe, tangani nilai janggal, **baru** isi yang kosong.',k:R`# 1. buang duplikat
# 2. rapikan tulisan cabang
# 3. harga jadi angka
# 4. buang jumlah yang janggal
# 5. isi jumlah kosong
bersih = df.drop_duplicates().copy()
print(len(df), "menjadi", len(bersih))`,b:'`.copy()` membuat salinan sendiri, sehingga perubahanmu tidak menyentuh data asli dan pandas tidak memberi peringatan.'},
{j:'Periksa setelah setiap langkah',t:'Kesalahan paling mudah ditemukan tepat setelah dibuat. Setelah tiap langkah, cetak satu bukti: jumlah baris, daftar nilai unik, atau tipe kolom.',k:R`cek = bersih["cabang"].str.strip().str.upper()
print("sebelum:", bersih["cabang"].nunique(), "| sesudah:", cek.nunique())`,b:'Dari beberapa variasi tulisan menjadi tepat tiga. Itulah bukti langkahnya berhasil.'},
{j:'Tanggal sebagai sumber pertanyaan',t:'Kolom bertipe tanggal punya perintah `.dt`: `.dt.month`, `.dt.day_name()`, dan `.dt.dayofweek` (0 = Senin, 6 = Minggu).\n\n`groupby(...).size()` menghitung jumlah baris per kelompok. Kalau tanggalnya sudah menjadi indeks, pakai `.index.dayofweek` tanpa `.dt`.',k:R`d = pd.read_csv("kedai_bersih.csv", parse_dates=["tanggal"])
print(d["tanggal"].dt.day_name().head(2).tolist())
d.groupby(d["tanggal"].dt.month).size()`,b:'Oktober punya 31 hari dan November 30 hari. Untuk membandingkan secara adil, hitung per hari, bukan total sebulan.'},
{j:'Menulis temuan dan saran',t:'Pola satu temuan: **apa** yang terjadi, **berapa** besarnya, **dibanding apa**. Pola satu saran: **siapa** melakukan **apa**, dan **kapan**.\n\nAkhiri dengan satu keterbatasan. Itu membuat laporanmu lebih dipercaya.',k:R`pagi = (d["jam"] < 11).mean() * 100
print(round(pagi, 1), "persen transaksi terjadi sebelum jam 11")`,b:'Temuan: "Sekitar 31% transaksi terjadi sebelum jam 11." Saran: "Siapkan croissant matang sebelum jam 8." Batasan: "Data belum memuat biaya, jadi keuntungan belum diketahui."'}],
8:[
{j:'Kenali jenis kolomnya',t:'Pilihan grafik ditentukan oleh jenis kolom. **Kategori**: nama atau kelompok, seperti `perangkat`. **Angka**: bisa dirata-rata, seperti `belanja`. **Waktu**: punya urutan.\n\nHati-hati, `beli` berisi 0 dan 1 tetapi artinya kategori: tidak dan ya. Rata-ratanya tetap berguna karena sama dengan proporsi.',k:R`print(df.dtypes)
print("proporsi yang membeli:", df["beli"].mean())`,b:'Tipe `int64` tidak otomatis berarti angka yang bermakna. `id_user` juga angka, tetapi merata-ratakannya tidak ada artinya.'},
{j:'Dari pertanyaan ke grafik',t:'Cari kata kuncinya. "Kebanyakan di kisaran berapa" → histogram. "Mana yang terbanyak" → bar. "Bagaimana perubahannya" → line. "Apakah terkait" → scatter. "Apakah rentangnya berbeda antar kelompok" → boxplot. "Dari banyak angka, mana yang bergerak bersama" → heatmap.',k:R`df["kunjungan"].plot(kind="hist", bins=12)
plt.xlabel("Kunjungan per pengguna")
plt.show()`,b:'Pertanyaannya "biasanya pengguna berkunjung berapa kali?". Jawabannya ada di letak puncak, sekitar 4 sampai 5 kali.'},
{j:'Pola umum menggambar di pandas',t:'Hampir semua grafik mengikuti pola `data.plot(kind="...")`. Untuk bar, ringkas dulu datanya dengan `value_counts()` atau `groupby`, karena batang menggambar **satu nilai per kategori**.\n\nSetelah itu tambahkan label dan `plt.show()`.',k:R`df["grup"].value_counts().plot(kind="bar")
plt.ylabel("Jumlah pengguna")
plt.show()`,b:'Kedua grup hampir sama besar. Ini hal pertama yang diperiksa sebelum membandingkan hasil promo.'}],
9:[
{j:'Sumbu batang mulai dari nol',t:'Mata membaca **panjang** batang. Kalau sumbunya dipotong, panjangnya berbohong. Grafik garis boleh tidak mulai dari nol karena yang dibaca adalah **kemiringannya**, asalkan skalanya terlihat jelas.',k:R`s = pd.Series({"Sep": 102, "Okt": 104})
fig, ax = plt.subplots(1, 2)
s.plot(kind="bar", ax=ax[0], ylim=(100, 105), title="Dipotong")
s.plot(kind="bar", ax=ax[1], title="Mulai dari nol")
plt.show()`,b:'Datanya sama, naik sekitar 2%. Di kiri tampak seperti dua kali lipat.'},
{j:'Urutkan dan beri judul temuan',t:'Urutkan kategori menurut nilai supaya pembaca langsung melihat yang terbesar. `kind="barh"` cocok untuk nama yang panjang.\n\nJudul ditulis sebagai kalimat temuan, bukan nama tabel.',k:R`(df.groupby("bayar")["omzet"].sum() / 1e6).sort_values().plot(kind="barh")
plt.title("Lebih dari separuh omzet dibayar lewat QRIS")
plt.xlabel("Juta rupiah")
plt.show()`,b:'Membagi dengan `1e6` mengubah satuan menjadi juta, sehingga angka di sumbu mudah dibaca.'},
{j:'Data waktu: harian, mingguan, kumulatif',t:'Data harian sering terlalu bergerigi. `resample("W").sum()` menjumlahkannya per minggu. Syaratnya, tanggal harus menjadi **indeks**.\n\nAwas dengan `cumsum()`: garis kumulatif tidak akan pernah turun selama masih ada penjualan.',k:R`harian = df.groupby("tanggal")["jumlah"].sum()
mingguan = harian.resample("W").sum()
print(mingguan.head(3))
mingguan.plot(marker="o")
plt.ylabel("Barang terjual per minggu")
plt.show()`,b:'Minggu pertama dan terakhir tampak rendah karena harinya tidak lengkap, bukan karena penjualan turun. Periksa ini sebelum menulis "omzet anjlok".'}],
10:[
{j:'Membaca scatter plot',t:'Tiap titik adalah satu baris, di sini satu pelanggan. Yang dibaca: **arah** (naik atau turun), **kerapatan** (seberapa dekat dengan garis), dan **titik janggal**.\n\n`alpha` membuat titik transparan supaya tumpukan terlihat.',k:R`plt.scatter(df["login_30hari"], df["total_belanja"], alpha=0.25, s=12)
plt.xlabel("Login dalam 30 hari")
plt.ylabel("Total belanja (Rp)")
plt.show()`,b:'Awannya melebar tanpa arah yang jelas, jadi sering login hampir tidak memberi tahu apa pun tentang total belanja.'},
{j:'Angka korelasi',t:'Korelasi berkisar dari -1 sampai 1. Tanda menunjukkan arah, besarnya menunjukkan seberapa lurus hubungannya. Sebagai patokan kasar: di bawah 0,2 sangat lemah, 0,2 sampai 0,5 lemah sampai sedang, di atas 0,7 kuat.\n\n`df[[...]].corr()` menghitung semua pasangan kolom.',k:R`print(df["biaya_bulanan"].corr(df["total_belanja"]))
df[["lama_bulan", "biaya_bulanan", "total_belanja"]].corr().round(2)`,b:'Diagonalnya selalu 1 karena tiap kolom dibandingkan dengan dirinya sendiri. Bacalah separuh tabelnya saja, separuh lainnya sama.'},
{j:'Korelasi bukan sebab-akibat',t:'Sebelum berkata "A menyebabkan B", tanyakan empat hal. Apakah ada **faktor ketiga** yang memengaruhi keduanya? Apakah **arahnya terbalik**? Apakah datanya terlalu **sedikit**? Apakah hanya **sebagian orang** yang terekam?\n\nCara terbaik memastikan sebab adalah percobaan acak, yang dipelajari di hari 12.',k:R`df.groupby("metode_bayar")["berhenti"].mean().round(3)`,b:'Pembayar manual lebih sering berhenti. Apakah karena cara bayarnya, atau karena orang yang ragu memang memilih bayar manual? Data ini saja tidak bisa menjawabnya.'}],
11:[
{j:'Sampel dan goyangannya',t:'Kita jarang punya data semua orang. Kalau sampelnya diambil ulang, rata-ratanya akan bergeser sedikit. Pergeseran ini wajar, dan bisa diukur.',k:R`x = pembeli["belanja"]
for i in range(4):
    print(round(x.sample(50, random_state=i).mean()))`,b:'Empat sampel dari data yang sama memberi empat rata-rata berbeda. Jadi selisih kecil antar kelompok belum tentu berarti.'},
{j:'Standar deviasi dan galat baku',t:'**Standar deviasi** (`std`) mengukur seberapa beragam **tiap orang**. **Galat baku** mengukur seberapa goyah **rata-ratanya**, yaitu standar deviasi dibagi akar jumlah data.\n\nMenambah data tidak mengubah keragaman orang, tetapi membuat rata-ratanya makin pasti.',k:R`k = df["kunjungan"]
print("std:", round(k.std(), 2))
print("galat baku:", round(k.std() / np.sqrt(len(k)), 3))`,b:'Kunjungan tiap orang beragam sekitar 2 kali, tetapi rata-ratanya sangat pasti karena ada 4.000 orang.'},
{j:'Interval kepercayaan',t:'Rentang 95%: **rata-rata ± 1,96 × galat baku**. Artinya, cara menghitung ini menangkap rata-rata sebenarnya pada sekitar 95 dari 100 sampel.\n\nIni bukan rentang nilai tiap orang.',k:R`se = k.std() / np.sqrt(len(k))
print(round(k.mean() - 1.96 * se, 2), "sampai", round(k.mean() + 1.96 * se, 2))`,b:'Tulis: "rata-rata kunjungan kira-kira 5,0 sampai 5,1 kali", bukan "95% orang berkunjung 5,0 sampai 5,1 kali".'},
{j:'Proporsi adalah rata-rata 0 dan 1',t:'Kalau kolom berisi 0 dan 1, `mean()` langsung memberi proporsinya. Digabung dengan `groupby`, kamu bisa membandingkan tingkat pembelian antar kelompok dalam satu baris.',k:R`df.groupby("perangkat")["beli"].mean()`,b:'Pengguna laptop membeli lebih sering daripada pengguna HP. Apakah selisihnya nyata? Itu pertanyaan besok.'}],
12:[
{j:'Logika uji hipotesis',t:'Mulai dengan mengandaikan **tidak ada perbedaan** (hipotesis nol). Lalu tanyakan: kalau andaian itu benar, seberapa sering selisih sebesar data kita muncul karena kebetulan?\n\nJawabannya adalah **p-value**. Makin kecil, makin sulit andaian itu dipertahankan. Batas yang umum dipakai adalah 0,05.',k:R`acak = np.random.default_rng(0)
selisih = []
for i in range(1000):
    label = acak.permutation(df["perangkat"])
    selisih.append(df["beli"][label == "Laptop"].mean() - df["beli"][label == "HP"].mean())
print("selisih terbesar karena kebetulan:", round(max(selisih), 3))`,b:'Label perangkat diacak 1.000 kali. Selisih terbesar yang muncul 0,038, padahal selisih asli HP dan laptop sekitar 0,045. Jadi kebetulan sulit menjelaskannya.'},
{j:'Chi-square untuk proporsi',t:'Kalau hasilnya **ya atau tidak**, buat tabel silang dengan `pd.crosstab(baris, kolom)`, lalu masukkan ke `stats.chi2_contingency`. Keluarannya empat: nilai chi-square, **p-value**, derajat bebas, dan nilai harapan.',k:R`tabel = pd.crosstab(df["kunjungan"] >= 6, df["beli"])
print(tabel)
hasil_uji = stats.chi2_contingency(tabel)
print("p-value:", hasil_uji[1])`,b:'`[1]` mengambil keluaran kedua, karena Python menghitung dari nol. Angka seperti `1e-05` berarti 0,00001.'},
{j:'Uji t untuk rata-rata',t:'Kalau hasilnya **angka**, bandingkan rata-ratanya dengan uji t. Pisahkan dulu nilai kedua kelompok, lalu panggil `stats.ttest_ind(a, b, equal_var=False)`. Pilihan `equal_var=False` lebih aman karena tidak menganggap keragamannya sama.',k:R`a = df[df["perangkat"] == "HP"]["kunjungan"]
b = df[df["perangkat"] == "Laptop"]["kunjungan"]
print(round(a.mean(), 2), round(b.mean(), 2))
stats.ttest_ind(a, b, equal_var=False).pvalue`,b:'p-value di bawah 0,05, jadi perbedaannya kemungkinan nyata. Namun besarnya hanya 0,16 kunjungan, hampir tidak berarti bagi bisnis. Sebaliknya, p-value besar berarti belum ada bukti, bukan terbukti sama.'}],
13:[
{j:'Poin persen dan persen',t:'Dari 10% menjadi 15%: naik **5 poin persen**, atau naik **50%** secara relatif. Keduanya benar, tetapi kesannya jauh berbeda. Selalu sebutkan yang mana.\n\nSelisih absolut: `baru - lama`. Relatif: `(baru - lama) / lama`.',k:R`lama, baru = 0.10, 0.15
print("poin persen:", round((baru - lama) * 100, 1))
print("relatif:", round((baru - lama) / lama * 100, 1), "%")`,b:'Judul seperti "penjualan naik 50%" bisa berarti dari 2 menjadi 3 pembeli. Tanyakan angka dasarnya.'},
{j:'Signifikan belum tentu menguntungkan',t:'p-value hanya menjawab "apakah ini kebetulan?". Untuk keputusan, kamu perlu **besarnya** pengaruh dan **biayanya**.\n\nHitung per pengguna supaya kedua grup sebanding, dan ikutkan yang tidak membeli. Mereka tetap menghabiskan biaya promo.',k:R`m = df.groupby("perangkat")["belanja"].agg(["mean", "count"])
print(m.round())
hanya_pembeli = df[df["beli"] == 1].groupby("perangkat")["belanja"].mean()
print(hanya_pembeli.round())`,b:'Rata-rata semua pengguna jauh lebih kecil daripada rata-rata pembeli. Keputusan promo memakai yang pertama.'},
{j:'Dari angka ke keputusan',t:'Rantainya: tambahan belanja per pengguna → dikali **margin** menjadi tambahan laba kotor → dikurangi **biaya** promo. Hasil positif berarti layak, selama kamu cukup yakin dengan angkanya.\n\nUrutan laporan: keputusan, bukti, keyakinan, risiko.',k:R`tambahan, margin, biaya = 6000, 0.25, 1200
print("untung per pengguna:", tambahan * margin - biaya)
print("titik impas biaya:", tambahan * margin)`,b:'Titik impas memberi tahu batasnya: di contoh ini, promo rugi kalau biayanya melewati Rp1.500 per pengguna.'}],
15:[
{j:'Apa yang dilakukan machine learning',t:'Model mencari pola dari contoh yang **sudah diketahui jawabannya**, lalu menebak contoh baru. Yang ditebak disebut **target** (`y`), petunjuknya disebut **fitur** (`X`).\n\nTarget angka → **regresi**. Target kategori → **klasifikasi**. Kalau cukup dihitung dengan `groupby`, tidak perlu ML.',k:R`X = df[["biaya_bulanan", "login_30hari"]]
y = df["berhenti"]
print(X.head(3))
print(y.head(3).tolist())`,b:'`X` ditulis dengan kurung dobel karena berisi tabel, `y` dengan kurung tunggal karena hanya satu kolom.'},
{j:'Data latih dan data uji',t:'Menguji model dengan soal yang sudah pernah dilihatnya tidak membuktikan apa-apa. Karena itu sebagian data disisihkan.\n\n`train_test_split` mengembalikan empat bagian dengan urutan tetap: X latih, X uji, y latih, y uji. `random_state` membuat pembagiannya sama setiap dijalankan.',k:R`X_latih, X_uji, y_latih, y_uji = train_test_split(X, y, test_size=0.3, random_state=0)
print(len(X_latih), "latih,", len(X_uji), "uji")`,b:'Dengan 2.000 baris dan `test_size=0.3`, data ujinya 600 baris.'},
{j:'Proporsi target dan stratify',t:'Periksa dulu seberapa seimbang targetnya. Kalau hanya 10% pelanggan yang berhenti, model yang selalu menjawab "tidak" sudah 90% benar.\n\n`stratify=y` menjaga proporsi itu sama di kedua bagian.',k:R`tanpa = train_test_split(X, y, test_size=0.1, random_state=25)[3].mean()
dengan = train_test_split(X, y, test_size=0.1, random_state=25, stratify=y)[3].mean()
print("semua:", y.mean(), "| tanpa:", tanpa, "| dengan stratify:", dengan)`,b:'Angka paling kanan paling dekat dengan proporsi seluruh data.'},
{j:'Kebocoran data',t:'Fitur hanya boleh berisi hal yang **sudah diketahui saat menebak**. Kolom yang baru terisi setelah kejadian akan membuat model tampak sempurna di latihan, lalu gagal saat dipakai.',k:R`df.groupby("berhenti")["alasan_berhenti"].count()`,b:'Alasan hanya terisi untuk pelanggan yang sudah berhenti. Kolom ini membocorkan jawabannya.'}],
16:[
{j:'Regresi linear',t:'Model ini mencari rumus: **tebakan = angka awal + (koefisien × fitur)**. Polanya sama untuk hampir semua model scikit-learn: buat, `.fit(X_latih, y_latih)`, lalu `.predict(X_uji)`.',k:R`m = LinearRegression().fit(X_latih[["biaya_bulanan"]], y_latih)
print("angka awal:", round(m.intercept_), "| koefisien:", round(m.coef_[0], 2))
m.predict(X_uji[["biaya_bulanan"]])[:3].round()`,b:'Koefisien berarti: setiap tambahan Rp1 biaya bulanan, tebakan total belanja naik sebesar angka itu.'},
{j:'Mengukur meleset dengan MAE',t:'**MAE** adalah rata-rata selisih antara tebakan dan kenyataan, tanpa melihat arah. Satuannya sama dengan target, di sini rupiah.',k:R`nyata = [100, 200, 300]
tebak = [110, 180, 330]
mean_absolute_error(nyata, tebak)`,b:'Melesetnya 10, 20, dan 30, jadi rata-ratanya 20.'},
{j:'Bandingkan dengan tebakan malas',t:'Angka MAE baru bermakna kalau ada pembandingnya. Pembanding paling sederhana: tebak semua orang dengan nilai yang sama, yaitu median dari **data latih**.\n\n`np.full(n, nilai)` membuat daftar berisi nilai yang sama sebanyak n.',k:R`print(np.full(3, y_latih.mean()).round())
rata = np.full(len(y_uji), y_latih.mean())
print("MAE menebak rata-rata:", round(mean_absolute_error(y_uji, rata)))`,b:'Model yang tidak mengalahkan angka ini belum layak dipakai, secanggih apa pun namanya.'},
{j:'Melihat di mana model meleset',t:'Hitung **selisih** = nyata dikurangi tebakan, lalu gambar terhadap tebakannya. Idealnya titik menyebar rata di sekitar nol. Pola lengkung atau corong berarti ada yang belum ditangkap model.',k:R`t = m.predict(X_uji[["biaya_bulanan"]])
plt.scatter(t, y_uji - t, alpha=0.3, s=12)
plt.axhline(0, color="black")
plt.xlabel("Tebakan")
plt.ylabel("Selisih")
plt.show()`,b:'Biaya hanya punya tiga nilai, jadi titiknya berbaris tiga. Makin besar tebakan, makin lebar melesetnya.'}],
17:[
{j:'Regresi logistik memberi peluang',t:'Untuk target ya atau tidak, model ini menghasilkan **peluang** dari 0 sampai 1. `predict_proba` memberi dua kolom: peluang kelas 0 dan kelas 1. `predict` langsung memberi 0 atau 1 dengan batas 0,5.',k:R`m = LogisticRegression().fit(X_latih[["keluhan"]], y_latih)
print(m.predict_proba(X_uji[["keluhan"]])[:3].round(2))
print(m.predict(X_uji[["keluhan"]])[:3])`,b:'Setiap baris berjumlah 1. `[:, 1]` mengambil semua baris pada kolom kedua, yaitu peluang berhenti.'},
{j:'Mengubah teks menjadi angka',t:'Model hanya mengerti angka. **One-hot encoding** membuat satu kolom 0/1 untuk tiap kategori. Jangan mengganti kategori dengan 1, 2, 3, karena model akan mengira ada urutan dan jarak.',k:R`pd.get_dummies(df["metode_bayar"]).head(3)`,b:'Setiap baris punya tepat satu `True`.'},
{j:'Menyamakan skala',t:'`biaya_bulanan` puluhan ribu, `keluhan` hanya satuan. **Scaling** mengubah keduanya menjadi "berapa standar deviasi dari rata-rata", sehingga sebanding.',k:R`s = StandardScaler().fit(X_latih[["biaya_bulanan", "keluhan"]])
s.transform(X_latih[["biaya_bulanan", "keluhan"]])[:3].round(2)`,b:'Nilai 0 berarti tepat rata-rata, dan 1 berarti satu standar deviasi di atasnya. `fit` hanya memakai data latih.'},
{j:'Pipeline menyatukan semuanya',t:'`make_pipeline(langkah1, langkah2)` menjalankan langkah berurutan, dan dipakai seperti satu model biasa. Saat `.fit` dipanggil, skala dihitung dari data latih saja, jadi tidak ada kebocoran.\n\n`.score(X_uji, y_uji)` memberi akurasi.',k:R`p = make_pipeline(StandardScaler(), LogisticRegression())
p.fit(X_latih[["lama_bulan", "keluhan"]], y_latih)
p.score(X_uji[["lama_bulan", "keluhan"]], y_uji)`,b:'Bandingkan akurasi ini dengan proporsi pelanggan yang bertahan. Kalau hanya sedikit lebih tinggi, akurasi bukan ukuran yang cukup.'}],
18:[
{j:'Empat kemungkinan hasil',t:'**Confusion matrix** menghitung empat hal: benar menandai, benar melewatkan, **alarm palsu** (ditandai padahal tidak), dan **luput** (tidak ditandai padahal iya).\n\nBaris adalah kenyataan, kolom adalah tebakan.',k:R`nyata = [1, 1, 1, 0, 0, 0, 0, 0]
duga  = [1, 1, 0, 1, 0, 0, 0, 0]
metrics.confusion_matrix(nyata, duga)`,b:'Kiri bawah adalah yang luput (1 orang). Kanan atas adalah alarm palsu (1 orang).'},
{j:'Recall dan precision',t:'**Recall**: dari yang benar-benar iya, berapa yang tertangkap? **Precision**: dari yang ditandai, berapa yang benar?\n\nKalau luput itu mahal, utamakan recall. Kalau alarm palsu yang mahal, utamakan precision.',k:R`print("recall:", round(metrics.recall_score(nyata, duga), 2))
print("precision:", round(metrics.precision_score(nyata, duga), 2))`,b:'Tiga orang benar-benar iya, dua tertangkap: recall 2/3. Tiga ditandai, dua benar: precision 2/3.'},
{j:'Menggeser batas',t:'Peluang diubah menjadi keputusan dengan sebuah **batas**. `peluang >= 0.4` menghasilkan `True` atau `False`. Batas lebih rendah menangkap lebih banyak, tetapi alarm palsunya juga bertambah.',k:R`for batas in [0.4, 0.6]:
    d = peluang >= batas
    print(batas, "ditandai:", d.sum(), "| recall:", round(metrics.recall_score(y_uji, d), 2))`,b:'Batas terbaik tidak datang dari rumus umum, tetapi dari biaya tiap kesalahan di bisnismu.'},
{j:'ROC AUC',t:'AUC menjawab: kalau diambil satu pelanggan yang berhenti dan satu yang bertahan, seberapa sering model memberi peluang lebih tinggi ke yang berhenti? 0,5 sama dengan menebak acak, 1 berarti sempurna.\n\nAUC dihitung dari **peluang**, bukan dari tebakan 0/1.',k:R`print(metrics.roc_auc_score([0, 0, 1, 1], [0.1, 0.4, 0.35, 0.8]))`,b:'Ada 4 pasangan, dan 3 di antaranya terurut benar, jadi AUC-nya 0,75.'}],
19:[
{j:'Pohon keputusan',t:'Pohon bertanya berurutan: "keluhan lebih dari 2?", "lama di bawah 10 bulan?", sampai tiba di jawaban. Mudah dijelaskan, tetapi kalau dibiarkan sangat dalam, ia akan menghafal data latih.\n\n`max_depth` membatasi jumlah pertanyaannya.',k:R`from sklearn.tree import export_text
kolom = ["lama_bulan", "keluhan", "login_30hari"]
pohon = DecisionTreeClassifier(max_depth=2, random_state=0).fit(X_latih[kolom], y_latih)
print(export_text(pohon, feature_names=kolom))`,b:'Ikuti dari kiri ke kanan. Setiap cabang adalah jawaban ya atau tidak, dan `class` di ujungnya adalah tebakan.'},
{j:'Random forest',t:'Satu pohon mudah goyah. **Random forest** membuat banyak pohon dari potongan data yang berbeda, lalu mengambil suara bersama. Biasanya lebih stabil, tetapi lebih sulit dijelaskan.',k:R`hutan = RandomForestClassifier(n_estimators=30, max_depth=4, random_state=0).fit(X_latih[kolom], y_latih)
pd.Series(hutan.feature_importances_, index=kolom).round(2)`,b:'Angka ini menunjukkan seberapa sering fitur membantu memisahkan, dan jumlahnya 1. Ia tidak menunjukkan arah maupun sebab.'},
{j:'Overfitting',t:'Bandingkan skor latih dan uji. Keduanya rendah → model terlalu sederhana. Latih tinggi dan uji jauh lebih rendah → **overfitting**, model menghafal. Keduanya berdekatan dan baik → itu yang dicari.',k:R`dalam = DecisionTreeClassifier(random_state=0).fit(X_latih[kolom], y_latih)
print("dangkal:", round(pohon.score(X_latih[kolom], y_latih), 2), round(pohon.score(X_uji[kolom], y_uji), 2))
print("dalam:  ", round(dalam.score(X_latih[kolom], y_latih), 2), round(dalam.score(X_uji[kolom], y_uji), 2))`,b:'Angka kiri data latih, kanan data uji. Pohon yang dalam unggul di latihan tetapi kalah saat diuji.'},
{j:'Cross-validation',t:'Memilih model dengan data uji berulang kali membuat data uji ikut "dihafal". Gantinya, bagi data latih menjadi 5 bagian: latih di 4, uji di 1, lalu bergantian. `cross_val_score` melakukannya otomatis dan mengembalikan 5 skor.',k:R`s = cross_val_score(DecisionTreeClassifier(max_depth=3, random_state=0), X_latih[kolom], y_latih, cv=5, scoring="roc_auc")
print(s.round(3))
print("rata-rata:", round(s.mean(), 3))`,b:'Lihat rata-ratanya dan juga sebarannya. Selisih antar model yang lebih kecil dari sebaran ini belum meyakinkan.'}],
20:[
{j:'Curigai hasil yang terlalu bagus',t:'AUC di atas 0,95 pada masalah bisnis biasanya tanda kebocoran. Periksa tiap fitur dengan satu pertanyaan: **kapan kolom ini terisi?** Kalau setelah kejadian yang ditebak, buang.',k:R`print(df.loc[df["berhenti"] == 0, "alasan_berhenti"].notna().sum(), "pelanggan bertahan punya alasan")
print(df.loc[df["berhenti"] == 1, "alasan_berhenti"].notna().sum(), "pelanggan berhenti punya alasan")`,b:'Kolom ini memisahkan keduanya dengan sempurna karena diisi setelah pelanggan pergi.'},
{j:'Membuat daftar prioritas',t:'`assign` menambahkan kolom tanpa mengubah tabel aslinya. `nlargest(n, kolom)` mengambil n baris dengan nilai terbesar. Dari sini kamu mendapat daftar yang bisa langsung dipakai tim.',k:R`daftar = X_uji.assign(peluang=peluang.round(2))
daftar.nlargest(5, "peluang")[["lama_bulan", "keluhan", "login_30hari", "peluang"]]`,b:'Lihat ciri yang sama di baris teratas: keluhannya banyak dan jarang login.'},
{j:'Mengukur manfaat bagi bisnis',t:'Bandingkan dengan **memilih acak**. Kalau 25% pelanggan memang akan pergi, menghubungi 20 orang acak akan mengenai sekitar 5. Model berguna kalau daftarnya mengenai jauh lebih banyak.',k:R`tepat = daftar.assign(berhenti=y_uji).nlargest(20, "peluang")["berhenti"].sum()
print("dari daftar model:", tepat, "| perkiraan acak:", round(20 * y_uji.mean(), 1))`,b:'Kalimat untuk manajer: "Dari 20 orang di daftar ini, sekian memang akan pergi. Kalau memilih acak, hanya sekitar 5."'},
{j:'Membaca koefisien',t:'Pada regresi logistik dengan fitur yang sudah diskalakan, koefisien **positif** menaikkan peluang berhenti dan **negatif** menurunkannya. Makin jauh dari nol, makin besar pengaruhnya di dalam model.\n\n`model[-1]` adalah langkah terakhir pipeline, yaitu regresi logistiknya.',k:R`koef = pd.Series(model[-1].coef_[0], index=model[0].get_feature_names_out())
koef.sort_values().round(2).head(3)`,b:'Ini tiga yang paling menurunkan peluang berhenti. Ingat, ini pola dalam data, bukan bukti sebab-akibat.'}],
22:[
{j:'Kenapa datanya dipecah',t:'Kalau alamat pelanggan ditulis ulang di tiap pesanan, satu perubahan harus diperbaiki di banyak tempat. Karena itu data disimpan di beberapa tabel yang dihubungkan oleh **kunci**, seperti yang kamu pelajari di basis data.',k:R`print(pesanan.head(2))
print(item.head(2))`,b:'`id_pesanan` muncul di keduanya. Itulah penghubungnya.'},
{j:'Kunci unik dan kunci berulang',t:'`is_unique` memeriksa apakah nilainya tidak pernah berulang. Di tabel asalnya, kunci harus unik. Di tabel rinciannya, kunci boleh berulang, dan itu tanda hubungan **satu ke banyak**.',k:R`print("produk unik di tabel produk:", produk["id_produk"].is_unique)
print("produk unik di tabel item:", item["id_produk"].is_unique)
item.groupby("id_produk").size().describe().round(1)`,b:'Satu produk bisa muncul di banyak pesanan. Ringkasan di bawahnya menunjukkan seberapa sering.'},
{j:'Mencari yang tidak punya pasangan',t:'`a.isin(b)` memeriksa apakah tiap nilai `a` ada di dalam `b`. Tanda `~` membalik benar dan salah, sehingga `~a.isin(b)` berarti "yang tidak ada di b".',k:R`terpakai = produk["id_produk"].isin(item["id_produk"])
print("terjual:", terpakai.sum(), "| tidak pernah terjual:", (~terpakai).sum())`,b:'Periksa dua arah. Baris tanpa pasangan akan hilang diam-diam kalau tabelnya digabung dengan cara yang salah.'},
{j:'Merumuskan pertanyaan proyek',t:'Pertanyaan yang baik punya tiga hal: **siapa** yang memutuskan, **keputusan** apa, dan **ukuran** apa. "Menganalisis penjualan" terlalu luas. "Kategori mana yang ulasannya paling buruk karena telat, supaya tim gudang tahu mana yang didahulukan" bisa dikerjakan.',k:R`print(pesanan["status"].value_counts())
print(ulasan["skor"].mean().round(2))`,b:'Lihat dulu apa yang tersedia sebelum memilih pertanyaan. Kalau kolomnya tidak ada, pertanyaannya harus diubah.'}],
23:[
{j:'Merge menyambungkan tabel',t:'`a.merge(b, on="kunci")` mencocokkan baris yang kuncinya sama. `how` mengatur baris tanpa pasangan: `"inner"` (bawaan) membuangnya, `"left"` mempertahankan semua baris tabel kiri dan mengisi yang tidak ada dengan kosong.',k:R`a = pd.DataFrame({"id": [1, 2, 3], "kota": ["Jogja", "Solo", "Klaten"]})
b = pd.DataFrame({"id": [1, 2], "skor": [5, 3]})
print(a.merge(b, on="id"))
print(a.merge(b, on="id", how="left"))`,b:'Klaten hilang pada yang pertama, dan tetap ada dengan `NaN` pada yang kedua.'},
{j:'Baris yang berlipat ganda',t:'Kalau kunci berulang di tabel kanan, baris kiri akan **digandakan**. Totalnya jadi salah tanpa ada pesan error.\n\nBiasakan membandingkan `len()` sebelum dan sesudah.',k:R`ongkir = pd.DataFrame({"id": [1, 2], "ongkir": [10, 20]})
isi = pd.DataFrame({"id": [1, 1, 2], "barang": ["a", "b", "c"]})
g = ongkir.merge(isi, on="id")
print(g)
print("ongkir asli:", ongkir["ongkir"].sum(), "| setelah merge:", g["ongkir"].sum())`,b:'Ongkir pesanan 1 terhitung dua kali karena berisi dua barang.'},
{j:'Ringkas dulu, baru gabungkan',t:'Cara amannya: ubah tabel yang banyak menjadi **satu baris per kunci** dengan `groupby(..., as_index=False)`, lalu merge. `as_index=False` membuat kuncinya tetap menjadi kolom biasa sehingga bisa dipakai lagi.',k:R`banyak = item.groupby("id_pesanan", as_index=False)["jumlah"].sum()
g = pesanan.merge(banyak, on="id_pesanan")
print(len(pesanan), len(banyak), len(g))
g.groupby("status")["jumlah"].mean().round(2)`,b:'Ketiga angkanya sama, jadi tidak ada baris yang hilang atau berlipat ganda.'}],
24:[
{j:'Menghitung selisih waktu',t:'Dua kolom tanggal bisa langsung dikurangkan. Hasilnya berupa selang waktu, dan `.dt.days` mengubahnya menjadi jumlah hari.\n\n`.dt.to_period("M")` mengelompokkan tanggal per bulan.',k:R`contoh = pd.to_datetime(pd.Series(["2026-07-01", "2026-07-10"]))
akhir = pd.to_datetime(pd.Series(["2026-07-04", "2026-07-22"]))
print((akhir - contoh).dt.days.tolist())
pesanan.groupby(pesanan["tgl_pesan"].dt.to_period("M")).size()`,b:'Bulan terakhir lebih rendah karena datanya berhenti pada 28 Oktober, bukan karena pesanan turun. Selalu cek batas awal dan akhir data.'},
{j:'Kosong yang bermakna',t:'Sebelum mengisi atau membuang, cari tahu **pada baris seperti apa** nilai kosong itu muncul. Kalau kosongnya mengikuti kategori tertentu, kemungkinan besar itu informasi, bukan kesalahan.',k:R`pesanan["tgl_tiba"].isna().groupby(pesanan["wilayah"]).mean().round(3)`,b:'Menurut wilayah, proporsi kosongnya hampir sama. Coba kelompokkan menurut kolom lain untuk menemukan polanya.'},
{j:'Membuat kolom ya atau tidak',t:'Banyak pertanyaan bisnis menjadi mudah setelah diubah menjadi kolom benar/salah: telat atau tidak, mahal atau tidak. Rata-rata kolom itu adalah proporsinya, dan bisa digabung dengan `groupby`.\n\nPakai `.copy()` setelah menyaring, sebelum menambah kolom.',k:R`p = produk.copy()
p["mahal"] = p["harga"] > 400000
p.groupby("kategori")["mahal"].mean().round(2)`,b:'Angka 0,5 berarti separuh produk di kategori itu berharga di atas Rp400 ribu. Cek juga jumlah produknya, karena kelompok kecil mudah menyesatkan.'}],
25:[
{j:'Satu pertanyaan, satu ukuran utama',t:'Tentukan ukuran utamanya **sebelum** melihat hasil. Kalau mencoba sepuluh ukuran lalu melaporkan yang paling menarik, kamu sedang menemukan kebetulan.\n\nLaporkan rata-rata bersama jumlah datanya.',k:R`g = selesai.merge(ulasan, on="id_pesanan")
g.groupby("wilayah")["skor"].agg(["mean", "count"]).round(2)`,b:'Wilayah dengan data sedikit lebih mudah naik turun. Jangan terlalu yakin pada urutannya.'},
{j:'Memeriksa penjelasan lain',t:'Selisih yang terlihat bisa berasal dari faktor lain. Cara sederhana memeriksanya: bandingkan **di dalam** tiap kelompok faktor itu. Kalau selisihnya tetap ada di semua kelompok, faktor itu bukan penjelasan utamanya.\n\nTabel dua arah dibuat dengan `pivot_table`, atau `groupby` dua kolom lalu `.unstack()`.',k:R`g["cepat"] = g["lama"] <= 4
g.groupby(["janji_hari", "cepat"])["skor"].mean().unstack().round(2)`,b:'Baca per baris: pada janji kirim yang sama, apakah pesanan cepat tetap mendapat skor lebih tinggi?'},
{j:'Menguji lalu menyatakan keyakinan',t:'Gunakan uji t untuk rata-rata dan chi-square untuk proporsi, seperti hari 12. Setelah itu tulis hasilnya dengan bahasa biasa, dan pisahkan antara yang **sudah diperiksa** dan yang **belum**.',k:R`a = g[g["cepat"]]["skor"]
b = g[~g["cepat"]]["skor"]
print(round(a.mean() - b.mean(), 2))
stats.ttest_ind(a, b, equal_var=False).pvalue < 0.05`,b:'Contoh kalimat: "Pesanan cepat mendapat skor lebih tinggi, dan selisihnya sulit dijelaskan oleh kebetulan. Pengaruh jenis produk belum diperiksa."'}],
26:[
{j:'Jawaban di kalimat pertama',t:'Orang bisnis membaca dari atas dan sering berhenti di tengah. Susun: **jawaban → bukti → saran → batasan**. Cerita tentang proses cleaning ditaruh di lampiran.',k:R`print("Dari", len(selesai), "pesanan,", round(selesai["telat"].mean() * 100, 1), "persen telat.")`,b:'Kalimat pembuka yang baik bisa berdiri sendiri kalau ditempel di chat.'},
{j:'Tabel ringkas yang siap dibaca',t:'`agg(nama_baru=("kolom", "fungsi"))` membuat ringkasan dengan nama kolom yang langsung jelas. Bulatkan angkanya, karena desimal yang panjang memberi kesan ketelitian palsu.',k:R`selesai.groupby("janji_hari").agg(jumlah=("lama", "size"), rata_hari=("lama", "mean")).round(1)`,b:'Dua sampai empat kolom sudah cukup. Kalau tabelnya lebih lebar, pilih yang mendukung jawabanmu.'},
{j:'Satu grafik utama',t:'Pilih grafik yang membuktikan jawabanmu, urutkan, beri judul berupa temuan, dan beri satuan. Menyorot satu batang dengan warna berbeda membantu mata menemukan pesannya.',k:R`s = selesai.groupby("wilayah")["lama"].mean().sort_values()
s.plot(kind="barh", color=["#00875a" if v < s.max() else "#ff7a45" for v in s])
plt.title("Pengiriman ke " + s.idxmax() + " paling lama")
plt.xlabel("Rata-rata hari sampai")
plt.show()`,b:'Judulnya sudah menyebut temuan, dan warnanya menunjuk ke tempat yang sama.'}],
27:[
{j:'Kerangka presentasi 10 menit',t:'1 menit **masalah**, 1 menit **jawaban**, 5 menit **bukti**, 2 menit **saran**, 1 menit **batasan**. Satu slide memuat satu pesan, dan judul slidenya adalah pesan itu.\n\nMulai dari akibatnya bagi bisnis, bukan dari datanya.',k:R`g = selesai.merge(ulasan, on="id_pesanan")
g["buruk"] = g["skor"] <= 2
(g.groupby("telat")["buruk"].mean() * 100).round(1)`,b:'Pembuka yang kuat: "Pesanan telat jauh lebih sering mendapat ulasan buruk", lalu sebutkan dua angkanya.'},
{j:'Pertanyaan yang hampir selalu muncul',t:'Siapkan jawaban untuk lima hal: Dari mana datanya? Seberapa yakin? Apakah ada penjelasan lain? Berapa biayanya? Apa langkah pertama?\n\nKalau belum tahu, jawab dengan tiga bagian: apa yang sudah diperiksa, apa yang belum, dan bagaimana kamu akan mencari tahu.',k:R`print("data:", selesai["tgl_pesan"].min().date(), "sampai", selesai["tgl_pesan"].max().date())
print("punya ulasan:", round(len(g) / len(selesai) * 100), "persen pesanan selesai")`,b:'Dua angka ini menjawab "dari mana datanya" dan sekaligus menunjukkan batasannya: tidak semua pembeli memberi ulasan.'}]
};
