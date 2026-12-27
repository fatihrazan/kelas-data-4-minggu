import { R } from './alat.mjs';
// Kunci dihitung dari dataset yang dimuat peserta. t: angka | teks | pil. cara = cara mengerjakan, ditampilkan setelah dikirim.
const n = (id, q, cara, tol) => ({ id, q, t: 'angka', cara, tol }), t = (id, q, cara) => ({ id, q, t: 'teks', cara }), p = (id, q, o, a, cara) => ({ id, q, o, a, t: 'pil', cara });
const K = 'https://www.kaggle.com/datasets/';
export default [
{ m:1, judul:'Karyawan yang pergi', ds:'IBM HR Analytics Attrition', url:K+'pavansubhasht/ibm-hr-analytics-attrition-dataset', berkas:['WA_Fn-UseC_-HR-Employee-Attrition.csv'], wajib:['Age','Attrition','Department','MonthlyIncome','OverTime','JobSatisfaction'], alat:'Excel atau Google Sheets',
  cerita:'Direktur SDM ingin tahu siapa yang paling sering keluar. Kerjakan dengan rumus, tanpa pivot.',
  kunci:R`k = kunci
k["1"] = (df["Attrition"] == "Yes").sum()
k["2"] = (df["Attrition"] == "Yes").mean() * 100
k["3"] = df[df["Department"] == "Sales"]["MonthlyIncome"].mean()
k["4"] = ((df["Attrition"] == "Yes") & (df["OverTime"] == "Yes")).sum()
k["5"] = (df[df["OverTime"] == "Yes"]["Attrition"] == "Yes").mean() * 100
k["6"] = (df["MonthlyIncome"] >= 10000).sum()`,
  soal:[n('1','Berapa karyawan yang keluar (`Attrition` = Yes)?','`COUNTIF(kolom, "Yes")`'),n('2','Berapa **persen** karyawan yang keluar?','`COUNTIF ÷ COUNTA × 100`',.006),n('3','Rata-rata `MonthlyIncome` di departemen **Sales**?','`AVERAGEIFS(pendapatan, departemen, "Sales")`',.002),n('4','Berapa yang keluar **dan** sering lembur (`OverTime` = Yes)?','`COUNTIFS` dengan dua syarat'),n('5','Dari yang **sering lembur**, berapa **persen** yang keluar?','Pembaginya hanya karyawan yang lembur, bukan semua karyawan.',.006),n('6','Berapa karyawan berpendapatan **minimal 10.000**?','`COUNTIF(kolom, ">=10000")`'),
  p('7','`=SUMIFS(A:A, B:B, "Sales")` menghasilkan 0, padahal datanya ada. Dugaan pertama?',['Kolom A berisi angka yang tersimpan sebagai teks','Excel rusak','SUMIFS tidak untuk teks','Kurang tanda $'],0,'Angka berupa teks dianggap nol saat dijumlahkan.'),p('8','Rumus persen disalin ke bawah dan hasilnya `#DIV/0!`. Penyebabnya?',['Sel pembaginya ikut bergeser ke sel kosong','Salah nama fungsi','Data terlalu banyak','Kurang tanda kutip'],0,'Kunci pembaginya dengan `$`.')],
  uraian:'Tulis 2 temuan dengan angka dan 1 saran untuk direktur SDM. Sebutkan satu hal yang **tidak** bisa disimpulkan dari data ini.', rubrik:['Dua temuan dengan angka yang benar','Saran mengikuti temuan dan bisa dilakukan','Batasannya jujur, misalnya sebab belum terbukti'] },
{ m:2, judul:'Pasar gim dunia', ds:'Video Game Sales', url:K+'gregorut/videogamesales', berkas:['vgsales.csv'], wajib:['Name','Platform','Year','Genre','Publisher','NA_Sales','EU_Sales','JP_Sales','Global_Sales'], alat:'PivotTable di Excel atau Sheets',
  cerita:'Studio gim lokal ingin tahu genre dan pasar mana yang menarik. Kerjakan dengan pivot. Penjualan dalam juta kopi.',
  kunci:R`g = df.groupby("Genre")[["NA_Sales", "EU_Sales", "JP_Sales", "Global_Sales"]].sum()
k = kunci
k["1"] = g["Global_Sales"].idxmax()
k["2"] = g["JP_Sales"].idxmax()
k["3"] = df.groupby("Platform")["Global_Sales"].sum().max()
k["4"] = df.groupby("Year")["Name"].count().idxmax()
k["5"] = g.loc["Sports", "EU_Sales"] / g.loc["Sports", "Global_Sales"] * 100
k["6"] = df.groupby("Genre")["Global_Sales"].mean().idxmax()`,
  soal:[t('1','`Genre` dengan total `Global_Sales` terbesar?','Baris: Genre, Nilai: jumlah Global_Sales'),t('2','`Genre` dengan total penjualan terbesar di **Jepang**?','Ganti nilainya menjadi JP_Sales'),n('3','Berapa total `Global_Sales` **platform** terlaris? (juta kopi)','Baris: Platform, urutkan menurun',.003),n('4','Tahun berapa jumlah **judul** gim paling banyak?','Nilai: hitung Name, bukan jumlah penjualan'),n('5','Untuk genre **Sports**, berapa **persen** penjualan global yang berasal dari **Eropa**?','EU_Sales ÷ Global_Sales pada baris Sports',.01),t('6','Genre dengan **rata-rata** `Global_Sales` per judul tertinggi?','Ubah ringkasannya menjadi Rata-rata'),
  p('7','Genre dengan total terbesar berbeda dari genre dengan rata-rata terbesar. Artinya?',['Data salah','Genre pertama punya jauh lebih banyak judul','Rata-rata selalu lebih benar','Pivot belum dimuat ulang'],1,'Total dipengaruhi banyaknya judul.'),p('8','Untuk membandingkan **komposisi** pasar tiap genre, tampilkan nilai sebagai?',['Jumlah','Persen dari total baris','Peringkat','Hitung'],1,'Tiap genre menjadi 100% sehingga komposisinya sebanding.')],
  uraian:'Genre apa yang kamu sarankan untuk studio lokal yang menyasar Jepang? Beri alasan dengan 2 angka dan 1 risiko.', rubrik:['Rekomendasi jelas dengan dua angka','Mempertimbangkan total dan rata-rata','Menyebut risiko atau data yang sudah lama'] },
{ m:3, judul:'Isi katalog Netflix', ds:'Netflix Movies and TV Shows', url:K+'shivamb/netflix-shows', berkas:['netflix_titles.csv'], wajib:['show_id','type','title','director','country','date_added','release_year','rating','duration'], alat:'SQL', sql:1,
  cerita:'Tim konten ingin memahami katalognya. Kerjakan dengan SQL pada tabel `netflix_titles`.',
  kunci:R`k = kunci
k["1"] = (df["type"] == "Movie").sum()
k["2"] = df["director"].isna().sum()
k["3"] = (df["type"] == "TV Show").mean() * 100
k["4"] = df["rating"].value_counts().idxmax()
k["5"] = (df["release_year"] >= 2018).sum()
k["6"] = df["release_year"].value_counts().idxmax()`,
  soal:[n('1','Berapa judul bertipe **Movie**?',"`COUNT(*) ... WHERE type = 'Movie'`"),n('2','Berapa judul yang **sutradaranya kosong**?','`WHERE director IS NULL`'),n('3','Berapa **persen** judul bertipe **TV Show**?','`AVG(CASE WHEN ... THEN 1.0 ELSE 0 END) * 100`',.006),t('4','`rating` apa yang paling banyak?','`GROUP BY rating ORDER BY COUNT(*) DESC LIMIT 1`'),n('5','Berapa judul yang dirilis **2018 atau sesudahnya**?','`release_year >= 2018`'),n('6','Tahun rilis mana yang judulnya paling banyak?','`GROUP BY release_year`'),
  p('7',"`WHERE director = NULL` mengembalikan 0 baris. Kenapa?",['Tidak ada yang kosong','NULL tidak bisa dibandingkan dengan `=`','Harus huruf kecil','Harus memakai HAVING'],1,'Pakai `IS NULL`.'),p('8','Kamu ingin negara dengan lebih dari 200 judul. Syarat itu ditulis di?',['WHERE','HAVING','ORDER BY','LIMIT'],1,'Syaratnya pada hasil hitungan kelompok.')],
  uraian:'Beberapa judul mencantumkan banyak negara dalam satu sel. Jelaskan masalahnya saat menghitung judul per negara, dan bagaimana kamu menanganinya.', rubrik:['Menjelaskan bahwa satu sel berisi beberapa negara','Mengusulkan pemecahan atau aturan yang jelas','Menyebut akibat pilihannya, misalnya judul terhitung lebih dari sekali'] },
{ m:4, judul:'Restoran pizza', ds:'Pizza Place Sales', url:K+'mysarahmadbhat/pizza-place-sales', berkas:['orders.csv','order_details.csv','pizzas.csv','pizza_types.csv'], wajib:[], alat:'SQL', sql:1,
  cerita:'Empat tabel, satu restoran, satu tahun. Muat keempat file sekaligus atau .zip-nya. Nama tabel: `orders`, `order_details`, `pizzas`, `pizza_types`.',
  kunci:R`x = order_details.merge(pizzas, on="pizza_id").merge(pizza_types, on="pizza_type_id")
x["n"] = x["quantity"] * x["price"]
k = kunci
k["1"] = x["n"].sum()
k["2"] = len(orders)
k["3"] = x["n"].sum() / len(orders)
k["4"] = x.groupby("category")["n"].sum().idxmax()
k["5"] = x.groupby("name")["quantity"].sum().idxmax()
k["6"] = x[x["size"] == "L"]["n"].sum() / x["n"].sum() * 100`,
  soal:[n('1','Berapa **total pendapatan** setahun?','JOIN `order_details` dengan `pizzas`, lalu `SUM(quantity * price)`',.002),n('2','Berapa banyak **pesanan**?','`COUNT(*)` dari `orders`'),n('3','Berapa rata-rata nilai **per pesanan**?','Total pendapatan ÷ pesanan unik',.004),t('4','`category` dengan pendapatan terbesar?','JOIN tiga tabel, `GROUP BY category`'),t('5','Nama pizza (`name`) dengan **jumlah** terjual terbanyak?','`SUM(quantity)`, bukan `COUNT(*)`'),n('6','Berapa **persen** pendapatan dari ukuran **L**?','`SUM(CASE WHEN size = \'L\' ...) * 100 / SUM(...)`',.006),
  p('7','Setelah `orders JOIN order_details`, `COUNT(*)` lebih besar dari banyaknya pesanan. Kenapa?',['Data rusak','Satu pesanan berisi beberapa baris detail','JOIN salah arah','Ada pesanan palsu'],1,'Pakai `COUNT(DISTINCT order_id)`.'),p('8','Mencari pizza yang **tidak pernah** terjual memakai?',['INNER JOIN','LEFT JOIN lalu `IS NULL`','CROSS JOIN','UNION'],1,'LEFT JOIN mempertahankan pizza tanpa penjualan.')],
  uraian:'Pemilik ingin menghapus 5 pizza dari menu. Jelaskan cara memilihnya dan data apa lagi yang kamu perlukan.', rubrik:['Memakai angka penjualan atau pendapatan','Mempertimbangkan biaya bahan atau margin','Menyebut risiko, misalnya pelanggan setia'] },
{ m:5, judul:'Pelanggan toko Inggris', ds:'E-Commerce Data (UK retailer)', url:K+'carrie1/ecommerce-data', berkas:['data.csv'], wajib:['InvoiceNo','StockCode','Quantity','InvoiceDate','UnitPrice','CustomerID','Country'], alat:'SQL', sql:1,
  cerita:'Transaksi nyata toko daring di Inggris, tabelnya bernama `data`. Nota yang diawali **C** adalah pembatalan. **Penjualan sah** = `Quantity` > 0, `UnitPrice` > 0, dan nota tidak diawali C.',
  kunci:R`df["b"] = df["InvoiceNo"].astype(str).str.startswith("C")
s = df[(df["Quantity"] > 0) & (df["UnitPrice"] > 0) & ~df["b"]].copy()
s["n"] = s["Quantity"] * s["UnitPrice"]
c = s.dropna(subset=["CustomerID"])
o = c.groupby("CustomerID")["InvoiceNo"].nunique()
r = c.groupby("CustomerID")["n"].sum().sort_values(ascending=False)
k = kunci
k["1"] = df[df["b"]]["InvoiceNo"].nunique()
k["2"] = s["n"].sum()
k["3"] = s.groupby("Country")["n"].sum().drop("United Kingdom").idxmax()
k["4"] = (o > 1).mean() * 100
k["5"] = df["CustomerID"].isna().mean() * 100
k["6"] = r.head(10).sum() / r.sum() * 100`,
  soal:[n('1','Berapa **nota pembatalan** unik?',"`COUNT(DISTINCT InvoiceNo) ... WHERE InvoiceNo LIKE 'C%'`"),n('2','Berapa total nilai **penjualan sah**?','`SUM(Quantity * UnitPrice)` dengan tiga syarat',.003),t('3','Selain United Kingdom, **negara** mana yang penjualan sahnya terbesar?','`GROUP BY Country ORDER BY ... DESC`'),n('4','Dari pelanggan ber-ID pada penjualan sah, berapa **persen** yang punya **lebih dari 1 nota**?','CTE nota unik per pelanggan, lalu persennya',.01),n('5','Berapa **persen baris** di seluruh data yang `CustomerID`-nya kosong?','`AVG(CASE WHEN CustomerID IS NULL ...) * 100`',.006),n('6','Berapa **persen** penjualan sah ber-ID yang berasal dari **10 pelanggan teratas**?','CTE total per pelanggan, `ROW_NUMBER`, lalu porsinya',.01),
  p('7','Kenapa window function dipilih untuk "pesanan terakhir tiap pelanggan"?',['Lebih cepat ditulis','Baris aslinya tetap ada, jadi kolom lain ikut terbawa','GROUP BY tidak bisa MAX','Wajib untuk tanggal'],1,'`GROUP BY` menciutkan baris.'),p('8','Seperempat baris tidak punya CustomerID. Dampaknya pada analisis pelanggan berulang?',['Tidak ada','Hasilnya hanya mewakili pelanggan yang tercatat','Penjualannya jadi nol','Harus diisi dengan 0'],1,'Sebutkan batasan ini di laporan.')],
  uraian:'Rancang satu program untuk pelanggan teratas dan satu untuk yang baru sekali membeli. Sebutkan ukuran keberhasilannya.', rubrik:['Dua program untuk dua kelompok berbeda','Memakai angka dari kueri','Ada ukuran keberhasilan dan waktunya'] },
{ m:6, judul:'Harga alpukat', ds:'Avocado Prices', url:K+'neuromusic/avocado-prices', berkas:['avocado.csv'], wajib:['Date','AveragePrice','Total Volume','type','year','region'], alat:'Python (NumPy dan pandas dasar)',
  cerita:'Pemasok alpukat ingin tahu kapan dan di mana harganya baik.',
  kunci:R`k = kunci
k["1"] = df["AveragePrice"].mean()
k["2"] = df["AveragePrice"].std()
g = df.groupby("type")["AveragePrice"].mean()
k["3"] = g["organic"] - g["conventional"]
k["4"] = np.average(df["AveragePrice"], weights=df["Total Volume"])
k["5"] = (df["AveragePrice"] > 2).sum()
k["6"] = df.groupby("region")["AveragePrice"].mean().idxmax()`,
  soal:[n('1','Rata-rata `AveragePrice` semua baris?','`df["AveragePrice"].mean()`',.004),n('2','**Standar deviasi** `AveragePrice`?','`.std()`',.01),n('3','Selisih rata-rata harga **organic − conventional**?','Rata-rata per `type`, lalu dikurangkan',.01),n('4','Rata-rata harga **tertimbang** menurut `Total Volume`?','`np.average(harga, weights=volume)`',.004),n('5','Berapa baris yang harganya **di atas 2**?','`(harga > 2).sum()`'),t('6','`region` dengan rata-rata harga tertinggi?','`groupby("region")` lalu `idxmax()`'),
  p('7','Rata-rata tertimbang lebih rendah daripada rata-rata biasa. Artinya?',['Ada data hilang','Volume terbesar terjadi pada harga yang lebih murah','Harga salah catat','Standar deviasinya besar'],1,'Bobot menarik rata-rata ke harga yang paling banyak terjual.'),p('8','`df["AveragePrice"].mean` tanpa kurung menghasilkan?',['Rata-rata','Keterangan fungsi, bukan angkanya','Error','Median'],1,'Fungsi harus dipanggil dengan `()`.')],
  uraian:'Buat fungsi `ringkas(region)` yang mengembalikan rata-rata harga, volume total, dan bulan termurah. Tempel kodenya dan jelaskan satu keputusan yang kamu ambil.', rubrik:['Fungsinya memakai parameter dan `return`','Ketiga nilai dihitung benar','Ada penjelasan keputusan'] },
{ m:7, judul:'Pembatalan hotel', ds:'Hotel Booking Demand', url:K+'jessemostipak/hotel-booking-demand', berkas:['hotel_bookings.csv'], wajib:['hotel','is_canceled','lead_time','adr','country','market_segment','arrival_date_month'], alat:'Python (pandas)',
  cerita:'Grup hotel kehilangan uang karena pembatalan. Pakai data apa adanya, belum perlu dibersihkan.',
  kunci:R`k = kunci
k["1"] = df["is_canceled"].mean() * 100
k["2"] = df.groupby("hotel")["is_canceled"].mean().idxmax()
k["3"] = df[df["is_canceled"] == 1]["lead_time"].median()
k["4"] = df["country"].value_counts().idxmax()
k["5"] = df[(df["hotel"] == "Resort Hotel") & (df["is_canceled"] == 0)]["adr"].mean()
s = df.groupby("market_segment").agg(n=("is_canceled", "size"), b=("is_canceled", "mean"))
k["6"] = s[s["n"] > 1000]["b"].idxmax()`,
  soal:[n('1','Berapa **persen** pesanan yang dibatalkan?','Rata-rata `is_canceled` × 100',.006),t('2','`hotel` mana yang tingkat pembatalannya lebih tinggi?','`groupby("hotel")["is_canceled"].mean()`'),n('3','Median `lead_time` pesanan yang **dibatalkan**?','Saring dulu, lalu `.median()`'),t('4','`country` (kode) asal tamu terbanyak?','`value_counts().idxmax()`'),n('5','Rata-rata `adr` di **Resort Hotel** untuk pesanan yang **tidak** batal?','Dua syarat dengan `&` dan kurung',.004),t('6','`market_segment` dengan tingkat pembatalan tertinggi, di antara segmen berisi **lebih dari 1.000** pesanan?','`agg` dua ukuran, saring, `idxmax()`'),
  p('7','Kenapa segmen kecil dikeluarkan di soal 6?',['Supaya cepat','Persentase dari sedikit data mudah melonjak karena kebetulan','Datanya rahasia','pandas tidak bisa menghitungnya'],1,'Selalu lihat jumlah data di belakang persentase.'),p('8','`df[df.a > 1 & df.b < 5]` error. Perbaikannya?',['Pakai `and`','Beri kurung di tiap syarat','Pakai `=`','Hapus `df`'],1,'`&` dikerjakan sebelum perbandingan.')],
  uraian:'Tulis 3 temuan dan 1 saran untuk mengurangi kerugian akibat pembatalan.', rubrik:['Tiga temuan dengan angka','Saran terkait temuan','Menyebut batasan data'] },
{ m:8, judul:'Memeriksa hasil scraping', ds:'Amazon Top 50 Bestselling Books', url:K+'sootersaalu/amazon-top-50-bestselling-books-2009-2019', berkas:['bestsellers with categories.csv'], wajib:['Name','Author','User Rating','Reviews','Price','Year','Genre'], alat:'Python',
  cerita:'Data ini dikumpulkan dari halaman web. Periksa mutunya sebelum dipakai: 50 buku per tahun, 2009 sampai 2019.',
  kunci:R`k = kunci
k["1"] = len(df)
k["2"] = df["Name"].nunique()
k["3"] = (df["Price"] == 0).sum()
k["4"] = df["Name"].value_counts().max()
u = df.drop_duplicates("Name")
k["5"] = u["Author"].value_counts().max()
k["6"] = (df["Genre"] == "Fiction").mean() * 100`,
  soal:[n('1','Berapa **baris** datanya? Cocokkan dengan 50 × 11 tahun.','`len(df)`'),n('2','Berapa **judul unik**?','`df["Name"].nunique()`'),n('3','Berapa baris yang harganya **0**?','`(df["Price"] == 0).sum()`'),n('4','Paling banyak, satu judul muncul **berapa kali**?','`value_counts().max()`'),n('5','Setelah tiap judul diambil sekali, penulis terbanyak punya **berapa judul**?','`drop_duplicates("Name")`, lalu hitung `Author`'),n('6','Berapa **persen baris** bergenre **Fiction**?','`(df["Genre"] == "Fiction").mean() * 100`',.006),
  p('7','Judul yang sama muncul di beberapa tahun. Itu duplikat yang harus dibuang?',['Selalu','Tergantung pertanyaannya: per tahun dipertahankan, per buku diambil sekali','Tidak pernah','Hanya kalau harganya sama'],1,'Arti satu baris di sini adalah "buku di daftar tahun itu".'),p('8','Harga 0 paling mungkin berarti?',['Buku rusak','Gratis (e-book) atau gagal terbaca, perlu dicek','Pasti kesalahan','Harga dalam mata uang lain'],1,'Buka beberapa contohnya sebelum memutuskan.')],
  uraian:'Tulis rencana scraping yang sopan untuk memperbarui data ini tiap bulan: yang diambil, jeda, pemeriksaan, dan yang kamu cek sebelum mulai.', rubrik:['Menyebut robots.txt dan ketentuan layanan','Ada jeda dan penyimpanan hasil','Ada pemeriksaan otomatis'] },
{ m:9, judul:'Aplikasi yang berantakan', ds:'Google Play Store Apps', url:K+'lava18/google-play-store-apps', berkas:['googleplaystore.csv'], wajib:['App','Category','Rating','Reviews','Size','Installs','Type','Price'], alat:'Python',
  cerita:'Hampir semua kolom angkanya berupa teks. Bersihkan dulu: buang **duplikat persis**, lalu buang baris yang `Category`-nya `1.9` (kolomnya bergeser). Pakai data bersih mulai soal 2.',
  kunci:R`k = kunci
k["1"] = df.duplicated().sum()
d = df.drop_duplicates()
d = d[d["Category"] != "1.9"].copy()
d["i"] = pd.to_numeric(d["Installs"].str.replace("+", "", regex=False).str.replace(",", "", regex=False), errors="coerce")
d["h"] = pd.to_numeric(d["Price"].str.replace("$", "", regex=False), errors="coerce")
k["2"] = len(d)
k["3"] = (d["i"] >= 1000000).sum()
k["4"] = d["h"].max()
k["5"] = d["Rating"].astype(float).isna().sum()
k["6"] = d.groupby("Category")["i"].median().idxmax()`,
  soal:[n('1','Berapa **duplikat persis**?','`df.duplicated().sum()`'),n('2','Setelah dibersihkan, berapa **baris** tersisa?','Buang duplikat, lalu buang `Category == "1.9"`'),n('3','Berapa aplikasi dengan `Installs` **minimal 1.000.000**?','Buang `+` dan koma, ubah ke angka'),n('4','Berapa **harga tertinggi** (dolar)?','Buang `$`, ubah ke angka',.003),n('5','Berapa aplikasi yang **ratingnya kosong**?','`isna().sum()`'),t('6','`Category` dengan **median** `Installs` tertinggi?','`groupby` lalu `median().idxmax()`'),
  p('7','Baris berkategori `1.9` terjadi karena?',['Kategori baru','Satu nilai hilang sehingga kolom lain bergeser ke kiri','Kesalahan pandas','Aplikasi dihapus'],1,'Lihat isi barisnya: rating muncul di kolom kategori.'),p('8','Kolom `Size` berisi "Varies with device". Tindakan yang tepat?',['Isi dengan 0','Jadikan kosong dan laporkan jumlahnya','Hapus aplikasinya','Isi dengan 100'],1,'Nol akan dianggap ukuran sungguhan.')],
  uraian:'Tulis catatan cleaning: 4 keputusan, alasannya, dan jumlah baris yang terdampak.', rubrik:['Empat keputusan','Tiap keputusan punya alasan','Ada jumlah baris'] },
{ m:10, judul:'Biaya asuransi', ds:'Medical Cost Personal Datasets', url:K+'mirichoi0218/insurance', berkas:['insurance.csv'], wajib:['age','sex','bmi','children','smoker','region','charges'], alat:'Python',
  cerita:'Perusahaan asuransi ingin memahami apa yang terkait dengan biaya klaim.',
  kunci:R`k = kunci
k["1"] = df["charges"].median()
k["2"] = df["charges"].mean() - df["charges"].median()
g = df.groupby("smoker")["charges"].mean()
k["3"] = g["yes"] / g["no"]
k["4"] = df["age"].corr(df["charges"])
n = df[df["smoker"] == "no"]
k["5"] = n["age"].corr(n["charges"])
k["6"] = 1.96 * df["charges"].std() / np.sqrt(len(df))`,
  soal:[n('1','Median `charges`?','`.median()`',.002),n('2','Berapa selisih rata-rata dikurangi median `charges`?','Tanda sebaran miring ke kanan',.004),n('3','Rata-rata biaya perokok **berapa kali** bukan perokok?','Rata-rata per kelompok, lalu dibagi',.01),n('4','Korelasi `age` dan `charges` pada semua data?','`df["age"].corr(df["charges"])`',.01),n('5','Korelasi yang sama, tetapi **hanya bukan perokok**?','Saring dulu, lalu hitung korelasinya',.01),n('6','**Margin** interval 95% rata-rata `charges` (setengah lebar)?','1,96 × std ÷ akar n',.01),
  p('7','Korelasi menguat setelah perokok dikeluarkan. Kenapa?',['Datanya lebih sedikit','Kelompok perokok menambah variasi yang menutupi pola umur','Umur menyebabkan merokok','Kesalahan hitung'],1,'Faktor ketiga bisa menyamarkan hubungan.'),p('8','Laporan untuk "biaya yang biasa dibayar" sebaiknya memakai?',['Rata-rata','Median','Maksimum','Total'],1,'Sebarannya miring ke kanan.')],
  uraian:'Tulis 3 temuan EDA, termasuk satu grafik yang akan kamu tampilkan beserta empat kalimat pembacaannya.', rubrik:['Tiga temuan dengan angka','Pilihan grafik tepat','Empat kalimat: sumbu, pola, janggal, arti'] },
{ m:11, judul:'Apakah iklannya bekerja?', ds:'Marketing A/B Testing', url:K+'faviovaz/marketing-ab-testing', berkas:['marketing_AB.csv'], wajib:['test group','converted','total ads','most ads day','most ads hour'], alat:'Python',
  cerita:'Sebagian pengguna melihat iklan (`ad`), sebagian melihat pengumuman layanan publik (`psa`). Persentase ditulis dalam persen.',
  kunci:R`df["c"] = df["converted"].astype(str).str.lower().isin(["true", "1"]).astype(int)
g = df.groupby("test group")["c"].agg(["mean", "count"])
a, n1 = g.loc["ad"]
b, n2 = g.loc["psa"]
k = kunci
k["1"] = n1 / len(df) * 100
k["2"] = a * 100
k["3"] = (a - b) * 100
k["4"] = (a / b - 1) * 100
k["5"] = (a - b - 1.96 * np.sqrt(a * (1 - a) / n1 + b * (1 - b) / n2)) * 100
k["6"] = df.groupby("most ads day")["c"].mean().idxmax()`,
  soal:[n('1','Berapa **persen** pengguna yang masuk grup `ad`?','`value_counts(normalize=True)`',.004),n('2','Tingkat konversi grup `ad`?','Rata-rata `converted`',.006),n('3','Selisih konversi (ad − psa) dalam **poin persen**?','Dikurangkan, bukan dibagi',.015),n('4','**Kenaikan relatif** ad dibanding psa, dalam persen?','(ad ÷ psa − 1) × 100',.02),n('5','**Batas bawah** interval 95% selisihnya, dalam poin persen?','Selisih − 1,96 × galat baku selisih',.03),t('6','`most ads day` dengan konversi tertinggi?','`groupby` lalu `idxmax()`'),
  p('7','Batas bawah intervalnya di atas nol. Artinya?',['Iklan pasti untung','Data mendukung adanya kenaikan, besarnya minimal kira-kira sebesar batas itu','Peluang berhasil 95%','Percobaan gagal'],1,'Untung atau tidaknya masih bergantung pada biaya iklan.'),p('8','Yang melihat 200 iklan lebih sering membeli. Perbanyak iklan?',['Ya','Belum, banyaknya iklan tidak diacak','Ya, sampai 1.000','Hentikan iklan'],1,'Pengguna aktif melihat lebih banyak iklan dan memang lebih sering membeli.')],
  uraian:'Tulis keputusan untuk kepala pemasaran: lanjut, ubah, atau berhenti, dengan angka, keyakinan, dan data yang masih dibutuhkan.', rubrik:['Keputusan jelas dengan angka','Menyebut keyakinan atau interval','Menyebut biaya iklan sebagai data yang kurang'] },
{ m:12, judul:'Penyewaan sepeda', ds:'Bike Sharing Dataset', url:K+'lakshmi25npathi/bike-sharing-dataset', berkas:['day.csv'], wajib:['dteday','season','workingday','weathersit','temp','casual','registered','cnt'], alat:'Python (visualisasi)',
  cerita:'Operator sepeda kota ingin satu halaman grafik. Pakai `day.csv`. `casual` + `registered` = `cnt`.',
  kunci:R`k = kunci
k["1"] = df["cnt"].sum()
k["2"] = df["registered"].sum() / df["cnt"].sum() * 100
g = df.groupby("workingday")["casual"].mean()
k["3"] = g[0] / g[1]
k["4"] = df["temp"].corr(df["cnt"])
k["5"] = df.groupby("season")["cnt"].mean().idxmax()
k["6"] = df.groupby("weathersit")["cnt"].mean().max() - df.groupby("weathersit")["cnt"].mean().min()`,
  soal:[n('1','Total penyewaan (`cnt`)?','`.sum()`'),n('2','Berapa **persen** penyewaan oleh pengguna `registered`?','Total registered ÷ total cnt',.006),n('3','Rata-rata `casual` di hari libur/akhir pekan **berapa kali** hari kerja?','`groupby("workingday")`: 0 dibagi 1',.01),n('4','Korelasi `temp` dan `cnt`?','`.corr()`',.01),n('5','`season` (nomor 1 sampai 4) dengan rata-rata `cnt` tertinggi?','`groupby("season")`'),n('6','Selisih rata-rata `cnt` antara cuaca terbaik dan terburuk (`weathersit`)?','Rata-rata per cuaca, maksimum − minimum',.006),
  p('7','Grafik terbaik untuk tren penyewaan dua tahun?',['Pie','Garis harian dengan rata-rata bergerak','Batang 731 hari','Boxplot'],1,'Rata-rata bergerak meredam naik turun harian.'),p('8','Grafik untuk hubungan suhu dan penyewaan?',['Scatter plot','Line chart menurut nomor baris','Pie','Histogram suhu'],0,'Dua angka per hari.')],
  uraian:'Rancang satu halaman dengan 3 grafik untuk operator. Untuk tiap grafik tulis: jenis, sumbu, judul berupa temuan, dan keputusan yang didukung.', rubrik:['Tiga grafik dengan jenis yang tepat','Judul berupa temuan','Ada keputusan untuk tiap grafik'] },
{ m:13, judul:'Kenapa labanya kecil?', ds:'Superstore', url:K+'vivek468/superstore-dataset-final', berkas:['Sample - Superstore.csv'], wajib:['Order ID','Sales','Profit','Discount','Sub-Category','Region'], alat:'Tableau Public',
  cerita:'Buat dasbor di Tableau Public untuk menemukan penyebab laba kecil, lalu jawab dari sana. Margin = total `Profit` ÷ total `Sales`.',
  kunci:R`k = kunci
k["1"] = df["Profit"].sum() / df["Sales"].sum() * 100
k["2"] = df["Order ID"].nunique()
k["3"] = df.groupby("Sub-Category")["Profit"].sum().idxmin()
g = df.groupby("Region")[["Profit", "Sales"]].sum()
k["4"] = (g["Profit"] / g["Sales"]).idxmin()
k["5"] = df[df["Discount"] > 0.3]["Profit"].sum()
k["6"] = (df["Profit"] < 0).mean() * 100`,
  soal:[n('1','Margin laba keseluruhan, dalam persen?','`SUM([Profit]) / SUM([Sales])`',.006),n('2','Berapa pesanan unik?','`COUNTD([Order ID])`'),t('3','`Sub-Category` dengan total laba terendah?','Batang diurutkan, perhatikan sisi negatif'),t('4','`Region` dengan **margin** terendah?','Pakai calculated field margin, bukan total laba'),n('5','Total laba dari baris dengan `Discount` **di atas 0,3**?','Filter Discount > 0,3',.006),n('6','Berapa **persen baris** yang rugi?','`SUM(IF [Profit] < 0 THEN 1 ELSE 0 END) / COUNT([Row ID])`',.006),
  p('7','Kenapa margin harus dihitung `SUM/SUM`, bukan rata-rata margin per baris?',['Lebih cepat','Rata-rata per baris memberi bobot sama pada transaksi kecil dan besar','Tableau tidak bisa AVG','Hasilnya selalu sama'],1,'Rasio dari total mencerminkan uang yang sebenarnya.'),p('8','Tampilan terpenting di dasbor diletakkan di?',['Kanan bawah','Kiri atas','Tengah bawah','Halaman kedua'],1,'Pembaca mulai dari kiri atas.')],
  uraian:'Tempel tautan dasbormu. Tulis penyebab utama, bukti, 2 saran, dan 1 risiko.', rubrik:['Tautan dasbor bisa dibuka','Penyebab dan bukti angka benar','Dua saran dan satu risiko'] },
{ m:14, judul:'Pizza di Power BI', ds:'Pizza Place Sales', url:K+'mysarahmadbhat/pizza-place-sales', berkas:['orders.csv','order_details.csv','pizzas.csv','pizza_types.csv'], wajib:[], alat:'Power BI (atau Python kalau tidak punya Windows)',
  cerita:'Dataset yang sama dengan ujian 4, kali ini dengan model bintang dan DAX. Buat tabel tanggal, lalu jawab pertanyaan waktunya.',
  kunci:R`o = orders.copy()
o["date"] = pd.to_datetime(o["date"])
x = order_details.merge(pizzas, on="pizza_id").merge(o, on="order_id")
x["n"] = x["quantity"] * x["price"]
b = x.groupby(x["date"].dt.month)["n"].sum()
k = kunci
k["1"] = b.idxmax()
k["2"] = b[7]
k["3"] = (b[7] / b[6] - 1) * 100
j = o["time"].astype(str).str[:2].astype(int)
k["4"] = j.value_counts().idxmax()
k["5"] = x["quantity"].sum() / o["order_id"].nunique()
h = o.groupby(o["date"].dt.dayofweek)["order_id"].count()
k["6"] = h[4]`,
  soal:[n('1','**Bulan** (nomor) dengan pendapatan tertinggi?','Measure pendapatan per bulan'),n('2','Pendapatan bulan **Juli**?','`SUMX(order_details, quantity * RELATED(pizzas[price]))`',.003),n('3','Perubahan pendapatan Juli dari Juni, dalam **persen**?','`DATEADD(..., -1, MONTH)` lalu `DIVIDE`',.02),n('4','**Jam** (0 sampai 23) dengan pesanan terbanyak?','Kolom jam dari `time`'),n('5','Rata-rata **pizza per pesanan**?','`DIVIDE(SUM(quantity), DISTINCTCOUNT(order_id))`',.006),n('6','Berapa pesanan pada semua hari **Jumat**?','Kolom hari di tabel tanggal'),
  p('7','Di model ini, tabel fakta utamanya?',['pizza_types','order_details','kalender','pizzas'],1,'Satu baris satu item yang terjual.'),p('8','Rasio sebaiknya dibuat sebagai?',['Calculated column','Measure','Tabel baru','Slicer'],1,'Measure dihitung ulang mengikuti filter.')],
  uraian:'Tempel gambaran model dan laporanmu (tulis hubungan antar tabel dan daftar measure). Beri 2 saran jadwal staf berdasarkan jam dan hari.', rubrik:['Hubungan antar tabel benar','Measure bernama jelas','Saran memakai jam dan hari'] },
{ m:15, judul:'Berapa harga satu nasabah?', ds:'Bank Churn (Playground S4E1)', url:'https://www.kaggle.com/competitions/playground-series-s4e1/data', berkas:['train.csv'], wajib:['id','Geography','Age','Balance','NumOfProducts','IsActiveMember','Exited'], alat:'Bebas',
  cerita:'Anggap satu nasabah yang pergi merugikan bank **Rp2.000.000**, dan satu telepon penawaran berbiaya **Rp50.000** serta menahan **20%** dari yang tadinya akan pergi.',
  kunci:R`k = kunci
k["1"] = df["Exited"].mean() * 100
t = df[df["IsActiveMember"] == 0]
k["2"] = t["Exited"].mean() * 100
k["3"] = df.groupby("Geography")["Exited"].mean().idxmax()
k["4"] = t["Exited"].mean() * 0.2 * 2000000 - 50000
k["5"] = 50000 / (0.2 * 2000000) * 100
u = df[df["Age"] >= 50]
k["6"] = u["Exited"].mean() * 0.2 * 2000000 - 50000`,
  soal:[n('1','Berapa **persen** nasabah yang pergi?','Rata-rata `Exited` × 100',.006),n('2','Berapa persen yang pergi di antara nasabah **tidak aktif**?','Saring `IsActiveMember = 0`',.006),t('3','`Geography` dengan tingkat pergi tertinggi?','Rata-rata per negara'),n('4','Berapa **untung bersih per telepon** kalau semua nasabah **tidak aktif** ditelepon? (rupiah)','Tingkat pergi × 20% × 2.000.000 − 50.000',.01),n('5','Berapa tingkat pergi **minimal** (persen) supaya telepon impas?','50.000 ÷ (20% × 2.000.000)',.01),n('6','Untung bersih per telepon untuk nasabah **berumur minimal 50**?','Rumus yang sama, kelompok berbeda',.01),
  p('7','Kelompok A: untung Rp60.000 per telepon, 1.000 orang. B: Rp120.000, 200 orang. Kapasitas 200 telepon. Pilih?',['A, orangnya lebih banyak','B, untung per teleponnya lebih besar','Dibagi rata','Tidak keduanya'],1,'Saat kapasitas terbatas, pilih untung terbesar per satuan kapasitas.'),p('8','Angka 20% keberhasilan belum pasti. Langkah yang tepat?',['Anggap benar','Uji pada sebagian nasabah secara acak dulu','Batalkan rencana','Naikkan menjadi 30%'],1,'Uji A/B memberi angka yang sebenarnya.')],
  uraian:'Tulis usulan satu paragraf untuk direktur: siapa yang ditelepon, perkiraan untungnya, asumsi paling lemah, dan cara mengujinya.', rubrik:['Kelompok sasaran dengan perhitungan','Menyebut asumsi terlemah','Ada rencana uji'] },
{ m:16, judul:'Sidang akhir: Olist', ds:'Brazilian E-Commerce by Olist', url:K+'olistbr/brazilian-ecommerce', berkas:['olist_orders_dataset.csv'], wajib:['order_id','order_status','order_purchase_timestamp','order_delivered_customer_date','order_estimated_delivery_date'], alat:'Bebas',
  cerita:'Ujian terakhir memakai data proyek akhirmu. Cukup muat `olist_orders_dataset.csv`. **Terkirim** = `order_status` = delivered dan tanggal diterimanya terisi. **Telat** = diterima setelah tanggal perkiraan (bandingkan tanggalnya saja).',
  kunci:R`for c in ["order_purchase_timestamp", "order_delivered_customer_date", "order_estimated_delivery_date"]:
    df[c] = pd.to_datetime(df[c])
d = df[(df["order_status"] == "delivered") & df["order_delivered_customer_date"].notna()].copy()
d["l"] = (d["order_delivered_customer_date"] - d["order_purchase_timestamp"]).dt.total_seconds() / 86400
d["t"] = d["order_delivered_customer_date"].dt.normalize() > d["order_estimated_delivery_date"].dt.normalize()
b = df["order_purchase_timestamp"].dt.to_period("M")
k = kunci
k["1"] = df["order_id"].nunique()
k["2"] = (df["order_status"] == "delivered").mean() * 100
k["3"] = d["l"].median()
k["4"] = d["t"].mean() * 100
k["5"] = str(b.value_counts().idxmax())
k["6"] = d[d["t"]]["l"].median() - d[~d["t"]]["l"].median()`,
  soal:[n('1','Berapa pesanan unik?','`nunique()` pada order_id'),n('2','Berapa **persen** pesanan berstatus delivered?','Proporsi × 100',.004),n('3','**Median** lama kirim pesanan terkirim, dalam hari (desimal)?','Diterima − dibeli, dalam hari',.03),n('4','Berapa **persen** pesanan terkirim yang **telat**?','Bandingkan tanggal, bukan jamnya',.01),t('5','**Bulan** dengan pesanan terbanyak? Tulis `YYYY-MM`.','Kelompokkan per bulan pembelian'),n('6','Selisih median lama kirim **telat − tidak telat**, dalam hari?','Median per kelompok, lalu dikurangkan',.03),
  p('7','Bulan-bulan terakhir data tampak anjlok hampir ke nol. Langkah pertama?',['Laporkan krisis','Periksa apakah datanya memang belum lengkap','Buang tahun terakhir diam-diam','Isi dengan rata-rata'],1,'Batas data sering tampak seperti penurunan.'),p('8','Tanggal perkiraan sengaja dibuat longgar. Akibatnya?',['Tidak ada','Persen telat tampak rendah walaupun pengirimannya lambat','Persen telat pasti salah','Median tidak bisa dihitung'],1,'Lihat juga lama kirim sebenarnya.')],
  uraian:'Tulis ringkasan proyek akhirmu dalam satu halaman: jawaban, 3 bukti, saran, batasan, dan tautan portofolio.', rubrik:['Jawaban di kalimat pertama dengan tiga bukti','Saran bisa dilakukan dan ada penanggung jawabnya','Batasan jujur dan tautan ada'] }
];
