// Aspek dan bobot sama setiap minggu. Kunci dihitung dari dataset yang diunggah siswa.
// tipe: angka (tol relatif) | teks | pil | tulis | prediksi
window.ASPEK = { L:['Menentukan langkah',25], B:['Membaca grafik dan hasil',20], K:['Kode dan metode',20], S:['Kesimpulan bisnis',20], G:['Memilih grafik atau metrik',15] };
window.UJIAN = [
{ n:1, hari:7, judul:'Pembatalan hotel', ds:'Hotel Booking Demand', url:'https://www.kaggle.com/datasets/jessemostipak/hotel-booking-demand', berkas:'hotel_bookings.csv',
  wajib:['hotel','is_canceled','lead_time','adults','children','babies','arrival_date_month','adr','deposit_type','company'],
  cerita:'Sebuah grup hotel kehilangan banyak uang karena pembatalan. Bersihkan datanya, lalu jelaskan pola pembatalannya.',
  aturan:'Untuk soal K4, B1, B2, dan B3, pakai data yang **sudah bersih**: buang duplikat persis dulu, lalu buang pesanan tanpa tamu (`adults + children + babies` = 0, dengan `children` kosong dianggap 0).',
  kunci:R`kunci["K1"] = df.duplicated().sum()
kunci["K2"] = df.isna().mean().idxmax()
tamu = df["adults"] + df["children"].fillna(0) + df["babies"]
kunci["K3"] = (tamu == 0).sum()
d = df.drop_duplicates()
d = d[(d["adults"] + d["children"].fillna(0) + d["babies"]) > 0]
kunci["K4"] = d["is_canceled"].mean() * 100
kunci["B1"] = d.groupby("hotel")["is_canceled"].mean().idxmax()
kunci["B2"] = d[d["is_canceled"] == 1]["lead_time"].median()
kunci["B3"] = d.groupby("arrival_date_month")["adr"].mean().idxmax()
kunci["_fakta"] = str({"batal per hotel (%)": (d.groupby("hotel")["is_canceled"].mean()*100).round(1).to_dict(), "batal per segmen (%)": (d.groupby("market_segment")["is_canceled"].mean()*100).round(1).to_dict() if "market_segment" in d else "", "batal per deposit (%)": (d.groupby("deposit_type")["is_canceled"].mean()*100).round(1).to_dict(), "median lead_time tidak batal vs batal": d.groupby("is_canceled")["lead_time"].median().to_dict(), "batal per bulan (%)": (d.groupby("arrival_date_month")["is_canceled"].mean()*100).round(1).to_dict(), "baris bersih": len(d)})`,
  soal:[
  {id:'L1',as:'L',p:10,t:'pil',q:'Kamu baru membuka file ini. Apa langkah pertama yang tepat?',o:['Langsung menghitung rata-rata `is_canceled`','Menghapus semua baris yang punya nilai kosong','Memastikan arti satu baris, lalu cek tipe, nilai kosong, dan duplikat','Membuat heatmap korelasi'],a:2,e:'Tanpa tahu arti barisnya, angka apa pun bisa salah tafsir. Menghapus semua baris kosong akan membuang hampir seluruh data, karena satu kolom hampir selalu kosong.'},
  {id:'L2',as:'L',p:15,t:'tulis',q:'Tulis rencana langkahmu dari data mentah sampai saran. Jelaskan alasan tiap keputusan cleaning.',r:'Alur: pertanyaan, arti baris, pemeriksaan, cleaning, eksplorasi satu kolom dan antar kolom, kesimpulan. Alasan untuk kolom hampir kosong (company, agent), duplikat, dan pesanan tanpa tamu.'},
  {id:'K1',as:'K',p:5,t:'angka',q:'Berapa baris yang merupakan **duplikat persis** dari baris sebelumnya?'},
  {id:'K2',as:'K',p:5,t:'teks',q:'Kolom mana yang persentase kosongnya **paling tinggi**?'},
  {id:'K3',as:'K',p:5,t:'angka',q:'Pada data mentah, berapa pesanan yang **tidak punya tamu**?'},
  {id:'K4',as:'K',p:5,t:'angka',tol:.006,q:'Setelah dibersihkan, berapa **persen** pesanan yang dibatalkan?'},
  {id:'G1',as:'G',p:5,t:'pil',q:'Grafik untuk membandingkan **sebaran** `lead_time` pesanan yang batal dan tidak?',o:['Line chart','Boxplot','Bar chart jumlah pesanan','Pie chart'],a:1,e:'Sebaran angka antar dua kelompok.'},
  {id:'G2',as:'G',p:5,t:'pil',q:'Grafik untuk melihat tingkat pembatalan **dari Januari sampai Desember**?',o:['Line chart, bulan diurutkan menurut kalender','Bar chart, bulan diurutkan menurut abjad','Scatter plot','Histogram'],a:0,e:'Waktu punya urutan. pandas mengurutkan nama bulan menurut abjad, jadi urutannya harus diatur.'},
  {id:'G3',as:'G',p:5,t:'pil',q:'Grafik untuk membandingkan tingkat pembatalan tiap `market_segment`?',o:['Histogram','Line chart','Bar chart diurutkan','Heatmap korelasi'],a:2,e:'Satu nilai per kategori.'},
  {id:'B1',as:'B',p:5,t:'teks',q:'Jenis `hotel` mana yang tingkat pembatalannya **lebih tinggi**? Tulis seperti di data.'},
  {id:'B2',as:'B',p:5,t:'angka',q:'Berapa **median** `lead_time` pesanan yang dibatalkan?'},
  {id:'B3',as:'B',p:5,t:'teks',q:'Bulan kedatangan mana yang rata-rata `adr`-nya **tertinggi**? Tulis seperti di data.'},
  {id:'B4',as:'B',p:5,t:'pil',q:'Hampir semua pesanan dengan deposit **Non Refund** ternyata batal. Sikap yang tepat?',o:['Simpulkan bahwa deposit menyebabkan pembatalan','Anggap janggal, periksa cara pencatatan dan siapa pemesannya','Hapus kolomnya tanpa dicatat','Sarankan semua pesanan memakai Non Refund'],a:1,e:'Orang yang sudah membayar penuh justru biasanya datang. Pola sebaliknya perlu diperiksa sebelum ditafsirkan.'},
  {id:'S1',as:'S',p:20,t:'tulis',q:'Tulis **3 temuan** dengan angka, **1 saran** untuk manajer hotel, dan **1 keterbatasan**.',r:'Tiga temuan benar dengan angka, saran yang mengikuti temuan dan bisa dilakukan, satu keterbatasan jujur.'}]},
{ n:2, hari:14, judul:'Apakah iklannya bekerja?', ds:'Marketing A/B Testing', url:'https://www.kaggle.com/datasets/faviovaz/marketing-ab-testing', berkas:'marketing_AB.csv',
  wajib:['test group','converted','total ads','most ads day','most ads hour'],
  cerita:'Sebagian pengguna melihat iklan (`ad`), sebagian melihat pengumuman layanan publik (`psa`). Putuskan apakah iklannya layak dilanjutkan.',
  aturan:'Satu baris mewakili satu pengguna. Semua persentase ditulis dalam **persen**, misalnya 2,55.',
  kunci:R`df["c"] = df["converted"].astype(str).str.lower().isin(["true", "1"]).astype(int)
m = df.groupby("test group")["c"].mean() * 100
kunci["K1"] = m["ad"]
kunci["K2"] = m["psa"]
kunci["K3"] = m["ad"] - m["psa"]
kunci["K4"] = (m["ad"] / m["psa"] - 1) * 100
kunci["B1"] = df.groupby("most ads day")["c"].mean().idxmax()
kunci["B2"] = df[df["c"] == 1]["total ads"].median()
n = df["test group"].value_counts()
p = df["c"].mean()
z = (m["ad"] - m["psa"]) / 100 / np.sqrt(p * (1 - p) * (1 / n["ad"] + 1 / n["psa"]))
kunci["_fakta"] = str({"konversi (%)": m.round(3).to_dict(), "jumlah pengguna": n.to_dict(), "nilai z selisih": round(float(z), 2), "konversi per hari (%)": (df.groupby("most ads day")["c"].mean()*100).round(2).to_dict(), "median iklan dilihat, tidak beli vs beli": df.groupby("c")["total ads"].median().to_dict()})`,
  soal:[
  {id:'L1',as:'L',p:10,t:'pil',q:'Sebelum membandingkan konversi, apa yang perlu dipastikan dulu?',o:['Kedua grup jumlahnya sama persis','Pembagian grupnya acak dan tidak ada pengguna ganda','Semua pengguna melihat iklan','Tidak ada pengguna yang membeli di grup psa'],a:1,e:'Jumlah boleh berbeda. Yang penting kedua grup sebanding dan tiap pengguna dihitung sekali.'},
  {id:'L2',as:'L',p:15,t:'tulis',q:'Tulis rencana analisismu: hipotesis, pemeriksaan data, uji yang dipakai beserta alasannya, dan cara mengubah hasilnya menjadi keputusan.',r:'Hipotesis nol dan alternatif, pemeriksaan duplikat/keseimbangan grup, uji proporsi atau chi-square karena konversi ya/tidak, besar pengaruh dan biaya iklan untuk keputusan.'},
  {id:'K1',as:'K',p:5,t:'angka',tol:.006,q:'Tingkat konversi grup **ad**, dalam persen?'},
  {id:'K2',as:'K',p:5,t:'angka',tol:.006,q:'Tingkat konversi grup **psa**, dalam persen?'},
  {id:'K3',as:'K',p:5,t:'angka',tol:.015,q:'Selisihnya (ad − psa), dalam **poin persen**?'},
  {id:'K4',as:'K',p:5,t:'angka',tol:.02,q:'**Kenaikan relatif** konversi ad dibanding psa, dalam persen?'},
  {id:'G1',as:'G',p:5,t:'pil',q:'Cara terbaik menampilkan konversi kedua grup?',o:['Bar chart dari nol, dengan interval kepercayaan','Pie chart dua grup','Bar chart jumlah pembeli','Line chart antar grup'],a:0,e:'Jumlah pembeli menyesatkan karena ukuran grupnya sangat berbeda. Yang dibandingkan adalah tingkatnya, lengkap dengan ketidakpastiannya.'},
  {id:'G2',as:'G',p:5,t:'pil',q:'`total ads` sangat miring: kebanyakan kecil, sedikit yang ribuan. Cara melihat sebarannya?',o:['Rata-rata saja','Histogram dengan skala log','Pie chart','Line chart menurut user id'],a:1,e:'Skala log membuat nilai kecil dan besar sama-sama terbaca.'},
  {id:'G3',as:'G',p:5,t:'pil',q:'Uji yang cocok untuk membandingkan konversi (ya/tidak) dua grup?',o:['Korelasi Pearson','Uji chi-square atau uji z dua proporsi','Regresi linear terhadap user id','Tidak perlu diuji karena datanya besar'],a:1,e:'Targetnya proporsi.'},
  {id:'B1',as:'B',p:5,t:'teks',q:'Hari (`most ads day`) dengan tingkat konversi **tertinggi**? Tulis seperti di data.'},
  {id:'B2',as:'B',p:5,t:'angka',q:'Berapa **median** `total ads` pengguna yang membeli?'},
  {id:'B3',as:'B',p:5,t:'pil',q:'p-value jauh di bawah 0,05. Artinya?',o:['Iklan pasti menguntungkan','Selisih sebesar ini sulit dijelaskan oleh kebetulan saja','Peluang iklan berhasil di atas 95%','Selisihnya besar'],a:1,e:'Dengan data sebanyak ini, selisih kecil pun bisa signifikan. Untung atau tidaknya bergantung pada biaya iklan.'},
  {id:'B4',as:'B',p:5,t:'pil',q:'Pengguna yang melihat lebih banyak iklan lebih sering membeli. Haruskah iklannya diperbanyak?',o:['Ya, datanya jelas','Belum tentu, pengguna aktif memang lebih sering melihat iklan dan lebih sering membeli','Tidak, iklan harus dihentikan','Ya, sampai 1.000 iklan per orang'],a:1,e:'Yang diacak adalah melihat ad atau psa, bukan **jumlah** iklannya.'},
  {id:'S1',as:'S',p:20,t:'tulis',q:'Tulis keputusanmu untuk kepala pemasaran: **lanjutkan, ubah, atau hentikan**. Sertakan angka, tingkat keyakinan, dan informasi yang masih kamu butuhkan.',r:'Keputusan jelas, angka konversi benar, keyakinan, dan kebutuhan data biaya iklan/nilai pembelian. Mengakui grup psa jauh lebih kecil.'}]},
{ n:3, hari:21, judul:'Nasabah yang akan pergi', ds:'Bank Churn (Playground S4E1)', url:'https://www.kaggle.com/competitions/playground-series-s4e1/data', berkas:'train.csv',
  wajib:['id','CreditScore','Geography','Age','Balance','NumOfProducts','IsActiveMember','Exited'],
  cerita:'Bank ingin tahu nasabah mana yang akan menutup rekening. Buat model, lalu ukur dengan jujur.',
  aturan:'Pakai `train.csv` saja. **Data uji = baris dengan `id` kelipatan 5** (`id % 5 == 0`). Latih model hanya dari baris lainnya, lalu kirim file prediksi untuk baris uji itu dengan kolom `id` dan `Exited` (peluang 0 sampai 1).',
  kunci:R`kunci["K1"] = df["Exited"].mean() * 100
u = df[df["id"] % 5 == 0]
kunci["K2"] = (u["Exited"] == 0).mean() * 100
kunci["B1"] = df.groupby("Geography")["Exited"].mean().idxmax()
kunci["B2"] = df[df["Exited"] == 1]["Age"].median()
kunci["_fakta"] = str({"churn (%)": round(df["Exited"].mean()*100, 1), "per negara (%)": (df.groupby("Geography")["Exited"].mean()*100).round(1).to_dict(), "per jumlah produk (%)": (df.groupby("NumOfProducts")["Exited"].mean()*100).round(1).to_dict(), "aktif vs tidak (%)": (df.groupby("IsActiveMember")["Exited"].mean()*100).round(1).to_dict(), "median umur tetap vs pergi": df.groupby("Exited")["Age"].median().to_dict()})`,
  soal:[
  {id:'L1',as:'L',p:10,t:'pil',q:'Urutan yang benar?',o:['Scaling semua data → bagi data → latih → uji','Bagi data → pipeline dilatih pada data latih → bandingkan lewat cross-validation → uji sekali','Latih pada semua data → uji pada data yang sama','Pilih model dengan skor uji terbaik dari 20 percobaan'],a:1,e:'Semua yang "belajar" dari data, termasuk scaler, hanya boleh melihat data latih.'},
  {id:'L2',as:'L',p:15,t:'tulis',q:'Jelaskan pilihanmu: fitur yang dipakai dan dibuang, model yang dibandingkan, dan cara kamu mencegah kebocoran data.',r:'Membuang id/CustomerId/Surname dengan alasan, encoding Geography/Gender, membandingkan minimal dua model dengan CV, pembagian data benar.'},
  {id:'K1',as:'K',p:4,t:'angka',tol:.006,q:'Berapa **persen** nasabah di `train.csv` yang pergi (`Exited` = 1)?'},
  {id:'K2',as:'K',p:4,t:'angka',tol:.006,q:'Berapa **akurasi (persen)** model malas yang selalu menebak "tidak pergi" pada data uji?'},
  {id:'K3',as:'K',p:12,t:'prediksi',q:'Kirim **file prediksi** (.csv). Nilai penuh untuk ROC AUC 0,87 ke atas, nol untuk 0,60 ke bawah, di antaranya proporsional.'},
  {id:'G1',as:'G',p:5,t:'pil',q:'Metrik utama untuk mengurutkan nasabah dari yang paling berisiko?',o:['Akurasi','ROC AUC','MAE','Jumlah fitur'],a:1,e:'Akurasi model malas saja sudah tinggi, jadi tidak membedakan model yang baik.'},
  {id:'G2',as:'G',p:5,t:'pil',q:'Kehilangan nasabah jauh lebih mahal daripada salah menelepon. Yang diutamakan?',o:['Precision','Recall','Keduanya selalu sama','MAE'],a:1,e:'Yang mahal adalah nasabah pergi yang tidak tertangkap.'},
  {id:'G3',as:'G',p:5,t:'pil',q:'Grafik untuk membandingkan tingkat churn menurut `NumOfProducts` (1 sampai 4)?',o:['Bar chart tingkat churn, dengan jumlah nasabah dituliskan','Pie chart','Line chart menurut id','Histogram CustomerId'],a:0,e:'Jumlah nasabahnya perlu tampak, karena kelompok kecil bisa menyesatkan.'},
  {id:'B1',as:'B',p:5,t:'teks',q:'Negara (`Geography`) dengan tingkat churn **tertinggi**?'},
  {id:'B2',as:'B',p:5,t:'angka',q:'Berapa **median umur** nasabah yang pergi?'},
  {id:'B3',as:'B',p:5,t:'pil',q:'Model A: AUC latih 0,99 dan uji 0,84. Model B: latih 0,89 dan uji 0,88. Pilih mana?',o:['A, skor latihnya tertinggi','B, A menghafal data latih','Keduanya sama','Tidak bisa ditentukan tanpa akurasi'],a:1,e:'Selisih besar antara latih dan uji menandakan overfitting.'},
  {id:'B4',as:'B',p:5,t:'pil',q:'AUC 0,88 paling tepat dijelaskan sebagai?',o:['88% tebakan benar','Dari satu nasabah pergi dan satu yang tetap, model memberi risiko lebih tinggi ke yang pergi sekitar 88% dari waktu','88% nasabah akan pergi','Model salah 88 kali'],a:1,e:'AUC mengukur kemampuan mengurutkan.'},
  {id:'S1',as:'S',p:20,t:'tulis',q:'Tulis saran untuk kepala cabang: nasabah seperti apa yang dihubungi dulu, tawaran apa, dan apa yang **tidak** bisa dijanjikan model ini. Tanpa istilah teknis.',r:'Ciri berisiko benar sesuai data (umur lebih tua, tidak aktif, negara tertentu), tindakan jelas, keterbatasan jujur (data sintetis, korelasi bukan sebab), tanpa jargon.'}]},
{ n:4, hari:28, judul:'Kenapa labanya kecil?', ds:'Superstore', url:'https://www.kaggle.com/datasets/vivek468/superstore-dataset-final', berkas:'Sample - Superstore.csv',
  wajib:['Order ID','Sales','Profit','Discount','Sub-Category','Region'],
  cerita:'Penjualan toko ini besar, tetapi labanya kecil. Tidak ada petunjuk langkah kali ini. Cari penyebabnya dan sarankan tindakan.',
  aturan:'Kalau file gagal dibuka di komputermu, coba `encoding="cp1252"`. Margin = total `Profit` ÷ total `Sales`.',
  kunci:R`kunci["K1"] = df["Profit"].sum() / df["Sales"].sum() * 100
kunci["K2"] = df["Order ID"].nunique()
kunci["K3"] = (df["Profit"] < 0).mean() * 100
kunci["K4"] = df[df["Discount"] > 0.3]["Profit"].sum()
kunci["B1"] = df.groupby("Sub-Category")["Profit"].sum().idxmin()
g = df.groupby("Region")[["Profit", "Sales"]].sum()
kunci["B2"] = (g["Profit"] / g["Sales"]).idxmin()
kunci["B3"] = df[df["Profit"] < 0]["Discount"].median() * 100
kunci["_fakta"] = str({"laba total": round(df["Profit"].sum()), "laba per subkategori": df.groupby("Sub-Category")["Profit"].sum().round().to_dict(), "laba menurut diskon": df.groupby("Discount")["Profit"].sum().round().to_dict(), "margin per wilayah (%)": (g["Profit"]/g["Sales"]*100).round(1).to_dict()})`,
  soal:[
  {id:'L1',as:'L',p:10,t:'pil',q:'Pertanyaan "kenapa labanya kecil?" paling baik dipecah menjadi?',o:['Produk apa yang paling laku?','Di mana ruginya terkumpul, dan apa kesamaan transaksi rugi itu?','Berapa jumlah pelanggan?','Bagaimana tren penjualan tahunan?'],a:1,e:'Cari letak ruginya dulu, lalu cirinya. Produk terlaris bisa saja yang merugi.'},
  {id:'L2',as:'L',p:15,t:'tulis',q:'Tulis langkah yang kamu ambil, termasuk dugaan yang ternyata **salah** atau tidak terbukti.',r:'Langkah runtut dari pertanyaan ke bukti, minimal satu dugaan yang diuji dan ditolak, dipilih sendiri bukan resep umum.'},
  {id:'K1',as:'K',p:5,t:'angka',tol:.006,q:'Berapa **margin laba** keseluruhan, dalam persen?'},
  {id:'K2',as:'K',p:5,t:'angka',q:'Berapa **pesanan unik**?'},
  {id:'K3',as:'K',p:5,t:'angka',tol:.006,q:'Berapa **persen baris** yang rugi (`Profit` di bawah 0)?'},
  {id:'K4',as:'K',p:5,t:'angka',tol:.006,q:'Berapa total `Profit` dari baris dengan `Discount` **di atas 0,3**?'},
  {id:'G1',as:'G',p:5,t:'pil',q:'Grafik untuk menemukan subkategori yang merugi?',o:['Bar chart mendatar total laba, diurutkan, dengan garis nol','Pie chart laba','Line chart antar subkategori','Histogram Sales'],a:0,e:'Pie chart tidak bisa menampilkan nilai negatif.'},
  {id:'G2',as:'G',p:5,t:'pil',q:'Grafik untuk melihat hubungan diskon dan laba per transaksi? `Discount` hanya punya beberapa nilai.',o:['Boxplot laba untuk tiap tingkat diskon','Pie chart diskon','Line chart menurut Row ID','Heatmap semua kolom'],a:0,e:'Karena nilainya sedikit dan berulang, scatter plot akan menumpuk.'},
  {id:'G3',as:'G',p:5,t:'pil',q:'Ukuran yang tepat untuk membandingkan wilayah dengan penjualan yang berbeda?',o:['Total laba','Margin laba','Jumlah baris','Harga tertinggi'],a:1,e:'Margin memperhitungkan ukuran penjualannya.'},
  {id:'B1',as:'B',p:5,t:'teks',q:'`Sub-Category` dengan total laba **paling rendah**?'},
  {id:'B2',as:'B',p:5,t:'teks',q:'`Region` dengan margin laba **paling rendah**?'},
  {id:'B3',as:'B',p:5,t:'angka',q:'Berapa **median diskon** pada baris yang rugi, dalam persen?'},
  {id:'B4',as:'B',p:5,t:'pil',q:'Transaksi berdiskon besar hampir selalu rugi. Saran yang paling masuk akal?',o:['Hapus semua diskon mulai besok','Batasi diskon besar, uji di sebagian wilayah, dan pantau penjualan serta labanya','Naikkan diskon supaya laku','Tutup wilayah yang rugi'],a:1,e:'Menghapus diskon bisa ikut menurunkan penjualan. Uji dulu.'},
  {id:'S1',as:'S',p:20,t:'tulis',q:'Tulis laporan untuk pemilik: **penyebab utama**, bukti angka, **2 saran** dengan perkiraan dampak, dan **1 risiko**.',r:'Penyebab utama (diskon besar pada subkategori tertentu) dengan angka benar, dua saran dengan perkiraan dampak rupiah/dolar atau persen, satu risiko.'}]}
];
