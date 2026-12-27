import { py, pil, kasus, tulis, R, S } from './alat.mjs';
import { lama } from './lama.mjs';
const W = { alat:'py', data:['situs/katalog-1.html','situs/katalog-2.html','situs/katalog-3.html','situs/ongkir.json','situs/robots.txt'], siap:R`import json
from bs4 import BeautifulSoup
class Jawaban:
    def __init__(self, kode, teks):
        self.status_code, self.text = kode, teks
    def json(self):
        return json.loads(self.text)
def ambil(url):
    """Pengganti requests.get untuk situs latihan."""
    peta = {"/katalog?hal=1": "situs/katalog-1.html", "/katalog?hal=2": "situs/katalog-2.html", "/katalog?hal=3": "situs/katalog-3.html", "/api/ongkir": "situs/ongkir.json", "/robots.txt": "situs/robots.txt"}
    jalur = url.replace("https://rumahkita.latihan", "")
    if jalur not in peta:
        return Jawaban(404, "Tidak ditemukan")
    return Jawaban(200, open(peta[jalur]).read())
SITUS = "https://rumahkita.latihan"`, catat:'Situs pesaing "Rumah Kita" adalah tiruan untuk latihan. `ambil(url)` bekerja seperti `requests.get(url)`, dan `BeautifulSoup` sudah diimpor.' };
const H = { alat:'py', data:['harga_pesaing.csv'], siap:'df = pd.read_csv("harga_pesaing.csv")', catat:'`df` berisi harga harian pesaing selama November, hasil scraping yang belum dirapikan.' };
const HB = { alat:'py', data:['harga_pesaing.csv'], siap:R`df = pd.read_csv("harga_pesaing.csv").drop_duplicates()
df["produk"] = df["produk"].str.strip().str.capitalize()
df["tanggal"] = pd.to_datetime(df["tanggal"], format="mixed", dayfirst=False).where(~df["tanggal"].str.match(r"\d\d-"), pd.to_datetime(df["tanggal"], format="%d-%m-%Y", errors="coerce"))
df["harga"] = pd.to_numeric(df["harga"].str.replace("Rp", "").str.replace(".", ""), errors="coerce")
df = df.dropna(subset=["harga"]).sort_values(["produk", "tanggal"]).reset_index(drop=True)[["tanggal", "produk", "harga"]]`, catat:'`df` sudah bersih: `tanggal`, `produk`, dan `harga` pesaing selama November.' };
export default [
{ m:8, h:1, judul:'Dari mana data berasal', ...W, sumber:[S.bs4],
  pesan:'Pak Bimo di sini. Pesaing baru, Rumah Kita, sering lebih murah dari kita. Aku mau tahu harga mereka setiap hari. Dari mana kita mendapat datanya?',
  materi:[
  {j:'Pilih sumber yang paling rapi',t:'Urutannya: **file unduhan** atau database resmi, lalu **API**, baru **scraping**. Scraping dipakai terakhir karena mudah rusak saat tampilan situs berubah.\n\nCatat selalu asal data, waktu pengambilan, dan siapa pemiliknya.'},
  {j:'API dan JSON',t:'API memberi data dalam bentuk JSON, yaitu gabungan dictionary dan list. Cek `status_code` dulu: 200 berhasil, 404 tidak ditemukan, 429 terlalu sering meminta.',k:R`r = ambil(SITUS + "/api/ongkir")
print(r.status_code)
isi = r.json()
print(isi.keys())
isi["data"][0]`,b:'Datanya berlapis: list di dalam `data`, lalu dictionary di dalam `ongkir`.'},
  {j:'Meratakan data berlapis',t:'`pd.json_normalize(list)` mengubah data berlapis menjadi tabel. Kolom di dalamnya diberi nama dengan titik, misalnya `ongkir.reguler`.',k:R`pd.json_normalize([{"a": 1, "b": {"x": 5}}, {"a": 2, "b": {"x": 7}}])`}],
  soal:[
  py('Ambil data ongkir dari API, lalu simpan **ongkir kilat ke Bandung**.','isi = ambil(SITUS + "/api/ongkir").json()\nhasil = ','hasil=ambil(SITUS+"/api/ongkir").json()["data"][1]["ongkir"]["kilat"]','Data → urutan ke-2 → ongkir → kilat.',[['\\[2\\]','pilih','Nomor urut dimulai dari 0, jadi Bandung ada di `[1]`.']],{q:'Simpan **ongkir reguler ke Surabaya**.',s:'isi = ambil(SITUS + "/api/ongkir").json()\nhasil = ',sol:'hasil=ambil(SITUS+"/api/ongkir").json()["data"][2]["ongkir"]["reguler"]'}),
  py('Ubah seluruh data ongkir menjadi **tabel** dengan `json_normalize`.','isi = ambil(SITUS + "/api/ongkir").json()\nhasil = ','hasil=pd.json_normalize(ambil(SITUS+"/api/ongkir").json()["data"])','Yang diratakan adalah list di dalam `data`.',[['json_normalize\\(isi\\)','pilih','Kamu meratakan bungkus luarnya. Ambil `isi["data"]` dulu.']],{q:'Dari tabel ongkir, simpan **rata-rata ongkir reguler**.',s:'t = pd.json_normalize(ambil(SITUS + "/api/ongkir").json()["data"])\nhasil = ',sol:'hasil=pd.json_normalize(ambil(SITUS+"/api/ongkir").json()["data"])["ongkir.reguler"].mean()'}),
  py('Simpan **status_code** saat membuka halaman yang tidak ada: `/katalog?hal=9`.','hasil = ','hasil=404','`ambil(...).status_code`.',[],{q:'Simpan `True` kalau `/katalog?hal=2` berhasil dibuka (status 200).',s:'hasil = ',sol:'hasil=ambil(SITUS+"/katalog?hal=2").status_code==200'}),
  kasus('Pilih sumber terbaik.',['File resmi','API','Scraping','Survei'],[['Data inflasi bulanan Indonesia',0,'Lembaga resmi menyediakannya untuk diunduh.'],['Cuaca per jam untuk aplikasi',1,'Berubah terus dan tersedia lewat API.'],['Harga di toko yang tidak punya API',2,'Kalau diizinkan, ini pilihan terakhir.'],['Alasan pelanggan berhenti',3,'Hanya bisa ditanyakan langsung.']])]},
{ m:8, h:2, judul:'Membaca halaman web', ...W, sumber:[S.bs4],
  pesan:'Rumah Kita tidak punya API harga. Ini halaman katalognya. Bisa diambil namanya dan harganya?',
  materi:[
  {j:'HTML adalah kotak di dalam kotak',t:'Setiap elemen punya nama tag, dan sering punya `class` atau atribut lain. Di Chrome atau Safari laptop, klik kanan → Inspect untuk melihatnya.',k:R`html = ambil(SITUS + "/katalog?hal=1").text
print(html[230:620])`,b:'Setiap produk dibungkus `<article class="produk">`. Itulah pegangan kita.'},
  {j:'find dan find_all',t:'`find` memberi elemen **pertama** atau `None`. `find_all` memberi **semua** dalam bentuk list. Karena `class` adalah kata khusus Python, ditulis `class_`.',k:R`sup = BeautifulSoup(html, "html.parser")
kotak = sup.find_all("article", class_="produk")
print(len(kotak))
print(kotak[0].find("h3").get_text())`},
  {j:'select dengan pola CSS',t:'`select(".produk .harga")` mencari elemen berkelas `harga` di dalam `produk`. Atribut diambil seperti dictionary: `kotak[0]["data-id"]`.\n\n`get_text(strip=True)` membuang spasi di tepi.',k:R`print([h.get_text() for h in sup.select(".produk .harga")][:3])
print(kotak[0]["data-id"])`}],
  soal:[
  py('Dari halaman 1, simpan **daftar nama produk** tanpa spasi di tepi.','sup = BeautifulSoup(ambil(SITUS + "/katalog?hal=1").text, "html.parser")\nhasil = ','s=BeautifulSoup(ambil(SITUS+"/katalog?hal=1").text,"html.parser")\nhasil=[x.get_text(strip=True) for x in s.select(".nama")]','`select(".nama")` lalu `get_text(strip=True)` untuk tiap elemen.',[['find\\(','pilih','`find` hanya mengambil elemen pertama.'],['get_text\\(\\)','metode','Ada nama yang punya spasi di tepinya. Pakai `strip=True`.']],{q:'Dari halaman 2, simpan **daftar teks stok** (`.stok`).',s:'sup = BeautifulSoup(ambil(SITUS + "/katalog?hal=2").text, "html.parser")\nhasil = ',sol:'s=BeautifulSoup(ambil(SITUS+"/katalog?hal=2").text,"html.parser")\nhasil=[x.get_text(strip=True) for x in s.select(".stok")]'},{urut:1}),
  py('Simpan **daftar harga** di halaman 1 sebagai **angka bulat**.','sup = BeautifulSoup(ambil(SITUS + "/katalog?hal=1").text, "html.parser")\nhasil = ','s=BeautifulSoup(ambil(SITUS+"/katalog?hal=1").text,"html.parser")\nhasil=[int(x.get_text().replace("Rp","").replace(".","")) for x in s.select(".harga")]','Buang `Rp` dan titik, lalu `int`.',[['coret','pilih','Kelas `coret` adalah harga sebelum diskon.']],{q:'Simpan daftar **harga coret** di halaman 1 sebagai angka bulat.',s:'sup = BeautifulSoup(ambil(SITUS + "/katalog?hal=1").text, "html.parser")\nhasil = ',sol:'s=BeautifulSoup(ambil(SITUS+"/katalog?hal=1").text,"html.parser")\nhasil=[int(x.get_text().replace("Rp","").replace(".","")) for x in s.select(".coret")]'},{urut:1}),
  py('Simpan **alamat** tautan "Berikutnya" (`a.lanjut`) di halaman 1.','sup = BeautifulSoup(ambil(SITUS + "/katalog?hal=1").text, "html.parser")\nhasil = ','hasil="/katalog?hal=2"','Alamat ada di atribut `href`.',[['get_text','pilih','`get_text` memberi tulisannya. Alamatnya diambil dengan `["href"]`.']],{q:'Simpan **data-id** produk terakhir di halaman 1 sebagai teks.',s:'sup = BeautifulSoup(ambil(SITUS + "/katalog?hal=1").text, "html.parser")\nhasil = ',sol:'s=BeautifulSoup(ambil(SITUS+"/katalog?hal=1").text,"html.parser")\nhasil=s.select(".produk")[-1]["data-id"]'}),
  pil("`sup.find('span', class_='rating').get_text()` error `'NoneType' object has no attribute 'get_text'`. Artinya?",['Internet mati','Elemen itu tidak ada, jadi `find` memberi `None`','Harus memakai JSON','BeautifulSoup belum dipasang'],1,'Periksa dulu: `r = kotak.find(...)`, lalu `r.get_text() if r else None`.',['Halamannya sudah terambil.',null,'Halamannya HTML.','Kalau belum dipasang, errornya muncul saat impor.'])]},
{ m:8, h:3, judul:'Banyak halaman, data bolong', ...W, sumber:[S.bs4],
  pesan:'Katalognya ada tiga halaman, dan beberapa produk tidak punya rating. Tolong jadikan satu tabel.',
  materi:[
  {j:'Ambil per kotak, bukan per kolom',t:'Mengambil semua nama lalu semua rating secara terpisah akan **bergeser** kalau ada rating yang hilang. Proses satu kotak produk sekaligus, dan beri `None` kalau bagiannya tidak ada.',k:R`sup = BeautifulSoup(ambil(SITUS + "/katalog?hal=1").text, "html.parser")
def teks(kotak, pola):
    e = kotak.select_one(pola)
    return e.get_text(strip=True) if e else None

print(len(sup.select(".produk")), "produk,", len(sup.select(".rating")), "rating")
[teks(k, ".rating") for k in sup.select(".produk")]`,b:'Delapan produk tetapi tujuh rating. Dengan cara per kolom, rating produk berikutnya akan tertukar.'},
  {j:'Mengikuti halaman berikutnya',t:'Ulangi selama tautan "Berikutnya" masih ada. Beri batas jumlah halaman supaya tidak berputar tanpa akhir, dan beri jeda `time.sleep()` di situs sungguhan.',k:R`url, jumlah = "/katalog?hal=1", 0
while url and jumlah < 10:
    sup = BeautifulSoup(ambil(SITUS + url).text, "html.parser")
    jumlah += 1
    a = sup.select_one("a.lanjut")
    url = a["href"] if a else None
jumlah`}],
  soal:[
  py('Kumpulkan semua produk dari **3 halaman** menjadi DataFrame dengan kolom `nama` dan `harga` (angka). Rapikan spasi, biarkan huruf dan duplikat apa adanya.','baris = []\nfor hal in [1, 2, 3]:\n    sup = BeautifulSoup(ambil(f"{SITUS}/katalog?hal={hal}").text, "html.parser")\n    \nhasil = pd.DataFrame(baris)','b=[]\nfor h in [1,2,3]:\n    s=BeautifulSoup(ambil(f"{SITUS}/katalog?hal={h}").text,"html.parser")\n    for k in s.select(".produk"):\n        b.append({"nama":k.select_one(".nama").get_text(strip=True),"harga":int(k.select_one(".harga").get_text().replace("Rp","").replace(".",""))})\nhasil=pd.DataFrame(b)','Di dalam perulangan halaman, ulangi untuk tiap `.produk`.',[['baris = \\[\\][\\s\\S]*for[\\s\\S]*baris = \\[','metode','`baris` dikosongkan lagi di setiap putaran, sehingga hanya halaman terakhir yang tersisa.']],{q:'Kumpulkan dari 3 halaman menjadi DataFrame dengan kolom `id` (`data-id`, teks) dan `stok`.',s:'baris = []\n\nhasil = pd.DataFrame(baris)',sol:'b=[]\nfor h in [1,2,3]:\n    s=BeautifulSoup(ambil(f"{SITUS}/katalog?hal={h}").text,"html.parser")\n    for k in s.select(".produk"):\n        b.append({"id":k["data-id"],"stok":k.select_one(".stok").get_text(strip=True)})\nhasil=pd.DataFrame(b)'}),
  py('Dari halaman 1, simpan **daftar rating** sebagai angka, dengan `None` untuk yang tidak ada.','sup = BeautifulSoup(ambil(SITUS + "/katalog?hal=1").text, "html.parser")\nhasil = []\nfor k in sup.select(".produk"):\n    ','s=BeautifulSoup(ambil(SITUS+"/katalog?hal=1").text,"html.parser")\nhasil=[(float(k.select_one(".rating").get_text()) if k.select_one(".rating") else None) for k in s.select(".produk")]','Simpan elemennya, lalu periksa apakah ada.',[['select\\("\\.rating"\\)','metode','Mengambil semua `.rating` sekaligus menghilangkan posisi yang kosong.']],{q:'Dari halaman 2, simpan daftar **harga coret** sebagai teks, `None` untuk yang tidak ada.',s:'sup = BeautifulSoup(ambil(SITUS + "/katalog?hal=2").text, "html.parser")\nhasil = []\n',sol:'s=BeautifulSoup(ambil(SITUS+"/katalog?hal=2").text,"html.parser")\nhasil=[(k.select_one(".coret").get_text() if k.select_one(".coret") else None) for k in s.select(".produk")]'},{urut:1}),
  py('Ubah teks terjual menjadi angka: `"45 terjual"` → 45, `"1,2rb terjual"` → 1200.','def angka(t):\n    \n\nhasil = [angka(t) for t in ["45 terjual", "1,2rb terjual", "2,3rb terjual"]]','hasil=[45,1200,2300]','Kalau ada `rb`, ganti koma dengan titik, ubah ke `float`, kali 1000.',[['replace\\(",", ""\\)','metode','Menghapus koma mengubah 1,2 menjadi 12. Ganti dengan titik.']],{q:'Ubah `"3,5jt"` → 3500000 dan `"800rb"` → 800000.',s:'def angka(t):\n    \n\nhasil = [angka(t) for t in ["3,5jt", "800rb"]]',sol:'hasil=[3500000,800000]'},{urut:1}),
  pil('Hasil scraping-mu 25 baris, padahal katalog menampilkan 24 produk. Langkah pertama?',['Hapus baris terakhir','Cek apakah ada `data-id` yang muncul dua kali','Ulangi scraping sampai 24','Laporkan 25 produk'],1,'Produk yang sama sering tampil dua kali di halaman berbeda.',['Belum tentu yang terakhir yang ganda.',null,'Hasilnya akan tetap sama.','Angkanya salah.'])]},
{ m:8, h:4, judul:'Etika dan pemeriksaan hasil', ...W, sumber:[S.bs4],
  pesan:'Bagian hukum bertanya: ini boleh dilakukan? Dan bagaimana kita tahu datanya tidak salah ambil?',
  materi:[
  {j:'Yang diperiksa sebelum scraping',t:'Baca **ketentuan layanan** dan `robots.txt`. Jangan mengambil data pribadi, jangan menembus login, beri jeda antar permintaan, dan simpan hasilnya supaya tidak mengambil ulang. Kalau ragu, minta izin atau tanya bagian hukum.',k:R`print(ambil(SITUS + "/robots.txt").text)`,b:'Situs ini meminta jeda 5 detik dan melarang `/akun` serta `/keranjang`. Katalog tidak dilarang.'},
  {j:'Uji hasilnya',t:'Tulis dugaanmu sebagai pemeriksaan: jumlah baris, tidak ada harga nol, dan rentang yang masuk akal. `assert syarat, "pesan"` menghentikan program kalau dugaan itu salah.',k:R`harga = [193500, 211500, 143000]
assert min(harga) > 1000, "Ada harga yang terlalu kecil"
print("lolos")`}],
  soal:[
  py('Dari 3 halaman, simpan **daftar `data-id` yang muncul lebih dari sekali**.','ids = []\n\nhasil = ','from collections import Counter\ni=[]\nfor h in [1,2,3]:\n    i+=[k["data-id"] for k in BeautifulSoup(ambil(f"{SITUS}/katalog?hal={h}").text,"html.parser").select(".produk")]\nhasil=[a for a,b in Counter(i).items() if b>1]','Kumpulkan semua id, lalu cari yang hitungannya lebih dari 1.',[],{q:'Dari 3 halaman, hitung **banyak produk unik** menurut `data-id`.',s:'ids = []\n\nhasil = ',sol:'i=[]\nfor h in [1,2,3]:\n    i+=[k["data-id"] for k in BeautifulSoup(ambil(f"{SITUS}/katalog?hal={h}").text,"html.parser").select(".produk")]\nhasil=len(set(i))'}),
  py('Dari `robots.txt`, simpan **daftar jalur yang dilarang** (Disallow).','teks = ambil(SITUS + "/robots.txt").text\nhasil = ','hasil=["/akun","/keranjang"]','Ambil baris yang diawali `Disallow:`, lalu potong di titik dua.',[],{q:'Dari `robots.txt`, simpan **jeda** (Crawl-delay) sebagai angka.',s:'teks = ambil(SITUS + "/robots.txt").text\nhasil = ',sol:'hasil=5'}),
  kasus('Boleh, tanya dulu, atau jangan?',['Umumnya boleh','Tanya dulu','Jangan'],[['Mengambil harga di halaman publik dengan jeda, untuk analisis internal',0,'Tetap baca ketentuan layanannya.'],['Mengumpulkan nama dan nomor telepon penjual',2,'Itu data pribadi.'],['Menyalin ulang seluruh deskripsi produk ke toko sendiri',2,'Isi tulisannya milik orang lain.'],['Ketentuan layanan melarang pengambilan otomatis, tetapi datanya penting',1,'Minta izin atau cari sumber lain.']]),
  tulis('Jawab bagian hukum dalam 3 sampai 4 kalimat: data apa yang diambil, bagaimana caranya, dan apa batasannya.',['Menyebut jenis data dan bahwa bukan data pribadi','Menyebut jeda dan robots.txt','Menawarkan izin atau peninjauan ketentuan'],'Kami hanya mengambil nama dan harga di halaman katalog publik, tanpa data pribadi. Satu permintaan tiap 5 detik sesuai robots.txt. Mohon ditinjau apakah ketentuan layanannya mengizinkan sebelum kami jalankan rutin.')]},
lama(3,{ m:9, h:1, sumber:[S.groupby], pesan:'Sebelum menyentuh data pesaing, latih dulu di data Bu Rini. Masalahnya sama: duplikat, tulisan tidak seragam, angka berupa teks.' }),
{ m:9, h:2, judul:'Membersihkan hasil scraping', ...H, sumber:[S.groupby],
  pesan:'Robotnya sudah berjalan sebulan. Hasilnya campur aduk: tanggalnya dua format, ada harga berisi tanda minus.',
  materi:[
  {j:'Satu kolom, dua format tanggal',t:'Kalau format bercampur, jangan biarkan pandas menebak: `03-11-2026` bisa dibaca 11 Maret. Pisahkan menurut polanya, ubah masing-masing dengan `format`, lalu satukan dengan `fillna`.',k:R`t = pd.Series(["2026-11-03", "03-11-2026"])
a = pd.to_datetime(t, format="%Y-%m-%d", errors="coerce")
b = pd.to_datetime(t, format="%d-%m-%Y", errors="coerce")
a.fillna(b)`,b:'`errors="coerce"` mengubah yang tidak cocok menjadi kosong, lalu diisi oleh hasil format kedua.'},
  {j:'Angka yang bukan angka',t:'`pd.to_numeric(kolom, errors="coerce")` mengubah yang gagal menjadi `NaN`. Hitung dulu berapa yang gagal, dan lihat isinya, sebelum membuangnya.',k:R`x = pd.Series(["12000", "-", "9000"])
n = pd.to_numeric(x, errors="coerce")
print(n.isna().sum(), "gagal:", x[n.isna()].tolist())`}],
  soal:[
  py('Buang duplikat, seragamkan `produk` (tanpa spasi tepi, huruf depan besar dengan `.str.capitalize()`), lalu simpan **banyak produk unik**.','d = df.drop_duplicates().copy()\nd["produk"] = \nhasil = ','hasil=df["produk"].str.strip().str.capitalize().nunique()','`str.strip()` lalu `str.capitalize()`.',[],{q:'Seragamkan `toko` menjadi huruf kecil, lalu simpan **banyak nama toko unik**.',s:'hasil = ',sol:'hasil=df["toko"].str.lower().nunique()'}),
  py('Setelah duplikat dibuang, berapa baris yang harganya **gagal menjadi angka**?','d = df.drop_duplicates()\nhasil = ','d=df.drop_duplicates()\nhasil=pd.to_numeric(d["harga"].str.replace("Rp","",regex=False).str.replace(".","",regex=False),errors="coerce").isna().sum()','Buang `Rp` dan titik, `to_numeric` dengan coerce, hitung yang kosong.',[['to_numeric\\(d\\["harga"\\]','urut','Harga seperti `Rp193.500` belum dibersihkan, jadi ikut dianggap gagal.']],{q:'Setelah duplikat dibuang, berapa **rata-rata harga** semua baris yang valid?',s:'d = df.drop_duplicates()\nhasil = ',sol:'d=df.drop_duplicates()\nhasil=pd.to_numeric(d["harga"].str.replace("Rp","",regex=False).str.replace(".","",regex=False),errors="coerce").mean()'}),
  py('Ubah `tanggal` menjadi tanggal sungguhan (dua format), lalu simpan `[tanggal terawal, tanggal terakhir]` sebagai teks `YYYY-MM-DD`.','t = \nhasil = [str(t.min().date()), str(t.max().date())]','hasil=["2026-11-01","2026-11-30"]','Ubah dua kali dengan format berbeda, lalu `fillna`.',[['dayfirst','metode','Hati-hati, `dayfirst` juga bisa mengubah cara membaca format lainnya. Pakai `format` untuk masing-masing.']],{q:'Berapa baris yang tanggalnya memakai format **hari-bulan-tahun**?',s:'hasil = ',sol:'hasil=df["tanggal"].str.match(r"\\d\\d-").sum()'},{urut:1}),
  tulis('Tulis "catatan cleaning" untuk timmu: tiga keputusan yang kamu ambil, alasannya, dan berapa baris yang terdampak.',['Tiga keputusan konkret','Ada alasan','Ada jumlah baris'],'Contoh satu poin: "14 baris ganda dibuang karena robot berjalan dua kali pada jam yang sama."')]},
lama(23,{ m:9, h:3, sumber:[S.merge], pesan:'Harga pesaing ada di satu tabel, penjualan kita di tabel lain. Latih dulu cara menggabungkannya dengan aman.' }),
{ m:9, h:4, judul:'Mengubah bentuk data', ...HB, sumber:[S.groupby, S.merge],
  pesan:'Tolong siapkan tabel yang siap dianalisis: harga per hari per produk, dan tandai kapan mereka diskon.',
  materi:[
  {j:'Panjang dan lebar',t:'Tabel **panjang**: satu baris satu pengamatan, cocok untuk `groupby` dan grafik. Tabel **lebar**: satu kolom per produk, cocok untuk dibaca. `pivot_table` mengubah panjang ke lebar, `melt` sebaliknya.',k:R`lebar = df.pivot_table(index="tanggal", columns="produk", values="harga")
print(lebar.iloc[:2, :3])
lebar.reset_index().melt(id_vars="tanggal", value_name="harga").head(2)`},
  {j:'Membandingkan dengan kelompoknya',t:'`groupby(...).transform("median")` menghitung per kelompok, tetapi hasilnya **sepanjang tabel asli**, sehingga bisa langsung menjadi kolom baru.',k:R`df["biasa"] = df.groupby("produk")["harga"].transform("median")
df["selisih_persen"] = (df["harga"] / df["biasa"] - 1) * 100
df.head(3).round(1)`,b:'`agg` menciutkan menjadi satu baris per kelompok, `transform` tidak.'},
  {j:'Perubahan dari hari sebelumnya',t:'Urutkan dulu, lalu `groupby("produk")["harga"].diff()` memberi selisih dengan baris sebelumnya di produk yang sama. `pct_change()` memberi proporsinya.'}],
  soal:[
  py('Tandai diskon: harga **lebih dari 10% di bawah median** produknya. Simpan **banyak baris** yang diskon.','df["biasa"] = \nhasil = ','b=df.groupby("produk")["harga"].transform("median")\nhasil=(df["harga"]<b*0.9).sum()','`transform("median")`, lalu bandingkan dengan 0,9 × median.',[['df\\["harga"\\]\\.median','pilih','Itu median semua produk. Sapu akan selalu tampak diskon dibanding kursi.']],{q:'Pada **tanggal** berapa saja diskon itu terjadi? Simpan daftar nomor hari yang unik.',s:'hasil = ',sol:'b=df.groupby("produk")["harga"].transform("median")\nhasil=sorted(df[df["harga"]<b*0.9]["tanggal"].dt.day.unique().tolist())'}),
  py('Buat tabel lebar: **baris = tanggal**, **kolom = produk**, isi = harga.','hasil = ','hasil=df.pivot_table(index="tanggal",columns="produk",values="harga")','`pivot_table` dengan tiga argumen.',[],{q:'Buat Series: **median harga tiap produk**.',s:'hasil = ',sol:'hasil=df.groupby("produk")["harga"].median()'}),
  py('Berapa **penurunan harga harian terbesar** (selisih paling negatif) dari semua produk?','d = df.sort_values(["produk", "tanggal"])\nhasil = ','d=df.sort_values(["produk","tanggal"])\nhasil=d.groupby("produk")["harga"].diff().min()','`groupby("produk")["harga"].diff()`, lalu yang terkecil.',[['d\\["harga"\\]\\.diff','pilih','Tanpa `groupby`, baris pertama suatu produk dikurangi harga produk sebelumnya.']],{q:'Berapa **kenaikan harga harian terbesar** dari semua produk?',s:'d = df.sort_values(["produk", "tanggal"])\nhasil = ',sol:'d=df.sort_values(["produk","tanggal"])\nhasil=d.groupby("produk")["harga"].diff().max()'}),
  tulis('Beri tahu Pak Bimo: kapan pesaing diskon, seberapa besar, dan apa yang sebaiknya kita lakukan bulan depan.',['Menyebut tanggal dan besarnya','Tidak langsung menyarankan ikut banting harga','Ada langkah yang bisa dicek'],'Mereka memotong sekitar 20% pada 11 dan 12 November. Sebulan bukan bukti pola. Pantau lagi tanggal kembar berikutnya, dan siapkan paket bundel yang marginnya masih aman.')]}
];
