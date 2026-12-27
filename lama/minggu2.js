const PROMO = R`df = pd.read_csv("promo.csv")`;
const GRAFIK = ['Histogram','Boxplot','Bar chart','Line chart','Scatter plot','Heatmap korelasi'];
HARI.push(
{ n:8, judul:'Dari pertanyaan ke grafik', proyek:'Promo toko online', data:['promo.csv'], siap:PROMO,
  konsep:`Jangan mulai dari "mau pakai grafik apa". Mulai dari **apa yang ingin dibandingkan**:

Satu angka menyebar bagaimana → histogram. Angka antar kelompok → boxplot. Kategori mana yang terbesar → bar. Berubah dari waktu ke waktu → line. Dua angka saling terkait → scatter. Banyak angka sekaligus → heatmap.`,
  contoh:R`df.head()`,
  soal:[
  {t:'kasus',q:'Untuk tiap pertanyaan, pilih grafik yang paling tepat **sebelum** memikirkan kodenya.',o:GRAFIK,d:[
   ['Bagaimana omzet toko berubah dari Januari sampai Desember?',3,'Ada urutan waktu, jadi garis.'],
   ['Provinsi mana yang pesanannya terbanyak?',2,'Membandingkan besar antar kategori.'],
   ['Belanja pelanggan kebanyakan di kisaran berapa?',0,'Sebaran satu angka.'],
   ['Apakah makin mahal harga, makin sedikit yang terjual?',4,'Hubungan dua angka.'],
   ['Apakah sebaran lama pengiriman berbeda di tiap kurir?',1,'Sebaran angka antar kelompok.'],
   ['Dari 10 kolom angka, mana yang bergerak bersama?',5,'Banyak pasangan angka sekaligus.'],
   ['Apakah pengunjung naik setiap tanggal gajian?',3,'Pola berulang terhadap waktu.'],
   ['Kategori produk mana yang paling sering dikembalikan?',2,'Satu nilai untuk tiap kategori.'],
   ['Apakah gaji di tiga divisi punya rentang yang sama?',1,'Rentang dan median antar kelompok.'],
   ['Berapa lama pelanggan biasanya bertahan?',0,'Sebaran satu angka: lama berlangganan.'],
   ['Apakah biaya iklan terkait dengan jumlah pembeli per kampanye?',4,'Tiap titik satu kampanye, dua angka.'],
   ['Metode bayar apa yang paling jarang dipakai?',2,'Hitungan per kategori.']]},
  {t:'kode',q:'Buat **grafik batang** jumlah pengguna tiap `perangkat`.',s:'\nplt.show()',cek:R`ax = plt.gcf().axes
assert ax and ax[0].patches, "Belum ada batang yang tergambar."
assert len(ax[0].patches) == 2, "Seharusnya ada dua batang: HP dan Laptop."`,sol:'df["perangkat"].value_counts().plot(kind="bar")',h:'Hitung dulu per perangkat dengan `value_counts()`, lalu sambung `.plot(kind="bar")`.'},
  {t:'kode',q:'Buat **boxplot** `kunjungan` untuk tiap `grup`. Tujuannya memeriksa apakah kedua grup mirip sebelum dibandingkan.',s:'\nplt.show()',cek:R`ax = plt.gcf().axes
assert ax, "Belum ada grafik yang tergambar."
assert len(ax[0].lines) >= 12, "Seharusnya ada dua kotak, satu per grup. Pakai by=\"grup\"."`,sol:'df.boxplot(column="kunjungan", by="grup")',h:'`df.boxplot(column=..., by=...)`.'}]},
{ n:9, judul:'Grafik yang jujur', proyek:'Promo toko online', data:['kedai_bersih.csv'], siap:OMZET, catat:'Hari ini memakai data kedai supaya ada tanggalnya. Kolom `omzet` sudah dibuat.',
  konsep:`Dua aturan yang mencegah kebanyakan grafik menyesatkan: **sumbu batang harus mulai dari nol**, dan **kategori diurutkan menurut nilai**, bukan abjad.

Judul sebaiknya menyebut temuannya. "Omzet per cabang" hanya nama. "UGM menyumbang 42% omzet" adalah temuan.`,
  contoh:R`df.groupby("produk")["omzet"].sum().sort_values().plot(kind="barh")
plt.title("Omzet per produk, diurutkan")
plt.xlabel("Rupiah")
plt.show()`,
  soal:[
  {t:'pil',img:'g4.png',alt:'Grafik batang dua bulan dengan sumbu y mulai dari 95',q:'Judulnya "Penjualan melonjak!". Apa masalah utamanya?',o:['Warnanya kurang menarik','Sumbu y tidak mulai dari nol, jadi selisih kecil tampak besar','Seharusnya memakai pie chart','Batangnya terlalu sedikit'],a:1,e:'Naiknya hanya sekitar 3%, dari 98 ke 101. Karena sumbunya dipotong di 95, batang kedua tampak dua kali lipat.'},
  {t:'pil',img:'g5.png',alt:'Grafik garis yang menghubungkan kategori produk',q:'Apa yang salah pada grafik ini?',o:['Garis menghubungkan kategori yang tidak punya urutan','Harusnya sumbu y dihapus','Titiknya terlalu besar','Tidak ada yang salah'],a:0,e:'Garis menyiratkan perubahan berurutan. Antar produk tidak ada urutan, jadi gunakan batang.'},
  {t:'pil',img:'g6.png',alt:'Grafik garis kumulatif yang selalu naik',q:'Pemilik berkata "omzet kita terus naik". Grafik ini menunjukkan omzet **kumulatif**. Apakah dia benar?',o:['Benar, garisnya selalu naik','Belum tentu, garis kumulatif selalu naik selama masih ada penjualan','Salah, omzet pasti turun','Benar, karena garisnya lurus'],a:1,e:'Kumulatif tidak pernah turun. Yang perlu dilihat adalah kemiringannya, atau omzet per minggu.'},
  {t:'kode',q:'Hitung **omzet per minggu** untuk semua cabang: kelompokkan menurut minggu dengan `resample("W")` pada indeks tanggal.',s:'hasil = df.set_index("tanggal")',sol:'hasil = df.set_index("tanggal")["omzet"].resample("W").sum()',h:'Setelah `set_index`, pilih kolom omzet, lalu `.resample("W").sum()`.'},
  {t:'kode',q:'Buat **line chart** omzet harian dengan judul yang menyebut temuan (minimal 4 kata).',s:'harian = \nplt.show()',cek:R`ax = plt.gcf().axes
assert ax and ax[0].lines, "Belum ada garis yang tergambar."
n = len(ax[0].lines[0].get_xdata())
assert n >= 55, f"Garisnya hanya punya {n} titik. Jumlahkan omzet per tanggal dulu."
assert len(ax[0].get_title().split()) >= 4, "Tulis judul berupa temuan, minimal 4 kata."`,sol:'harian = df.groupby("tanggal")["omzet"].sum()\nharian.plot()\nplt.title("Omzet harian naik turun tanpa tren")',h:'Kelompokkan per tanggal, jumlahkan, lalu `.plot()` dan `plt.title(...)`.'},
  {t:'tulis',q:'Perbaiki tiga judul ini supaya menyebut temuan (karang angkanya): "Grafik penjualan", "Data pelanggan per kota", "Tren pengunjung website".',r:'Tiap judul berupa kalimat dengan subjek, arah atau perbandingan, dan sebaiknya angka serta periode.',c:'"Penjualan naik 12% setelah menu baru", "Separuh pelanggan berasal dari Sleman", "Pengunjung website turun tiga minggu berturut-turut".'}]},
{ n:10, judul:'Korelasi dan sebab-akibat', proyek:'Promo toko online', data:['pelanggan.csv'], siap:R`df = pd.read_csv("pelanggan.csv")`, catat:'Data hari ini: pelanggan layanan langganan, satu baris satu pelanggan.',
  konsep:`Korelasi mengukur seberapa **lurus** dua angka bergerak bersama, dari -1 sampai 1. Korelasi tidak memberi tahu **kenapa**.

Sebelum menyebut sebab-akibat, periksa empat kemungkinan lain: ada **faktor ketiga**, **arahnya terbalik**, hanya **kebetulan** karena data sedikit, atau **datanya terpilih** sehingga tidak mewakili semua.`,
  contoh:R`plt.scatter(df["lama_bulan"], df["total_belanja"], alpha=0.25, s=12)
plt.xlabel("Lama berlangganan (bulan)")
plt.ylabel("Total belanja (Rp)")
plt.show()
df["lama_bulan"].corr(df["total_belanja"])`,
  soal:[
  {t:'kode',q:'Hitung korelasi antara `keluhan` dan `login_30hari`.',s:'hasil = ',sol:'hasil = df["keluhan"].corr(df["login_30hari"])',h:'`kolom_a.corr(kolom_b)`.'},
  {t:'kode',q:'Buat **tabel korelasi** untuk `lama_bulan`, `keluhan`, `login_30hari`, dan `berhenti`.',s:'hasil = ',sol:'hasil = df[["lama_bulan","keluhan","login_30hari","berhenti"]].corr()',h:'Pilih empat kolom dengan daftar di dalam kurung siku, lalu `.corr()`.'},
  {t:'kode',q:'Kolom mana (selain `berhenti` sendiri) yang korelasinya dengan `berhenti` paling kuat, **tanpa melihat tanda plus atau minus**? Pilih dari `lama_bulan`, `keluhan`, `login_30hari`. Jawab dengan nama kolom.',s:'hasil = ',sol:'hasil = df[["lama_bulan","keluhan","login_30hari","berhenti"]].corr()["berhenti"].drop("berhenti").abs().idxmax()',h:'Ambil kolom `berhenti` dari tabel korelasi, buang dirinya sendiri, pakai `.abs()`, lalu cari yang terbesar.'},
  {t:'kasus',q:'Apa penjelasan lain yang **paling mungkin** untuk tiap korelasi ini?',o:['Faktor ketiga','Arah terbalik','Kebetulan, datanya sedikit','Data terpilih'],d:[
   ['Penjualan es krim dan jumlah orang tenggelam naik bersamaan.',0,'Cuaca panas menaikkan keduanya.'],
   ['Toko yang memasang CCTV lebih banyak mengalami pencurian.',1,'Toko memasang CCTV karena sering kecurian.'],
   ['Dari 4 cabang, yang bercat hijau omzetnya paling besar.',2,'Empat titik data terlalu sedikit.'],
   ['Survei di aplikasi: 95% pengguna puas dengan aplikasi.',3,'Yang tidak puas sudah berhenti memakai, jadi tidak ikut survei.'],
   ['Pelanggan yang sering menghubungi layanan lebih sering berhenti.',0,'Masalah pada produk menyebabkan keduanya.']]},
  {t:'pil',q:'Korelasi dua kolom adalah 0,02. Kesimpulan yang tepat?',o:['Tidak ada hubungan apa pun','Tidak ada hubungan garis lurus, lihat scatter plot-nya dulu','Datanya salah','Hubungannya kuat'],a:1,e:'Hubungan berbentuk U bisa punya korelasi mendekati nol. Karena itu selalu gambar datanya.'},
  {t:'tulis',q:'Pelanggan paket **Basic** lebih sering berhenti. Manajer ingin memindahkan semua pelanggan ke paket Pro. Apa jawabanmu?',r:'Korelasi bukan sebab-akibat: pemilih Basic mungkin memang kurang butuh/lebih sensitif harga (faktor ketiga). Memindahkan paksa belum tentu menurunkan churn dan bisa menaikkannya karena harga. Usul: uji pada sebagian pelanggan, periksa keluhan/lama berlangganan.',c:'Pemilih Basic mungkin memang lebih peka harga, jadi memindahkan mereka belum tentu membantu. Coba tawarkan Pro dengan diskon ke sebagian pelanggan secara acak, lalu bandingkan.'}]},
{ n:11, judul:'Seberapa yakin?', proyek:'Promo toko online', data:['promo.csv'], siap:R`df = pd.read_csv("promo.csv")
pembeli = df[df["beli"] == 1]`, catat:'`pembeli` berisi pengguna yang membeli saja.',
  konsep:`Data kita hanya **sampel**. Kalau diambil ulang, rata-ratanya akan sedikit berbeda. **Galat baku** (standar deviasi dibagi akar jumlah data) mengukur besarnya goyangan itu.

**Interval kepercayaan 95%** kira-kira: rata-rata ± 1,96 × galat baku. Laporkan rentangnya, bukan hanya satu angka. Makin banyak data, makin sempit rentangnya.`,
  contoh:R`x = pembeli["belanja"]
for n in [20, 100, 400]:
    s = x.sample(n, random_state=3)
    print(n, "data: rata-rata", round(s.mean()), "± ", round(1.96 * s.std() / np.sqrt(n)))`,
  soal:[
  {t:'kode',q:'Hitung **galat baku** rata-rata `belanja` para pembeli.',s:'x = pembeli["belanja"]\nhasil = ',sol:'x=pembeli["belanja"]\nhasil=x.std()/np.sqrt(len(x))',h:'Standar deviasi dibagi `np.sqrt(len(x))`.'},
  {t:'kode',q:'Buat **interval kepercayaan 95%** rata-rata belanja pembeli sebagai daftar `[bawah, atas]`. Pakai 1,96.',s:'x = pembeli["belanja"]\nse = \nhasil = [ , ]',urut:1,sol:'x=pembeli["belanja"]\nse=x.std()/np.sqrt(len(x))\nhasil=[x.mean()-1.96*se,x.mean()+1.96*se]',h:'Rata-rata dikurangi dan ditambah 1,96 kali galat baku.'},
  {t:'kode',q:'Hitung **tingkat pembelian** (proporsi `beli`) tiap `grup`.',s:'hasil = ',sol:'hasil = df.groupby("grup")["beli"].mean()',h:'Rata-rata kolom 0/1 adalah proporsinya.'},
  {t:'pil',q:'Rata-rata belanja: 130 ribu, interval 95%: 124 sampai 136 ribu. Cara menyampaikannya?',o:['95% pelanggan belanja antara 124 dan 136 ribu','Rata-rata belanja sebenarnya kira-kira di kisaran 124 sampai 136 ribu','Pasti tepat 130 ribu','Peluang belanja 95%'],a:1,e:'Intervalnya tentang **rata-rata**, bukan tentang belanja tiap orang. Belanja per orang menyebar jauh lebih lebar.'},
  {t:'pil',q:'Supaya intervalnya menjadi setengah lebarnya, kira-kira butuh data berapa kali lipat?',o:['2 kali','4 kali','10 kali','Tidak bisa'],a:1,e:'Galat baku dibagi akar jumlah data. Akar dari 4 adalah 2.'}]},
{ n:12, judul:'Uji hipotesis', proyek:'Promo toko online', data:['promo.csv'], siap:PROMO+'\nfrom scipy import stats', catat:'`stats` dari scipy sudah diimpor.',
  konsep:`Uji hipotesis bertanya: **kalau sebenarnya tidak ada perbedaan, seberapa sering selisih sebesar ini muncul karena kebetulan?** Jawabannya adalah p-value.

Membandingkan **proporsi** (beli atau tidak) → chi-square. Membandingkan **rata-rata** dua kelompok → uji t. p-value kecil (biasanya di bawah 0,05) berarti kebetulan saja sulit menjelaskannya.`,
  contoh:R`tabel = pd.crosstab(df["perangkat"], df["beli"])
print(tabel)
chi2, p, dof, harapan = stats.chi2_contingency(tabel)
print("p-value:", p)`,
  soal:[
  {t:'kode',q:'Buat tabel silang `grup` (baris) dan `beli` (kolom).',s:'hasil = ',sol:'hasil = pd.crosstab(df["grup"],df["beli"])',h:'`pd.crosstab(baris, kolom)`.'},
  {t:'kode',q:'Hitung **p-value** chi-square untuk hubungan `grup` dan `beli`.',s:'hasil = ',sol:'hasil = stats.chi2_contingency(pd.crosstab(df["grup"],df["beli"]))[1]',h:'Keluaran `chi2_contingency` ada empat. p-value adalah yang kedua.'},
  {t:'kode',q:'Di antara **pembeli saja**, apakah rata-rata `belanja` berbeda antar grup? Hitung p-value uji t dengan `equal_var=False`.',s:'b = df[df["beli"] == 1]\nhasil = ',sol:'b=df[df["beli"]==1]\nhasil=stats.ttest_ind(b[b.grup=="promo"]["belanja"],b[b.grup=="kontrol"]["belanja"],equal_var=False).pvalue',h:'Pisahkan belanja dua grup menjadi `a` dan `b`, masukkan ke `ttest_ind`, lalu ambil `.pvalue`.'},
  {t:'pil',q:'p-value = 0,03 artinya apa?',o:['Peluang promo berhasil 97%','Kalau promo tidak berpengaruh, selisih sebesar ini atau lebih muncul sekitar 3% dari waktu','Promo menaikkan penjualan 3%','Ada 3% data yang salah'],a:1,e:'p-value dihitung dengan mengandaikan tidak ada pengaruh. Ia bukan peluang promo berhasil, dan bukan ukuran besar pengaruhnya.'},
  {t:'kasus',q:'Uji mana yang cocok?',o:['Chi-square','Uji t','Tidak perlu diuji'],d:[
   ['Apakah tingkat klik iklan A dan B berbeda?',0,'Klik atau tidak: proporsi.'],
   ['Apakah rata-rata nilai belanja pengguna HP dan laptop berbeda?',1,'Rata-rata dua kelompok.'],
   ['Dari data seluruh pegawai, divisi mana yang paling banyak orangnya?',2,'Datanya sudah lengkap, tinggal dihitung.'],
   ['Apakah metode bayar terkait dengan pesanan batal atau tidak?',0,'Dua kolom kategori.']]}]},
{ n:13, judul:'Laporan promo', proyek:'Promo toko online', data:['promo.csv'], siap:PROMO+'\nfrom scipy import stats', mandiri:1,
  konsep:`**Signifikan** berarti kemungkinan bukan kebetulan. **Berarti** berarti cukup besar untuk mengubah keputusan. Promo bisa signifikan tetapi tetap rugi.

Karena itu, terjemahkan selisihnya ke rupiah, lalu kurangi dengan biaya promonya.`,
  contoh:R`# Ruang bebas untuk menjelajah
df.groupby("grup")["beli"].agg(["mean", "count"])`,
  soal:[
  {t:'kode',q:'Berapa selisih tingkat pembelian promo dikurangi kontrol, dalam **poin persen**? (misalnya 0,15 − 0,10 = 5)',s:'hasil = ',sol:'m=df.groupby("grup")["beli"].mean()\nhasil=(m["promo"]-m["kontrol"])*100',h:'Hitung proporsi per grup, kurangkan, lalu kali 100.'},
  {t:'kode',q:'Berapa **kenaikan relatif** tingkat pembeliannya, dalam persen dari kontrol?',s:'hasil = ',sol:'m=df.groupby("grup")["beli"].mean()\nhasil=(m["promo"]/m["kontrol"]-1)*100',h:'Selisih dibagi nilai kontrol, lalu kali 100.'},
  {t:'kode',q:'Hitung **tambahan belanja per pengguna** karena promo: rata-rata `belanja` **semua** pengguna promo dikurangi kontrol (yang tidak beli dihitung 0).',s:'hasil = ',sol:'m=df.groupby("grup")["belanja"].mean()\nhasil=m["promo"]-m["kontrol"]',h:'Jangan menyaring pembeli. Langsung rata-rata kolom `belanja` per grup.'},
  {t:'kode',q:'Margin toko 30% dari belanja. Promo berbiaya **Rp1.000 per pengguna** yang melihatnya. Berapa **untung bersih per pengguna** dari promo?',s:'hasil = ',sol:'m=df.groupby("grup")["belanja"].mean()\nhasil=(m["promo"]-m["kontrol"])*0.3-1000',h:'Tambahan belanja × 0,3, lalu dikurangi biaya.'},
  {t:'tulis',besar:1,q:'Tulis keputusan untuk manajer: promo **dilanjutkan, diubah, atau dihentikan**? Sertakan angka, seberapa yakin kamu, dan satu risiko.',r:'Keputusan jelas; menyebut kenaikan tingkat beli (sekitar 11,5% ke 15,5%), hasil uji, dan untung bersih per pengguna setelah biaya; menyebut keyakinan/interval dan risiko (mis. margin, efek jangka panjang, tambahan belanja per pengguna masih punya ketidakpastian).',c:'Pola: keputusan dulu, lalu dua angka terkuat, seberapa yakin, dan risikonya. "Lanjutkan. Pembelian naik dari X% ke Y% dan bukan kebetulan (p = Z). Setelah biaya, untung Rp… per pengguna. Risiko: untungnya tipis, jadi hilang kalau biaya promo naik."'}]}
);
