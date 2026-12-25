const PLG = R`df = pd.read_csv("pelanggan.csv")
from sklearn.model_selection import train_test_split`;
const FITUR = PLG + R`
fitur = ["lama_bulan", "biaya_bulanan", "keluhan", "login_30hari", "paket", "metode_bayar"]
X, y = df[fitur], df["berhenti"]
X_latih, X_uji, y_latih, y_uji = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)`;
const MODEL = FITUR + R`
from sklearn.pipeline import make_pipeline
from sklearn.compose import make_column_transformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn import metrics
angka = ["lama_bulan", "biaya_bulanan", "keluhan", "login_30hari"]
teks = ["paket", "metode_bayar"]
def siapkan():
    return make_column_transformer((StandardScaler(), angka), (OneHotEncoder(handle_unknown="ignore"), teks))`;
const JADI = MODEL + R`
model = make_pipeline(siapkan(), LogisticRegression(max_iter=1000)).fit(X_latih, y_latih)
peluang = model.predict_proba(X_uji)[:, 1]
tebak = model.predict(X_uji)`;
HARI.push(
{ n:15, judul:'Merumuskan masalah ML', proyek:'Pelanggan berhenti', data:['pelanggan.csv'], siap:PLG, catat:'`train_test_split` sudah diimpor.',
  konsep:`**Target** adalah yang ingin ditebak. **Fitur** adalah yang sudah diketahui **pada saat menebak**. Target berupa angka → regresi. Target berupa kategori → klasifikasi.

Sebagian data disimpan sebagai **data uji** dan tidak disentuh sampai akhir. Tanpa itu, kita hanya mengukur seberapa baik model menghafal.`,
  contoh:R`X = df[["lama_bulan", "keluhan"]]
y = df["berhenti"]
X_latih, X_uji, y_latih, y_uji = train_test_split(X, y, test_size=0.25, random_state=42)
print(X_latih.shape, X_uji.shape)`,
  soal:[
  {t:'kasus',q:'Tentukan jenis masalahnya.',o:['Regresi','Klasifikasi','Tidak perlu ML'],d:[
   ['Memperkirakan omzet toko besok.',0,'Targetnya angka.'],
   ['Menebak apakah pelanggan akan berhenti bulan depan.',1,'Ya atau tidak.'],
   ['Mencari cabang dengan penjualan tertinggi bulan lalu.',2,'Cukup groupby.'],
   ['Memperkirakan lama pengiriman dalam hari.',0,'Targetnya angka.'],
   ['Menandai transaksi yang mungkin penipuan.',1,'Penipuan atau bukan.'],
   ['Menghitung persentase pesanan yang dibatalkan.',2,'Satu rata-rata sudah menjawab.'],
   ['Menentukan ulasan bernada positif, netral, atau negatif.',1,'Tiga kategori.'],
   ['Menaksir harga sewa kamar dari luas dan lokasinya.',0,'Targetnya angka.']]},
  {t:'kode',q:'Berapa **proporsi** pelanggan yang berhenti?',s:'hasil = ',sol:'hasil = df["berhenti"].mean()',h:'Rata-rata kolom 0/1.'},
  {t:'pil',q:'Ada kolom `alasan_berhenti`. Bolehkah dipakai sebagai fitur untuk menebak siapa yang akan berhenti?',o:['Boleh, pasti sangat membantu','Tidak, isinya baru ada setelah pelanggan berhenti','Boleh kalau diubah jadi angka','Boleh hanya untuk data uji'],a:1,e:'Saat menebak, kolom itu masih kosong. Memakainya disebut **kebocoran data**.'},
  {t:'kode',q:'Bagi data: fitur `lama_bulan`, `keluhan`, `login_30hari`; target `berhenti`; data uji **20%**; `random_state=1`; dan `stratify=y`. Simpan **jumlah baris data latih**.',s:'X = \ny = \n\nhasil = ',tinggi:1,sol:'X=df[["lama_bulan","keluhan","login_30hari"]]\ny=df["berhenti"]\na,b,c,d=train_test_split(X,y,test_size=0.2,random_state=1,stratify=y)\nhasil=len(a)',h:'`train_test_split` mengembalikan empat hal berurutan: X latih, X uji, y latih, y uji.'},
  {t:'pil',q:'Apa gunanya `stratify=y`?',o:['Mempercepat pelatihan','Menjaga proporsi pelanggan berhenti tetap sama di data latih dan uji','Mengurutkan data','Menghapus data kosong'],a:1,e:'Penting kalau salah satu kelas jumlahnya sedikit.'}]},
{ n:16, judul:'Regresi linear', proyek:'Pelanggan berhenti', data:['pelanggan.csv'], siap:PLG+R`
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
X = df[["lama_bulan", "biaya_bulanan", "login_30hari"]]
y = df["total_belanja"]
X_latih, X_uji, y_latih, y_uji = train_test_split(X, y, test_size=0.25, random_state=42)`, catat:'Target hari ini `total_belanja`. Data sudah dibagi menjadi `X_latih`, `X_uji`, `y_latih`, `y_uji`.',
  konsep:`Regresi linear mencari garis yang meleset paling sedikit. **MAE** adalah rata-rata melesetnya, dalam satuan target, jadi mudah dijelaskan: "rata-rata meleset sekian rupiah".

MAE sendirian tidak berarti apa-apa. Bandingkan dengan **model paling malas**: selalu menebak median. Kalau model tidak mengalahkannya, model itu belum berguna.`,
  contoh:R`satu = LinearRegression().fit(X_latih[["lama_bulan"]], y_latih)
tebakan = satu.predict(X_uji[["lama_bulan"]])
print("MAE dengan satu fitur:", round(mean_absolute_error(y_uji, tebakan)))`,
  soal:[
  {t:'kode',q:'Hitung MAE model malas: tebak semua pelanggan uji dengan **median data latih**.',s:'tebakan = np.full(len(y_uji), )\nhasil = ',sol:'hasil=mean_absolute_error(y_uji,np.full(len(y_uji),y_latih.median()))',h:'Isi `np.full` dengan `y_latih.median()`, bukan median data uji.'},
  {t:'kode',q:'Latih regresi linear dengan **semua** fitur di `X_latih`, lalu hitung MAE pada data uji.',s:'model = \nhasil = ',sol:'model=LinearRegression().fit(X_latih,y_latih)\nhasil=mean_absolute_error(y_uji,model.predict(X_uji))',h:'Tiga langkah: `.fit`, `.predict`, `mean_absolute_error`.'},
  {t:'kode',q:'Berapa tambahan `total_belanja` untuk tiap **tambahan satu bulan** berlangganan menurut model? Ambil koefisien `lama_bulan`.',s:'model = LinearRegression().fit(X_latih, y_latih)\nhasil = ',sol:'model=LinearRegression().fit(X_latih,y_latih)\nhasil=model.coef_[0]',h:'`model.coef_` berurutan sesuai urutan kolom X.'},
  {t:'pil',q:'MAE model Rp180 ribu, model malas Rp185 ribu. Apa keputusanmu?',o:['Pakai modelnya, lebih kecil berarti bagus','Model hampir tidak berguna, cari fitur atau pendekatan lain','MAE harus nol','Tambahkan data uji ke data latih'],a:1,e:'Perbaikannya sekitar 3%. Belum sepadan dengan kerumitannya.'},
  {t:'pil',img:'g7.png',alt:'Scatter plot selisih tebakan melebar ke kanan',q:'Grafik ini menampilkan **selisih** (nilai asli dikurangi tebakan) terhadap nilai tebakan. Apa artinya?',o:['Model sempurna','Model makin meleset untuk pelanggan bernilai besar','Data ujinya kurang','Semua tebakan terlalu tinggi'],a:1,e:'Titiknya melebar ke kanan. Untuk pelanggan besar, tebakannya kurang bisa dipegang.'}]},
{ n:17, judul:'Model churn pertama', proyek:'Pelanggan berhenti', data:['pelanggan.csv'], siap:MODEL, catat:'Sudah siap: `X_latih`, `X_uji`, `y_latih`, `y_uji`, daftar kolom `angka` dan `teks`, serta fungsi `siapkan()`.',
  konsep:`Regresi logistik menghasilkan **peluang** antara 0 dan 1. Kolom teks harus diubah menjadi angka dulu (**encoding**), dan kolom angka disamakan skalanya (**scaling**).

**Pipeline** menggabungkan semua langkah itu, sehingga skala dihitung dari data latih saja. Ini mencegah data uji ikut "terlihat" saat pelatihan.`,
  contoh:R`# siapkan() berisi scaling untuk kolom angka dan encoding untuk kolom teks
siap = siapkan().fit(X_latih)
print(X_latih.shape, "menjadi", siap.transform(X_latih).shape)
print(siap.get_feature_names_out())`,
  soal:[
  {t:'kode',q:'Ubah kolom `paket` dari `df` menjadi kolom 0/1 dengan pandas.',s:'hasil = ',sol:'hasil = pd.get_dummies(df["paket"])',h:'`pd.get_dummies(kolom)`.'},
  {t:'kode',q:'Buat pipeline `siapkan()` + `LogisticRegression(max_iter=1000)`, latih, lalu simpan **akurasi** pada data uji.',s:'model = make_pipeline( )\n\nhasil = ',sol:'model=make_pipeline(siapkan(),LogisticRegression(max_iter=1000)).fit(X_latih,y_latih)\nhasil=model.score(X_uji,y_uji)',h:'Masukkan dua langkah ke `make_pipeline`, panggil `.fit`, lalu `.score`.'},
  {t:'kode',q:'Berapa akurasi model malas yang selalu menebak **tidak berhenti** pada data uji?',s:'hasil = ',sol:'hasil=(y_uji==0).mean()',h:'Akurasinya sama dengan proporsi pelanggan yang memang tidak berhenti.'},
  {t:'kode',q:'Dengan pipeline yang sama, simpan **peluang berhenti** untuk semua data uji.',s:'model = \nhasil = ',sol:'model=make_pipeline(siapkan(),LogisticRegression(max_iter=1000)).fit(X_latih,y_latih)\nhasil=model.predict_proba(X_uji)[:,1]',urut:1,h:'`predict_proba` memberi dua kolom. Peluang kelas 1 ada di kolom kedua: `[:, 1]`.'},
  {t:'pil',q:'Kenapa scaler tidak boleh dihitung dari seluruh data sebelum dibagi?',o:['Terlalu lambat','Informasi data uji bocor ke pelatihan','Hasilnya jadi negatif','Scaler hanya untuk regresi'],a:1,e:'Rata-rata dan sebaran data uji ikut terpakai, sehingga nilai uji terlihat lebih baik dari kenyataan.'}]},
{ n:18, judul:'Memilih metrik', proyek:'Pelanggan berhenti', data:['pelanggan.csv'], siap:JADI, catat:'Model sudah dilatih. Tersedia `y_uji`, `tebak` (0/1), `peluang`, dan `metrics` dari sklearn.',
  konsep:`**Recall**: dari semua yang benar-benar berhenti, berapa yang tertangkap? **Precision**: dari semua yang kita tandai, berapa yang benar?

Batas 0,5 bukan aturan. Menurunkannya menaikkan recall dan biasanya menurunkan precision. Pilih batas dari **biaya** tiap jenis kesalahan. **ROC AUC** menilai kemampuan mengurutkan di semua batas sekaligus.`,
  contoh:R`print(metrics.confusion_matrix(y_uji, tebak))
print("baris = kenyataan, kolom = tebakan")
for batas in [0.2, 0.35, 0.5]:
    t = peluang >= batas
    print(batas, "recall", round(metrics.recall_score(y_uji, t), 2), "precision", round(metrics.precision_score(y_uji, t), 2))`,
  soal:[
  {t:'kode',q:'Berapa pelanggan yang **berhenti tetapi tidak tertangkap** model (batas 0,5)?',s:'hasil = ',sol:'hasil=((y_uji==1)&(tebak==0)).sum()',h:'Dua syarat: kenyataan 1 dan tebakan 0.'},
  {t:'kode',q:'Hitung **recall** pada batas **0,3**.',s:'hasil = ',sol:'hasil=metrics.recall_score(y_uji,peluang>=0.3)',h:'Buat tebakan baru dari `peluang >= 0.3`.'},
  {t:'kode',q:'Hitung **ROC AUC**.',s:'hasil = ',sol:'hasil=metrics.roc_auc_score(y_uji,peluang)',h:'Pakai `peluang`, bukan `tebak`.'},
  {t:'kode',q:'Menghubungi satu pelanggan berbiaya **Rp10.000**. Kehilangan pelanggan yang tidak tertangkap berbiaya **Rp150.000**. Hitung **total biaya** pada batas 0,3.',s:'t = peluang >= 0.3\nhasil = ',sol:'t=peluang>=0.3\nhasil=t.sum()*10000+((y_uji==1)&(~t)).sum()*150000',h:'Jumlah yang dihubungi × 10.000, ditambah jumlah yang berhenti tetapi tidak dihubungi × 150.000.'},
  {t:'kasus',q:'Mana yang lebih penting?',o:['Recall','Precision'],d:[
   ['Menyaring penyakit berbahaya sebelum pemeriksaan lanjutan.',0,'Melewatkan orang sakit jauh lebih mahal.'],
   ['Memblokir otomatis akun yang diduga penipu.',1,'Memblokir pelanggan jujur merugikan.'],
   ['Mengirim email murah ke pelanggan yang mungkin berhenti.',0,'Salah kirim hampir tidak berbiaya.'],
   ['Memberi voucher Rp500 ribu ke calon pelanggan berhenti.',1,'Setiap salah sasaran mahal.']]}]},
{ n:19, judul:'Pohon, hutan, overfitting', proyek:'Pelanggan berhenti', data:['pelanggan.csv'], siap:MODEL+R`
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score`, catat:'Tersedia `siapkan()`, data yang sudah dibagi, dan tiga jenis model.',
  konsep:`**Overfitting**: model menghafal data latih, termasuk kebetulannya. Tandanya: nilai latih sangat tinggi, nilai uji jauh di bawahnya.

**Cross-validation** membagi data latih menjadi 5 bagian dan bergantian menguji. Pakai ini untuk memilih model, lalu sentuh data uji **sekali saja** di akhir.`,
  contoh:R`for d in [2, 4, 8, None]:
    m = make_pipeline(siapkan(), DecisionTreeClassifier(max_depth=d, random_state=0)).fit(X_latih, y_latih)
    print("kedalaman", d, "| latih", round(m.score(X_latih, y_latih), 2), "| uji", round(m.score(X_uji, y_uji), 2))`,
  soal:[
  {t:'pil',q:'Jalankan kode di ruang coba. Pada kedalaman `None`, apa yang terjadi?',o:['Model terbaik karena akurasi latihnya tertinggi','Overfitting: hampir sempurna di data latih, lebih buruk di data uji','Underfitting','Datanya bocor'],a:1,e:'Selisih latih dan uji yang lebar adalah tanda menghafal.'},
  {t:'kode',q:'Hitung rata-rata **ROC AUC cross-validation** (cv=5) untuk pohon dengan `max_depth=4, random_state=0` pada data latih.',s:'m = make_pipeline(siapkan(), )\nhasil = ',sol:'m=make_pipeline(siapkan(),DecisionTreeClassifier(max_depth=4,random_state=0))\nhasil=cross_val_score(m,X_latih,y_latih,cv=5,scoring="roc_auc").mean()',h:'`cross_val_score(..., cv=5, scoring="roc_auc").mean()`.'},
  {t:'kode',q:'Hal yang sama untuk **regresi logistik** (`max_iter=1000`).',s:'hasil = ',sol:'m=make_pipeline(siapkan(),LogisticRegression(max_iter=1000))\nhasil=cross_val_score(m,X_latih,y_latih,cv=5,scoring="roc_auc").mean()',h:'Ganti modelnya saja.'},
  {t:'kode',q:'Hal yang sama untuk **random forest** (`n_estimators=60, random_state=0`). Ini butuh beberapa detik.',s:'hasil = ',sol:'m=make_pipeline(siapkan(),RandomForestClassifier(n_estimators=60,random_state=0))\nhasil=cross_val_score(m,X_latih,y_latih,cv=5,scoring="roc_auc").mean()',h:'Ganti modelnya saja.'},
  {t:'tulis',q:'Dari tiga angka tadi, model mana yang kamu pilih? Pertimbangkan nilai **dan** kemudahan menjelaskannya.',r:'Memilih regresi logistik masuk akal karena nilainya setara atau lebih baik dan mudah dijelaskan; memilih yang lain boleh bila beralasan dengan angka CV. Tidak memakai skor latih sebagai dasar.',c:'Regresi logistik: nilainya setara atau lebih baik dari dua lainnya, dan pengaruh tiap fitur mudah dijelaskan ke manajer.'}]},
{ n:20, judul:'Kebocoran dan prioritas', proyek:'Pelanggan berhenti', data:['pelanggan.csv'], siap:JADI, mandiri:1, catat:'Model dan data sudah siap seperti hari 18.',
  konsep:`Nilai yang **terlalu bagus** patut dicurigai. Tanya untuk tiap fitur: apakah ini sudah diketahui **sebelum** kejadian yang ditebak?

Orang bisnis tidak butuh peluang, mereka butuh **daftar tindakan**: siapa dihubungi dulu, kenapa, dan berapa banyak yang sanggup dihubungi.`,
  contoh:R`# Model curang: memakai kolom yang baru terisi setelah pelanggan berhenti
bocor = df["alasan_berhenti"].notna().astype(int)
print("AUC memakai alasan_berhenti:", metrics.roc_auc_score(df["berhenti"], bocor))
print("AUC model jujur:", round(metrics.roc_auc_score(y_uji, peluang), 3))`,
  soal:[
  {t:'kasus',q:'Kita menebak **pesanan akan dibatalkan** pada saat pesanan dibuat. Bocor atau aman?',o:['Aman','Bocor'],d:[
   ['Hari pemesanan',0,'Diketahui saat memesan.'],['Tanggal pengembalian dana',1,'Baru ada setelah batal.'],['Jumlah pesanan pelanggan sebelumnya',0,'Riwayat sudah ada.'],['Status akhir pesanan',1,'Itu targetnya sendiri.'],['Rating dari pelanggan',1,'Diberikan setelah pesanan selesai.']]},
  {t:'kode',q:'Tim hanya sanggup menghubungi **50 pelanggan**. Ambil 50 pelanggan uji dengan peluang tertinggi, lalu hitung **berapa yang benar-benar berhenti**.',s:'tabel = X_uji.assign(peluang=peluang, berhenti=y_uji)\nhasil = ',sol:'tabel=X_uji.assign(peluang=peluang,berhenti=y_uji)\nhasil=tabel.nlargest(50,"peluang")["berhenti"].sum()',h:'`nlargest(50, "peluang")`, lalu jumlahkan kolom `berhenti`.'},
  {t:'kode',q:'Berapa yang akan tertangkap kalau 50 pelanggan dipilih **acak**? Hitung nilai harapannya: 50 × proporsi berhenti di data uji.',s:'hasil = ',sol:'hasil=50*y_uji.mean()',h:'Rata-rata `y_uji` adalah proporsinya.'},
  {t:'kode',q:'Fitur mana yang paling **menaikkan** peluang berhenti? Ambil nama fitur dengan koefisien terbesar.',s:'koef = pd.Series(model[-1].coef_[0], index=model[0].get_feature_names_out())\nhasil = ',sol:'koef = pd.Series(model[-1].coef_[0], index=model[0].get_feature_names_out())\nhasil=koef.idxmax()',h:'Pakai `idxmax()`.'},
  {t:'tulis',besar:1,q:'Tulis ringkasan untuk manajer layanan pelanggan: siapa yang dihubungi, apa untungnya dibanding memilih acak, dan apa yang sebaiknya ditawarkan. Tanpa istilah teknis.',r:'Tanpa istilah AUC/recall; menyebut jumlah tertangkap dari 50 dibanding acak (sekitar 12); menyebut ciri pelanggan berisiko (banyak keluhan, jarang login, bayar manual, pelanggan baru); tawaran terkait ciri; mengakui model bisa salah.',c:'Pola: "Hubungi 50 pelanggan di daftar ini. Sekitar X dari 50 memang akan pergi, sedangkan memilih acak hanya menemukan sekitar 12. Ciri mereka: banyak keluhan dan jarang login. Mulai dengan menyelesaikan keluhannya."'}]}
);
