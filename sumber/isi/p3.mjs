import { py, pil, kasus, tulis, R, S } from './alat.mjs';
import { lama } from './lama.mjs';
const A = { alat:'py', data:[], siap:'', catat:'`pd`, `np`, dan `plt` sudah diimpor.' };
const K = { alat:'py', data:['kedai_bersih.csv'], siap:R`df = pd.read_csv("kedai_bersih.csv", parse_dates=["tanggal"])
df["omzet"] = df["jumlah"] * df["harga"]`, catat:'`df` berisi transaksi kedai Bu Rini, lengkap dengan kolom `omzet`.' };
export default [
{ m:6, h:1, judul:'Python sebagai kalkulator yang ingat', ...A, sumber:[S.numpy],
  pesan:'Bu Rini lagi! Tiap Senin aku menyusun laporan yang sama: buka file, saring, hitung, tulis. Satu jam habis. Bisa otomatis?',
  materi:[
  {j:'Variabel dan jenis nilai',t:'Variabel adalah nama untuk sebuah nilai. Jenis yang paling sering: `int` (bulat), `float` (desimal), `str` (teks), dan `bool` (`True`/`False`).\n\nTeks dan angka tidak bisa dijumlahkan langsung. Ubah dulu dengan `int()`, `float()`, atau `str()`.',k:R`harga = 18000
jumlah = "3"
print(type(jumlah))
print(harga * int(jumlah))`,b:'`"3" * 18000` tidak error, tetapi mengulang teks 18.000 kali. Karena itu selalu cek jenisnya.'},
  {j:'f-string untuk kalimat laporan',t:'Awali teks dengan `f`, lalu taruh variabel di dalam kurung kurawal. Tambahkan format: `{x:,.0f}` memberi pemisah ribuan, `{x:.1%}` mengubah proporsi menjadi persen.',k:R`omzet = 42083000
porsi = 0.4231
print(f"Omzet Rp{omzet:,.0f}, UGM {porsi:.1%}")`,b:'Pemisah ribuannya memakai koma gaya Inggris. Ganti dengan `.replace(",", ".")` untuk gaya Indonesia.'},
  {j:'Membuat keputusan dengan if',t:'Baris setelah `:` harus menjorok ke dalam. `elif` untuk syarat berikutnya, `else` untuk sisanya.',k:R`transaksi = 28
if transaksi >= 30:
    pesan = "ramai"
elif transaksi >= 20:
    pesan = "biasa"
else:
    pesan = "sepi"
pesan`}],
  soal:[
  py('Omzet hari ini 1.250.000 dan kemarin 1.000.000. Simpan **persen kenaikannya** ke `hasil`.','hari_ini = 1250000\nkemarin = 1000000\nhasil = ','hari_ini=1250000\nkemarin=1000000\nhasil=(hari_ini-kemarin)/kemarin*100','(baru − lama) ÷ lama × 100.',[['/ ?hari_ini','metode','Pembaginya nilai awal, yaitu kemarin.'],['hari_ini ?- ?kemarin ?/','syntax','Pembagian dikerjakan lebih dulu. Beri kurung pada pengurangannya.']],{q:'Omzet bulan ini 38.000.000 dan bulan lalu 40.000.000. Simpan **persen perubahannya** ke `hasil`.',s:'ini = 38000000\nlalu = 40000000\nhasil = ',sol:'hasil=(38000000-40000000)/40000000*100'}),
  py('Buat kalimat persis `Latte terjual 215 gelas` dari dua variabel, simpan ke `hasil`.','produk = "Latte"\nn = 215\nhasil = ','hasil="Latte terjual 215 gelas"','f-string dengan dua kurung kurawal.',[["\\+ ?n",'syntax','Teks tidak bisa ditambah angka. Pakai f-string atau `str(n)`.']],{q:'Buat kalimat persis `UGM: 42.3%` dari `cabang = "UGM"` dan `p = 0.423`.',s:'cabang = "UGM"\np = 0.423\nhasil = ',sol:'hasil="UGM: 42.3%"'}),
  py('Diskon 10% kalau belanja **minimal 100.000**, selain itu tidak ada. Hitung yang dibayar untuk `belanja = 100000`.','belanja = 100000\nif belanja    :\n    hasil = \nelse:\n    hasil = ','hasil=100000*0.9','Kata "minimal" berarti `>=`.',[['> ?100000','baca','"Minimal 100.000" termasuk tepat 100.000. Pakai `>=`.'],['\\* ?0\\.1\\b','metode','Mengalikan 0,1 memberi besar diskonnya, bukan yang dibayar.']],{q:'Ongkir gratis kalau belanja **lebih dari 50.000**, selain itu 9.000. Hitung total bayar untuk `belanja = 50000`.',s:'belanja = 50000\nhasil = ',sol:'hasil=59000'}),
  pil('Apa hasil `"5" + "3"`?',['8','"53"','Error','"8"'],1,'Dua teks disambung, bukan dijumlahkan.',['Itu untuk angka tanpa kutip.',null,'Teks dengan teks boleh disambung.','Python tidak menghitung isi teks.'])]},
{ m:6, h:2, judul:'Daftar, kamus, dan perulangan', ...A, sumber:[S.numpy],
  pesan:'Ada enam produk dan tiga cabang. Jangan suruh aku menyalin kode delapan belas kali ya.',
  materi:[
  {j:'List dan dictionary',t:'**List** menyimpan urutan: `[18000, 15000]`, diambil dengan nomor mulai dari 0. **Dictionary** menyimpan pasangan nama dan nilai: `{"Latte": 24000}`, diambil dengan namanya.',k:R`harga = {"Latte": 24000, "Matcha": 25000}
harga["Americano"] = 15000
print(harga["Latte"], len(harga))
[10, 20, 30][0]`},
  {j:'for mengulang',t:'`for x in daftar:` menjalankan blok di bawahnya untuk tiap isi. Pola umum: siapkan penampung kosong **sebelum** perulangan, lalu isi di dalamnya.',k:R`total = 0
for h in [18000, 15000, 24000]:
    total += h
total`,b:'Kalau `total = 0` ditulis di dalam perulangan, nilainya kembali nol setiap kali.'},
  {j:'List comprehension',t:'Bentuk singkatnya: `[ekspresi for x in daftar if syarat]`.',k:R`[h * 2 for h in [1, 5, 8] if h > 2]`}],
  soal:[
  py('Hitung total omzet dari dictionary ini: jumlah × harga tiap produk.','harga = {"Latte": 24000, "Matcha": 25000, "Americano": 15000}\nterjual = {"Latte": 12, "Matcha": 7, "Americano": 20}\nhasil = 0\nfor p in harga:\n    ','hasil=24000*12+25000*7+15000*20','Tambahkan `harga[p] * terjual[p]` ke `hasil`.',[['hasil = harga','metode','Tanda `=` menimpa nilai sebelumnya. Pakai `+=` untuk menambahkan.']],{q:'Hitung **total barang terjual** dari dictionary `terjual` dengan perulangan.',s:'terjual = {"Latte": 12, "Matcha": 7, "Americano": 20}\nhasil = 0\n',sol:'hasil=39'}),
  py('Dari daftar suhu mesin, ambil yang **di atas 92** menjadi list baru.','suhu = [90, 95, 92, 97, 88]\nhasil = [ ]','hasil=[95,97]','`[x for x in suhu if ...]`.',[['>= ?92','baca','"Di atas 92" tidak termasuk 92.']],{q:'Dari daftar `nama = ["Adit", "Eka", "Gita", "Oki"]`, ambil yang **panjangnya 3 huruf**.',s:'nama = ["Adit", "Eka", "Gita", "Oki"]\nhasil = [ ]',sol:'hasil=["Eka","Oki"]'},{urut:1}),
  py('Hitung kemunculan tiap produk di daftar pesanan, simpan sebagai dictionary.','pesanan = ["Latte", "Matcha", "Latte", "Latte", "Matcha", "Americano"]\nhasil = {}\nfor p in pesanan:\n    ','hasil={"Latte":3,"Matcha":2,"Americano":1}','`hasil[p] = hasil.get(p, 0) + 1`.',[['hasil\\[p\\] \\+= 1','nama','Saat pertama kali, kuncinya belum ada. Pakai `hasil.get(p, 0)`.']],{q:'Hitung kemunculan tiap huruf di `"makan"`, simpan sebagai dictionary.',s:'hasil = {}\nfor h in "makan":\n    ',sol:'hasil={"m":1,"a":2,"k":1,"n":1}'}),
  pil('Kenapa hasil akhirnya hanya nilai terakhir, bukan total?',['Python salah hitung','Penampungnya ditimpa dengan `=` di setiap putaran','List terlalu pendek','for hanya berjalan sekali'],1,'Gunakan `+=` dan siapkan penampung sebelum perulangan.',['Python mengikuti perintah yang ditulis.',null,'Panjangnya tidak berpengaruh.','Perulangannya berjalan, hasilnya yang tertimpa.'])]},
{ m:6, h:3, judul:'Fungsi buatan sendiri', ...A, sumber:[S.numpy],
  pesan:'Format rupiahnya tolong seragam di semua laporan. Dan kalau ada data aneh, jangan sampai programnya berhenti di tengah.',
  materi:[
  {j:'def dan return',t:'Fungsi membungkus langkah yang dipakai berulang. `return` mengembalikan hasil. `print` hanya menampilkan, sehingga hasilnya tidak bisa dipakai lagi.',k:R`def rupiah(x):
    return "Rp" + f"{x:,.0f}".replace(",", ".")

print(rupiah(42083000))`,b:'Tanpa `return`, fungsi mengembalikan `None`.'},
  {j:'Nilai bawaan',t:'Parameter bisa punya nilai bawaan yang dipakai kalau tidak diisi: `def pajak(x, tarif=0.11)`.',k:R`def pajak(x, tarif=0.11):
    return x * tarif

print(round(pajak(100000)), round(pajak(100000, tarif=0.1)))`},
  {j:'Menghadapi data aneh',t:'`try` mencoba, `except` menangani error tertentu. Tangkap error yang spesifik, dan kembalikan sesuatu yang bisa dikenali, misalnya `None`. Menelan semua error membuat masalah tersembunyi.',k:R`def ke_angka(t):
    try:
        return int(t.replace("Rp", "").replace(".", ""))
    except ValueError:
        return None

[ke_angka("Rp18.000"), ke_angka("-")]`}],
  soal:[
  py('Buat fungsi `margin(harga, modal)` yang mengembalikan **margin dalam persen dari harga**. Lalu panggil untuk harga 24000 dan modal 10500.','def margin(harga, modal):\n    \n\nhasil = margin(24000, 10500)','hasil=(24000-10500)/24000*100','(harga − modal) ÷ harga × 100, lalu `return`.',[['print\\(','syntax','`print` tidak mengembalikan nilai, jadi `hasil` berisi `None`. Pakai `return`.'],['/ ?modal','metode','Membagi dengan modal menghasilkan markup. Margin dibagi dengan harga jual.']],{q:'Buat fungsi `markup(harga, modal)` dalam **persen dari modal**, lalu panggil untuk 24000 dan 10500.',s:'def markup(harga, modal):\n    \n\nhasil = markup(24000, 10500)',sol:'hasil=(24000-10500)/10500*100'}),
  py('Buat fungsi `kelas(x)`: `"tinggi"` kalau x ≥ 80, `"cukup"` kalau x ≥ 60, selain itu `"rendah"`. Terapkan pada daftar.','def kelas(x):\n    \n\nhasil = [kelas(x) for x in [90, 60, 59, 80]]','hasil=["tinggi","cukup","rendah","tinggi"]','Periksa dari batas tertinggi dulu.',[['if x >= 60[\\s\\S]*>= 80','urut','Syarat 60 diperiksa lebih dulu, jadi nilai 90 berhenti di "cukup".']],{q:'Buat fungsi `ukuran(ml)`: `"besar"` kalau ≥ 450, `"sedang"` kalau ≥ 300, selain itu `"kecil"`. Terapkan pada daftar.',s:'def ukuran(ml):\n    \n\nhasil = [ukuran(x) for x in [300, 500, 250, 450]]',sol:'hasil=["sedang","besar","kecil","besar"]'},{urut:1}),
  py('Lengkapi `ke_angka` supaya teks yang bukan angka menjadi `None`, bukan error.','def ke_angka(t):\n    return int(t.replace("Rp", "").replace(".", ""))\n\nhasil = [ke_angka(x) for x in ["Rp12.500", "kosong", "8000"]]','hasil=[12500,None,8000]','Bungkus dengan `try` dan `except ValueError`.',[['return 0','metode','Nol terlihat seperti harga sungguhan dan akan menurunkan rata-rata. Kembalikan `None`.']],{q:'Buat `bagi(a, b)` yang mengembalikan `None` kalau pembaginya nol.',s:'def bagi(a, b):\n    \n\nhasil = [bagi(10, 4), bagi(3, 0)]',sol:'hasil=[2.5,None]'},{urut:1}),
  pil('`except:` tanpa nama error berbahaya karena?',['Membuat kode lambat','Menyembunyikan kesalahan ketik dan masalah lain yang seharusnya terlihat','Tidak didukung Python','Hanya bekerja untuk angka'],1,'Tangkap error yang kamu perkirakan saja.',['Kecepatannya tidak berarti.',null,'Didukung, tetapi tidak dianjurkan.','Berlaku untuk semua jenis error.'])]},
{ m:6, h:4, judul:'NumPy: hitung sekaligus', ...A, sumber:[S.numpy],
  pesan:'Aku mau mencoba simulasi: bagaimana kalau semua harga naik 5%? Berapa omzetnya?',
  materi:[
  {j:'Array dan operasi sekaligus',t:'Array NumPy menghitung semua isinya tanpa perulangan. Pada list biasa, `[1, 2] * 2` mengulang isinya. Pada array, setiap angka dikali 2.',k:R`harga = np.array([18000, 15000, 24000])
print(harga * 1.05)
[1, 2] * 2`},
  {j:'Bentuk dan arah hitung',t:'`shape` memberi ukuran (baris, kolom). `axis=0` meringkas **ke bawah** sehingga hasilnya satu per kolom, `axis=1` meringkas **ke samping** sehingga hasilnya satu per baris.',k:R`# baris = cabang, kolom = produk
jual = np.array([[10, 4, 6],
                 [3, 8, 5]])
print(jual.shape)
print(jual.sum(axis=0), jual.sum(axis=1))`,b:'Cara mengingat: axis yang disebut adalah yang **hilang**.'},
  {j:'Memilih dan membuat acak',t:'`a[a > 10]` menyaring isi. `np.where(syarat, x, y)` bekerja seperti `IF`. `np.random.default_rng(1)` membuat angka acak yang bisa diulang.',k:R`a = np.array([5, 12, 20])
print(a[a > 10])
print(np.where(a > 10, "banyak", "sedikit"))`}],
  soal:[
  py('Omzet baru kalau semua harga **naik 5%** dan jumlah terjual tetap. Simpan totalnya.','harga = np.array([18000, 15000, 24000])\njual = np.array([300, 180, 170])\nhasil = ','hasil=(np.array([18000,15000,24000])*1.05*np.array([300,180,170])).sum()','Kalikan tiga hal per produk, lalu jumlahkan.',[['harga.*\\.sum\\(\\) ?\\* ?jual','metode','Jumlah harga dikali jumlah jual mencampur semua produk. Kalikan per produk dulu.'],['\\* ?0\\.05','metode','Mengalikan 0,05 hanya memberi kenaikannya. Pakai 1,05.']],{q:'Omzet baru kalau harga **turun 10%** dan jumlah terjual **naik 20%**. Simpan totalnya.',s:'harga = np.array([18000, 15000, 24000])\njual = np.array([300, 180, 170])\nhasil = ',sol:'hasil=(np.array([18000,15000,24000])*0.9*np.array([300,180,170])*1.2).sum()'}),
  py('Baris adalah hari, kolom adalah cabang. Hitung **total tiap cabang**.','a = np.array([[20, 12, 9], [25, 14, 8], [18, 20, 15]])\nhasil = ','hasil=np.array([63,46,32])','Hasilnya harus tiga angka, satu per kolom.',[['axis ?= ?1','pilih','`axis=1` memberi total tiap **hari**. Untuk tiap kolom, pakai `axis=0`.']],{q:'Dengan data yang sama, hitung **rata-rata tiap hari** (baris).',s:'a = np.array([[20, 12, 9], [25, 14, 8], [18, 20, 15]])\nhasil = ',sol:'hasil=np.array([20,12,9,25,14,8,18,20,15]).reshape(3,3).mean(axis=1)'},{urut:1}),
  py('Ganti semua nilai **di atas 50** menjadi 50, sisanya tetap.','x = np.array([12, 80, 45, 50, 99])\nhasil = ','hasil=np.array([12,50,45,50,50])','`np.where(syarat, 50, x)` atau `np.minimum`.',[['x\\[x ?> ?50\\] ?$','metode','Itu mengambil yang besar saja dan membuang sisanya.']],{q:'Ubah semua nilai **negatif** menjadi 0.',s:'x = np.array([5, -3, 8, -1])\nhasil = ',sol:'hasil=np.array([5,0,8,0])'},{urut:1}),
  pil('Mana yang menghasilkan `[2 4 6]`?',['`[1, 2, 3] * 2`','`np.array([1, 2, 3]) * 2`','`np.array([1, 2, 3]) + np.array([2])` ','`[1, 2, 3] + [1, 2, 3]`'],1,'Array dihitung per isi.',['List diulang menjadi `[1, 2, 3, 1, 2, 3]`.',null,'Hasilnya `[3 4 5]`.','List disambung.'])]},
lama(1,{ m:7, h:1, sumber:[S.groupby], pesan:'Ini file asli dari mesin kasir. Kenalan dulu dengan datanya sebelum membuat laporannya ya.' }),
lama(2,{ m:7, h:2, sumber:[S.groupby], pesan:'Aku sering bertanya hal kecil: "Latte yang dibayar QRIS ada berapa?" Tolong bisa dijawab cepat.' }),
lama(4,{ m:7, h:3, sumber:[S.groupby], pesan:'Ringkasan per cabang dan per produk itu inti laporan Senin. Yang ini harus benar.' }),
{ m:7, h:4, judul:'Laporan yang membuat dirinya sendiri', ...K, sumber:[S.groupby],
  pesan:'Sekarang satukan semuanya. Senin depan aku cuma mau menekan satu tombol.',
  materi:[
  {j:'Dari kode menjadi fungsi laporan',t:'Pindahkan langkah yang berulang ke fungsi dengan parameter, misalnya `cabang`. Kembalikan dictionary atau DataFrame supaya mudah dipakai lagi.',k:R`def ringkas(data, cabang):
    d = data[data["cabang"] == cabang]
    return {"cabang": cabang, "transaksi": len(d), "omzet": d["omzet"].sum()}

pd.DataFrame([ringkas(df, c) for c in df["cabang"].unique()])`,b:'List berisi dictionary langsung bisa menjadi tabel.'},
  {j:'Rentang tanggal',t:'Tanggal bisa dibandingkan dengan teks berformat `YYYY-MM-DD`. Untuk 7 hari terakhir, hitung dari tanggal terbesar di data, bukan dari hari ini.',k:R`akhir = df["tanggal"].max()
mulai = akhir - pd.Timedelta(days=6)
minggu = df[df["tanggal"] >= mulai]
print(mulai.date(), "sampai", akhir.date(), len(minggu), "transaksi")`,b:'Tujuh hari termasuk hari terakhir berarti mundur **6** hari.'},
  {j:'Menyimpan hasil',t:'`to_csv("laporan.csv", index=False)` menyimpan tabel. Tanpa `index=False`, nomor baris ikut tersimpan menjadi kolom tak bernama.',k:R`minggu.groupby("cabang", as_index=False)["omzet"].sum().to_csv("laporan.csv", index=False)
print(open("laporan.csv").read())`}],
  soal:[
  py('Hitung **omzet 7 hari terakhir** di data (termasuk hari terakhir).','akhir = df["tanggal"].max()\nhasil = ','m=df["tanggal"].max()-pd.Timedelta(days=6)\nhasil=df[df["tanggal"]>=m]["omzet"].sum()','Mundur 6 hari dari tanggal terakhir.',[['days ?= ?7','baca','Mundur 7 hari dan memakai `>=` mengambil 8 hari.']],{q:'Hitung **banyak transaksi 14 hari terakhir** di data.',s:'akhir = df["tanggal"].max()\nhasil = ',sol:'m=df["tanggal"].max()-pd.Timedelta(days=13)\nhasil=len(df[df["tanggal"]>=m])'}),
  py('Buat fungsi `terlaris(cabang)` yang mengembalikan **nama produk dengan omzet terbesar** di cabang itu. Panggil untuk ketiga cabang.','def terlaris(cabang):\n    \n\nhasil = {c: terlaris(c) for c in ["UGM", "Seturan", "Kaliurang"]}','hasil={c:df[df.cabang==c].groupby("produk")["omzet"].sum().idxmax() for c in ["UGM","Seturan","Kaliurang"]}','Saring, kelompokkan, jumlahkan, `idxmax()`.',[['\\.max\\(\\)','baca','`max()` memberi nilainya. Yang ditanya nama produknya: `idxmax()`.']],{q:'Buat fungsi `tersibuk(cabang)` yang mengembalikan **jam dengan transaksi terbanyak**. Panggil untuk ketiga cabang.',s:'def tersibuk(cabang):\n    \n\nhasil = {c: tersibuk(c) for c in ["UGM", "Seturan", "Kaliurang"]}',sol:'hasil={c:df[df.cabang==c]["jam"].value_counts().idxmax() for c in ["UGM","Seturan","Kaliurang"]}'}),
  py('Buat tabel `hasil` berindeks `cabang` dengan kolom `transaksi` (jumlah baris) dan `rata` (rata-rata omzet, dibulatkan 0 desimal).','hasil = df.groupby("cabang").agg()','hasil=df.groupby("cabang").agg(transaksi=("omzet","size"),rata=("omzet","mean")).round(0)','`agg(nama=("kolom", "fungsi"))`.',[],{q:'Buat tabel berindeks `produk` dengan kolom `barang` (total jumlah) dan `omzet` (total omzet).',s:'hasil = df.groupby("produk").agg()',sol:'hasil=df.groupby("produk").agg(barang=("jumlah","sum"),omzet=("omzet","sum"))'}),
  tulis('Tulis petunjuk 4 langkah supaya Bu Rini bisa menjalankan laporanmu tanpa bantuanmu, termasuk apa yang dilakukan kalau hasilnya aneh.',['Langkahnya urut dan konkret','Tidak memakai istilah teknis tanpa penjelasan','Ada cara memeriksa hasil'],'1. Simpan file kasir dengan nama kasir.csv di folder Laporan. 2. Klik dua kali laporan. 3. Buka laporan.csv. 4. Cek jumlah transaksinya sama dengan di mesin kasir. Kalau berbeda, kirim kedua angkanya ke saya.')]}
];
