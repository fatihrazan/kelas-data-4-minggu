const MINI = R`pesanan = pd.read_csv("pesanan.csv", parse_dates=["tgl_pesan", "tgl_tiba"])
item = pd.read_csv("item.csv")
produk = pd.read_csv("produk.csv")
ulasan = pd.read_csv("ulasan.csv")`;
const TELAT = MINI + R`
selesai = pesanan[pesanan["status"] == "selesai"].copy()
selesai["lama"] = (selesai["tgl_tiba"] - selesai["tgl_pesan"]).dt.days
selesai["telat"] = selesai["lama"] > selesai["janji_hari"]`;
const TB = ['pesanan.csv','item.csv','produk.csv','ulasan.csv'];
const OLIST = 'https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce';
HARI.push(
{ n:22, judul:'Memahami banyak tabel', proyek:'Proyek akhir Olist', data:TB, siap:MINI, catat:'Tersedia empat tabel mini: `pesanan`, `item`, `produk`, `ulasan`. Bentuknya mirip Olist, tetapi kecil.', olist:'Unduh Olist, buka tiap file dengan `head()` dan `shape`, lalu gambar hubungan antar tabelnya.',
  konsep:`Data bisnis nyata tersebar di banyak tabel. Untuk tiap tabel, tanya: satu baris mewakili apa, dan kolom mana yang menjadi **kunci**?

Kalau kunci berulang di satu tabel (satu pesanan punya banyak item), hubungannya **satu ke banyak**. Di situlah kesalahan hitung paling sering terjadi.`,
  contoh:R`for nama, t in [("pesanan", pesanan), ("item", item), ("produk", produk), ("ulasan", ulasan)]:
    print(nama, t.shape, list(t.columns))`,
  soal:[
  {t:'kode',q:'Di tabel mana `id_pesanan` **tidak unik**? Jawab dengan nama tabelnya sebagai teks.',s:'hasil = ""',sol:'hasil = "item"',h:'Cek `.is_unique` pada `pesanan`, `item`, dan `ulasan`.'},
  {t:'kode',q:'Berapa pesanan yang berisi **lebih dari satu baris item**?',s:'hasil = ',sol:'hasil=(item.groupby("id_pesanan").size()>1).sum()',h:'Hitung baris per pesanan, bandingkan dengan 1, lalu jumlahkan.'},
  {t:'kode',q:'Berapa pesanan **selesai** yang tidak punya ulasan?',s:'hasil = ',sol:'s=pesanan[pesanan.status=="selesai"]\nhasil=(~s["id_pesanan"].isin(ulasan["id_pesanan"])).sum()',h:'`.isin(...)` memeriksa keanggotaan. Tanda `~` membaliknya.'},
  {t:'tulis',besar:1,q:'**Rencana proyek akhir.** Tulis satu pertanyaan bisnis untuk data Olist, siapa yang memakai jawabannya, tabel yang dibutuhkan, dan langkah analisismu.',r:'Satu pertanyaan spesifik yang bisa dijawab data Olist (pesanan, item, produk, penjual, pembayaran, ulasan, lokasi), pengguna jawaban dan keputusannya jelas, tabel yang relevan disebut, langkah masuk akal dan muat dikerjakan 5 hari.',c:'Contoh: "Apakah keterlambatan kirim menurunkan skor ulasan, dan kategori mana yang paling terdampak?" untuk tim operasional. Tabel: orders, order_items, products, order_reviews.'}]},
{ n:23, judul:'Gabung tabel', proyek:'Proyek akhir Olist', data:TB, siap:MINI, catat:'Tersedia `pesanan`, `item`, `produk`, `ulasan`.', olist:'Gabungkan tabel yang kamu butuhkan. Catat jumlah baris sebelum dan sesudah tiap `merge`.',
  konsep:`Setelah \`merge\`, selalu cek jumlah baris. Menggabungkan tabel satu-ke-banyak **menggandakan** baris, sehingga jumlah uang atau skor bisa terhitung dua kali.

Cara amannya: **ringkas dulu** tabel yang banyak menjadi satu baris per kunci, baru gabungkan.`,
  contoh:R`g = item.merge(produk, on="id_produk", how="left")
print(len(item), "menjadi", len(g))
salah = pesanan.merge(item, on="id_pesanan")
print("pesanan:", len(pesanan), "| setelah merge langsung:", len(salah))`,
  soal:[
  {t:'kode',q:'Gabungkan `item` dengan `produk`, buat `nilai` (jumlah × harga), lalu simpan **total nilai per kategori**.',s:'g = \nhasil = ',sol:'g=item.merge(produk,on="id_produk")\ng["nilai"]=g.jumlah*g.harga\nhasil=g.groupby("kategori")["nilai"].sum()',h:'Merge pada `id_produk`, buat kolom, lalu groupby.'},
  {t:'kode',q:'Buat tabel `total` berisi **satu baris per pesanan** dengan total nilainya, gabungkan ke `pesanan`, lalu hitung **rata-rata nilai per pesanan** untuk tiap `wilayah`.',s:'g = item.merge(produk, on="id_produk")\n\nhasil = ',tinggi:1,sol:'g=item.merge(produk,on="id_produk")\ng["nilai"]=g.jumlah*g.harga\nt=g.groupby("id_pesanan",as_index=False)["nilai"].sum()\nhasil=pesanan.merge(t,on="id_pesanan").groupby("wilayah")["nilai"].mean()',h:'Ringkas `nilai` per `id_pesanan` dulu dengan `as_index=False`.'},
  {t:'kode',q:'Hitung rata-rata `skor` ulasan per `wilayah`.',s:'hasil = ',sol:'hasil=ulasan.merge(pesanan,on="id_pesanan").groupby("wilayah")["skor"].mean()',h:'Satu merge, lalu groupby.'},
  {t:'pil',q:'Kamu menggabungkan `ulasan` dengan `item`, lalu menghitung rata-rata skor. Kenapa hasilnya bisa bergeser?',o:['Skor berubah saat merge','Pesanan berisi banyak item terhitung lebih dari sekali','Merge menghapus skor rendah','Tidak bisa bergeser'],a:1,e:'Pesanan dengan 3 item menyumbang skornya 3 kali.'},
  {t:'pil',q:'Kamu ingin **semua pesanan tetap ada** walaupun tanpa ulasan. Pakai apa?',o:['pesanan.merge(ulasan, how="inner")','pesanan.merge(ulasan, how="left")','pesanan.merge(ulasan, how="right")','pd.concat([pesanan, ulasan])'],a:1,e:'`left` mempertahankan semua baris tabel kiri. Yang tidak cocok diisi kosong.'}]},
{ n:24, judul:'Cleaning dan EDA proyek', proyek:'Proyek akhir Olist', data:TB, siap:MINI, catat:'Tersedia `pesanan`, `item`, `produk`, `ulasan`. Kolom tanggal sudah bertipe tanggal.', olist:'Bersihkan data Olist-mu, buat 5 grafik, dan tulis empat kalimat untuk tiap grafik.',
  konsep:`Pada data pesanan, waktu adalah sumber cerita: berapa lama sampai, seberapa sering terlambat, dan kapan memburuk.

Nilai kosong sering **bermakna**. Tanggal tiba yang kosong biasanya berarti pesanannya batal, bukan data hilang. Periksa sebelum membuang.`,
  contoh:R`print(pesanan.groupby("status")["tgl_tiba"].agg(["size", "count"]))
print("size = semua baris, count = yang terisi")`,
  soal:[
  {t:'pil',q:'Jalankan kode di ruang coba. Kenapa `tgl_tiba` kosong?',o:['Data hilang secara acak','Semua yang kosong adalah pesanan batal','Kurir lupa mencatat','Format tanggalnya salah'],a:1,e:'Pesanan batal tidak pernah tiba. Jadi untuk analisis pengiriman, saring yang selesai saja, tidak perlu mengisi.'},
  {t:'kode',q:'Untuk pesanan **selesai**, hitung lama kirim dalam hari. Simpan **mediannya**.',s:'s = pesanan[pesanan["status"] == "selesai"].copy()\nhasil = ',sol:'s=pesanan[pesanan["status"]=="selesai"].copy()\nhasil=(s.tgl_tiba-s.tgl_pesan).dt.days.median()',h:'Selisih dua tanggal punya `.dt.days`.'},
  {t:'kode',q:'Pesanan **telat** kalau lama kirimnya melebihi `janji_hari`. Hitung **proporsi telat per wilayah** untuk pesanan selesai.',s:'s = pesanan[pesanan["status"] == "selesai"].copy()\n\nhasil = ',tinggi:1,sol:'s=pesanan[pesanan["status"]=="selesai"].copy()\ns["telat"]=(s.tgl_tiba-s.tgl_pesan).dt.days>s.janji_hari\nhasil=s.groupby("wilayah")["telat"].mean()',h:'Buat kolom benar/salah, lalu rata-ratakan per wilayah.'},
  {t:'kode',q:'Gambar **histogram** lama kirim pesanan selesai, dengan judul dan nama sumbu x.',s:'\nplt.show()',cek:R`ax = plt.gcf().axes
assert ax and ax[0].patches, "Belum ada histogram yang tergambar."
assert ax[0].get_xlabel(), "Beri nama sumbu x."
assert ax[0].get_title(), "Beri judul."`,sol:'s=pesanan[pesanan["status"]=="selesai"]\n(s.tgl_tiba-s.tgl_pesan).dt.days.hist(bins=15)\nplt.xlabel("Hari")\nplt.title("Separuh pesanan tiba dalam 6 hari")',h:'Hitung lama kirim, `.hist()`, `plt.xlabel`, `plt.title`.'},
  {t:'tulis',q:'Dari data **Olist-mu**: tulis dua temuan EDA yang paling berguna untuk pertanyaan proyekmu, dan satu keputusan cleaning beserta alasannya.',r:'Dua temuan dengan angka yang relevan dengan satu pertanyaan bisnis; satu keputusan cleaning dengan alasan dan dampaknya.',c:'Pola: "Temuan: … (angka). Kaitannya dengan pertanyaan: … Cleaning: pesanan tanpa tanggal tiba saya keluarkan karena …, jumlahnya …% dari data."'}]},
{ n:25, judul:'Analisis inti', proyek:'Proyek akhir Olist', data:TB, siap:TELAT+'\nfrom scipy import stats', catat:'Tersedia `selesai` dengan kolom `lama` dan `telat`, ditambah empat tabel dan `stats`.', olist:'Jawab pertanyaan proyekmu dengan uji statistik atau model. Pilih satu, jangan keduanya.',
  konsep:`Satu pertanyaan, satu jawaban utama, lalu **periksa penjelasan lain**. Kalau pesanan telat skornya rendah, apakah itu karena telat, atau karena wilayahnya?

Cara sederhana memeriksanya: bandingkan di dalam tiap wilayah. Kalau selisihnya tetap ada, penjelasan "karena wilayah" melemah.`,
  contoh:R`g = selesai.merge(ulasan, on="id_pesanan")
g.groupby("telat")["skor"].agg(["mean", "count"])`,
  soal:[
  {t:'kode',q:'Berapa selisih rata-rata skor: **tepat waktu dikurangi telat**?',s:'g = selesai.merge(ulasan, on="id_pesanan")\nhasil = ',sol:'g=selesai.merge(ulasan,on="id_pesanan")\nm=g.groupby("telat")["skor"].mean()\nhasil=m[False]-m[True]',h:'Indeks hasil groupby adalah `True` dan `False`.'},
  {t:'kode',q:'Buat tabel rata-rata skor dengan **baris = wilayah** dan **kolom = telat**.',s:'g = selesai.merge(ulasan, on="id_pesanan")\nhasil = ',sol:'g=selesai.merge(ulasan,on="id_pesanan")\nhasil=g.pivot_table(index="wilayah",columns="telat",values="skor",aggfunc="mean")',h:'`pivot_table` atau `groupby` dua kolom lalu `.unstack()`.'},
  {t:'kode',q:'Berapa **p-value** uji t untuk selisih skor tepat waktu dan telat (`equal_var=False`)? Cukup jawab **True** kalau di bawah 0,05.',s:'g = selesai.merge(ulasan, on="id_pesanan")\nhasil = ',sol:'g=selesai.merge(ulasan,on="id_pesanan")\nhasil=stats.ttest_ind(g[g.telat].skor,g[~g.telat].skor,equal_var=False).pvalue<0.05',h:'Bandingkan `.pvalue` dengan 0.05.'},
  {t:'pil',q:'Di tiap wilayah, skor pesanan telat tetap lebih rendah. Artinya?',o:['Terbukti pasti telat adalah satu-satunya sebab','Wilayah saja tidak cukup menjelaskan selisihnya','Wilayah tidak berpengaruh sama sekali','Datanya salah'],a:1,e:'Penjelasan lewat wilayah melemah, tetapi faktor lain, misalnya jenis produk, masih mungkin.'},
  {t:'tulis',q:'Dari data **Olist-mu**: tulis jawaban pertanyaan proyekmu dalam dua kalimat, dengan angka. Lalu sebutkan satu penjelasan lain yang sudah atau belum kamu periksa.',r:'Jawaban langsung dengan angka; satu penjelasan alternatif yang masuk akal dan status pemeriksaannya jujur.',c:'Pola: "Pesanan telat mendapat skor rata-rata X, tepat waktu Y. Selisih ini tetap ada di tiap wilayah. Yang belum saya periksa: kategori produk."'}]},
{ n:26, judul:'Menyusun cerita', proyek:'Proyek akhir Olist', data:TB, siap:TELAT, catat:'Tersedia `selesai` dengan kolom `lama` dan `telat`, serta empat tabel.', olist:'Rapikan notebook: hapus sel coba-coba, beri judul tiap bagian, jalankan ulang dari atas.',
  konsep:`Susunan laporan yang dibaca sampai habis: **jawaban → bukti → saran → batasan**. Metode ditaruh di belakang, untuk yang ingin memeriksa.

Satu grafik utama yang jelas lebih kuat daripada lima grafik biasa. Judulnya adalah temuan itu sendiri.`,
  contoh:R`# Dampak kalau pesanan telat berkurang separuh
g = selesai.merge(ulasan, on="id_pesanan")
print(g["skor"].mean())`,
  soal:[
  {t:'kode',q:'Buat tabel ringkas per `wilayah` dari `selesai`: kolom `pesanan` (jumlah baris) dan `persen_telat` (dalam persen, dibulatkan **1 desimal**).',s:'hasil = selesai.groupby("wilayah").agg()',sol:'hasil=selesai.groupby("wilayah").agg(pesanan=("telat","size"),persen_telat=("telat","mean"))\nhasil["persen_telat"]=(hasil["persen_telat"]*100).round(1)',h:'`.agg(pesanan=("telat", "size"), persen_telat=("telat", "mean"))`, lalu kali 100 dan bulatkan.'},
  {t:'kode',q:'Buat **grafik utama**: batang persen telat per wilayah, diurutkan, dengan judul berupa temuan.',s:'\nplt.show()',cek:R`ax = plt.gcf().axes
assert ax and len(ax[0].patches) == 4, "Seharusnya ada empat batang, satu per wilayah."
p = ax[0].patches
t = [b.get_height() for b in p] if len({round(b.get_width(), 6) for b in p}) == 1 else [b.get_width() for b in p]
assert t == sorted(t) or t == sorted(t, reverse=True), "Urutkan batangnya menurut nilai."
assert len(ax[0].get_title().split()) >= 4, "Tulis judul berupa temuan, minimal 4 kata."`,sol:'(selesai.groupby("wilayah")["telat"].mean()*100).sort_values().plot(kind="barh")\nplt.title("Hampir separuh pesanan Sulawesi telat")',h:'Groupby, `sort_values()`, `.plot(kind="barh")`, lalu `plt.title`.'},
  {t:'tulis',besar:1,q:'Tulis **ringkasan satu halaman** proyek Olist-mu: jawaban, bukti (2 sampai 3 angka), saran, dan batasan.',r:'Urutan jawaban, bukti, saran, batasan. Ada 2-3 angka. Saran mengikuti bukti dan bisa dilakukan. Batasan jujur. Bahasa orang bisnis.',c:'Kalimat pertama harus sudah menjawab pertanyaanmu. Kalau pembaca berhenti di situ, dia tetap tahu harus melakukan apa.'}]},
{ n:27, judul:'Presentasi dan tanya jawab', proyek:'Proyek akhir Olist', data:TB, siap:TELAT, catat:'Tabel mini masih tersedia kalau kamu ingin mencoba sesuatu.', mandiri:1, olist:'Unggah notebook ke Kaggle atau GitHub dengan README berisi ringkasan satu halamanmu.',
  konsep:`Presentasi 10 menit: 1 menit masalah, 1 menit jawaban, 5 menit bukti, 2 menit saran, 1 menit batasan. Latih dengan suara keras sekali sebelum tanya jawab.

Kalau tidak tahu jawabannya, katakan apa yang sudah diperiksa dan bagaimana kamu akan mencari tahu. Itu lebih dipercaya daripada menebak.`,
  contoh:R`# Ruang bebas
selesai.head()`,
  soal:[
  {t:'manajer',q:'Tempel ringkasan proyekmu, lalu jawab pertanyaan **manajer**. Ia akan bertanya 5 kali, satu per satu, lalu memberi masukan.'},
  {t:'tulis',q:'Refleksi: apa yang sekarang bisa kamu lakukan sendiri tetapi belum bisa empat minggu lalu? Apa satu hal yang ingin kamu perdalam?',r:'Refleksi konkret tentang kemampuan, bukan umum; satu hal lanjutan yang spesifik.',c:'Tidak ada kunci. Yang berguna adalah contoh konkret, misalnya "sekarang saya cek arti baris dulu sebelum menghitung".'}]}
);
