import { py, pil, kasus, tulis, R, S } from './alat.mjs';
import { lama } from './lama.mjs';
const J = { alat:'py', data:['penjualan_toko.csv'], siap:R`df = pd.read_csv("penjualan_toko.csv", parse_dates=["tgl_pesan"])`, catat:'`df`: satu baris satu produk dalam satu pesanan toko Pak Bimo. Kolom `penjualan` sudah setelah diskon.' };
const P = { alat:'py', data:['promo.csv'], siap:R`df = pd.read_csv("promo.csv")
from scipy import stats`, catat:'`df`: hasil percobaan promo, satu baris satu pengguna. `stats` dari scipy sudah diimpor.' };
export default [
lama(5,{ m:10, h:1, sumber:[S.openintro], pesan:'Sebelum promo toko dinilai, kita latih membaca sebaran di data Bu Rini dulu. "Rata-rata" sering menipu.' }),
{ m:10, h:2, judul:'EDA: menjelajah dengan tujuan', ...J, sumber:[S.openintro, S.groupby],
  pesan:'Pak Bimo: penjualan kita sebenarnya ditopang apa? Aku mau tahu sebelum menentukan produk yang dipromosikan.',
  materi:[
  {j:'EDA punya urutan',t:'**Satu kolom** dulu: sebaran tiap angka dan hitungan tiap kategori. Lalu **dua kolom**: angka menurut kelompok. Terakhir **tiga kolom**: apakah polanya tetap sama di tiap kelompok.\n\nTulis dugaan sebelum melihat hasilnya, supaya kamu tahu mana yang mengejutkan.',k:R`print(df["penjualan"].describe().round())
df["kategori"].value_counts(normalize=True).round(3)`,b:'Rata-rata jauh di atas median: sedikit produk mahal menarik angkanya ke atas.'},
  {j:'Mencari penyumbang terbesar',t:'Urutkan kelompok dari yang terbesar, lalu hitung **porsi kumulatif** dengan `cumsum()`. Sering kali sedikit produk menyumbang sebagian besar penjualan.',k:R`p = df.groupby("kategori")["penjualan"].sum().sort_values(ascending=False)
(p.cumsum() / p.sum() * 100).round(1)`},
  {j:'Nilai jauh dari yang lain',t:'Patokan umum: di luar **1,5 × rentang antarkuartil** dari kotak boxplot. Itu tanda untuk **diperiksa**, bukan otomatis dibuang.',k:R`q1, q3 = df["penjualan"].quantile([0.25, 0.75])
atas = q3 + 1.5 * (q3 - q1)
print(round(atas), (df["penjualan"] > atas).mean().round(3))`,b:'Di sini yang "jauh" adalah furnitur, produk sungguhan yang memang mahal.'}],
  soal:[
  py('Berapa **produk teratas** yang dibutuhkan untuk mencapai **minimal 50%** penjualan?','p = df.groupby("nama_produk")["penjualan"].sum().sort_values(ascending=False)\nhasil = ','p=df.groupby("nama_produk")["penjualan"].sum().sort_values(ascending=False)\nhasil=int(((p.cumsum()/p.sum())<0.5).sum()+1)','Hitung porsi kumulatif, cari yang pertama menyentuh 0,5.',[['<= ?0?\\.5\\)\\.sum\\(\\) ?$','baca','Itu menghitung produk **sebelum** 50% tercapai. Tambahkan satu untuk produk yang membuatnya melewati batas.']],{q:'Berapa **persen penjualan** yang disumbang **3 produk teratas**?',s:'p = df.groupby("nama_produk")["penjualan"].sum().sort_values(ascending=False)\nhasil = ',sol:'p=df.groupby("nama_produk")["penjualan"].sum().sort_values(ascending=False)\nhasil=p.head(3).sum()/p.sum()*100'}),
  py('Kategori apa yang **persen dikembalikan**-nya paling tinggi? Jawab nama kategorinya.','hasil = ','hasil=(df["status"]=="dikembalikan").groupby(df["kategori"]).mean().idxmax()','Ubah menjadi benar/salah, rata-ratakan per kategori.',[['value_counts\\(\\)\\.idxmax','metode','Itu mencari yang **jumlahnya** terbanyak. Kategori yang ramai pasti menang. Bandingkan proporsinya.']],{q:'**Kota** apa yang persen pesanan **batal**-nya paling tinggi? Hitung per baris.',s:'hasil = ',sol:'hasil=(df["status"]=="batal").groupby(df["kota"]).mean().idxmax()'}),
  py('Hitung **total penjualan per bulan** (awal bulan sebagai periode, pakai `to_period("M")`).','hasil = ','hasil=df.groupby(df["tgl_pesan"].dt.to_period("M"))["penjualan"].sum()','Kelompokkan dengan `df["tgl_pesan"].dt.to_period("M")`.',[],{q:'Hitung **banyak pesanan unik per bulan**.',s:'hasil = ',sol:'hasil=df.groupby(df["tgl_pesan"].dt.to_period("M"))["id_pesanan"].nunique()'}),
  tulis('Tulis 3 temuan EDA untuk Pak Bimo, dan tandai satu yang **mengejutkanmu** beserta cara memeriksanya.',['Tiga temuan dengan angka','Satu ditandai sebagai kejutan','Ada cara memeriksa'],'Pola: "Furnitur hanya sekitar sekian persen baris tetapi lebih dari separuh penjualan. Aku menduga dapur yang terbesar, jadi aku cek ulang harga satuannya."')]},
lama(10,{ m:10, h:3, sumber:[S.openintro], pesan:'Tim pemasaran bilang "yang sering login belanjanya besar". Benarkah? Dan kalau benar, apa artinya?' }),
lama(11,{ m:10, h:4, sumber:[S.openintro], pesan:'Percobaan promo sudah berjalan. Sebelum membandingkan, seberapa pasti sebenarnya angka rata-rata kita?' }),
{ m:11, h:1, judul:'Merancang percobaan yang adil', ...P, sumber:[S.openintro],
  pesan:'Aku mau mencoba gratis ongkir. Rencananya: minggu ini tanpa promo, minggu depan dengan promo, lalu dibandingkan. Setuju?',
  materi:[
  {j:'Kenapa harus acak dan bersamaan',t:'Membandingkan dua minggu mencampur pengaruh promo dengan gajian, libur, dan cuaca. Dalam **uji A/B**, pengguna dibagi **acak** ke dua grup pada **waktu yang sama**, sehingga perbedaan lainnya saling meniadakan.\n\nTentukan sebelum mulai: ukuran utama, lama uji, dan jumlah pengguna.'},
  {j:'Memeriksa pembagiannya',t:'Sebelum melihat hasil, pastikan grupnya seimbang. Kalau rencananya 50:50 tetapi jumlahnya jauh berbeda, ada yang salah di sistemnya, dan hasilnya jangan dipakai.',k:R`n = df["grup"].value_counts()
print(n)
print("p-value pembagian 50:50:", round(stats.chisquare(n).pvalue, 3))
df.groupby("grup")["kunjungan"].mean().round(2)`,b:'p-value besar berarti pembagiannya wajar. Kunjungan kedua grup juga mirip.'},
  {j:'Berapa banyak pengguna',t:'Makin kecil perubahan yang ingin dideteksi, makin banyak pengguna yang dibutuhkan. Rumus kira-kira per grup (peluang mendeteksi 80%, batas 0,05): **16 × p × (1 − p) ÷ selisih²**.',k:R`p, selisih = 0.10, 0.02
round(16 * p * (1 - p) / selisih ** 2)`,b:'Untuk mendeteksi kenaikan dari 10% ke 12%, butuh sekitar 3.600 orang per grup.'}],
  soal:[
  py('Tingkat beli sekarang **12%**. Kita ingin mendeteksi kenaikan **3 poin persen**. Berapa pengguna **per grup**? Bulatkan ke bilangan bulat.','p = \nselisih = \nhasil = round( )','hasil=round(16*.12*.88/.03**2)','Pakai proporsi: 0,12 dan 0,03.',[['selisih ?= ?3\\b','satuan','3 poin persen ditulis 0,03 dalam bentuk proporsi.']],{q:'Tingkat beli **5%**, ingin mendeteksi kenaikan **1 poin persen**. Berapa pengguna per grup? Bulatkan.',s:'hasil = ',sol:'hasil=round(16*.05*.95/.01**2)'}),
  py('Grup A mendapat 5.200 pengguna dan grup B 4.800, padahal rencananya 50:50. Hitung **p-value**-nya dengan `stats.chisquare`.','hasil = ','hasil=stats.chisquare([5200,4800]).pvalue','`stats.chisquare([a, b]).pvalue`.',[],{q:'Grup A 1.010 dan grup B 990 pengguna. Hitung **p-value** pembagian 50:50.',s:'hasil = ',sol:'hasil=stats.chisquare([1010,990]).pvalue'}),
  pil('Hari ketiga, p-value sudah 0,04. Rencananya 14 hari. Apa yang kamu lakukan?',['Berhenti dan umumkan menang','Lanjutkan sampai 14 hari','Tambah grup ketiga','Ganti ukuran utamanya'],1,'Mengintip berkali-kali dan berhenti saat hasilnya bagus memperbesar peluang menang palsu.',['Pada hari lain p-value-nya bisa naik lagi.',null,'Mengubah rancangan di tengah merusak perbandingan.','Memilih ukuran setelah melihat hasil menghasilkan kebetulan.']),
  tulis('Balas usulan Pak Bimo: kenapa membandingkan dua minggu berisiko, dan bagaimana rancangan yang lebih adil?',['Menyebut faktor lain yang berubah antar minggu','Menyebut pembagian acak pada waktu yang sama','Menyebut ukuran utama dan lama uji'],'Minggu depan gajian, jadi penjualan bisa naik tanpa promo. Bagi pengguna acak menjadi dua, jalankan bersamaan 14 hari, dan ukur persen yang membeli.')]},
lama(12,{ m:11, h:2, sumber:[S.openintro], pesan:'Percobaannya selesai. Grup promo tampak lebih baik. Nyata, atau kebetulan?' }),
{ m:11, h:3, judul:'Jebakan membaca hasil uji', ...P, sumber:[S.openintro],
  pesan:'Tim pemasaran membelah datanya ke 20 kelompok dan menemukan satu yang "sangat signifikan". Kita pakai itu?',
  materi:[
  {j:'Terlalu banyak perbandingan',t:'Dengan batas 0,05, satu dari 20 uji akan tampak signifikan walaupun tidak ada pengaruh sama sekali. Kalau memang perlu banyak uji, perketat batasnya: **0,05 ÷ banyaknya uji** (koreksi Bonferroni).',k:R`acak = np.random.default_rng(0)
p = [stats.ttest_ind(acak.normal(size=200), acak.normal(size=200)).pvalue for _ in range(100)]
print("tampak signifikan padahal tidak ada pengaruh:", sum(x < 0.05 for x in p), "dari 100")`},
  {j:'Paradoks Simpson',t:'Gabungan data bisa menunjukkan arah yang **berlawanan** dengan setiap kelompoknya, kalau komposisi kelompoknya berbeda. Karena itu bandingkan juga di dalam kelompok penting.',k:R`t = pd.DataFrame({"iklan": ["A", "A", "B", "B"], "perangkat": ["HP", "Laptop", "HP", "Laptop"],
                  "lihat": [900, 100, 100, 900], "beli": [45, 20, 4, 153]})
t["rasio"] = t["beli"] / t["lihat"]
print(t)
g = t.groupby("iklan")[["lihat", "beli"]].sum()
g["beli"] / g["lihat"]`,b:'A menang di HP dan di Laptop, tetapi B menang di gabungan, karena B lebih banyak tampil di Laptop.'},
  {j:'Interval untuk selisih',t:'Laporkan **rentang selisihnya**, bukan hanya p-value. Galat baku selisih dua proporsi: akar dari p₁(1−p₁)/n₁ + p₂(1−p₂)/n₂.'}],
  soal:[
  py('Buat **interval 95%** untuk selisih tingkat beli promo − kontrol, sebagai `[bawah, atas]` dalam **proporsi**.','g = df.groupby("grup")["beli"].agg(["mean", "count"])\np1, n1 = g.loc["promo"]\np0, n0 = g.loc["kontrol"]\nse = \nhasil = [ , ]','g=df.groupby("grup")["beli"].agg(["mean","count"])\na,n=g.loc["promo"];b,m=g.loc["kontrol"]\ns=np.sqrt(a*(1-a)/n+b*(1-b)/m)\nhasil=[a-b-1.96*s,a-b+1.96*s]','Selisih ± 1,96 × galat baku selisih.',[],{q:'Buat interval 95% selisih tingkat beli **Laptop − HP**, dalam proporsi.',s:'hasil = [ , ]',sol:'g=df.groupby("perangkat")["beli"].agg(["mean","count"])\na,n=g.loc["Laptop"];b,m=g.loc["HP"]\ns=np.sqrt(a*(1-a)/n+b*(1-b)/m)\nhasil=[a-b-1.96*s,a-b+1.96*s]'},{urut:1}),
  py('Apakah promo tetap menang di **tiap perangkat**? Buat tabel tingkat beli: baris = perangkat, kolom = grup.','hasil = ','hasil=df.pivot_table(index="perangkat",columns="grup",values="beli",aggfunc="mean")','`pivot_table` dengan `aggfunc="mean"`.',[],{q:'Buat tabel **banyak pengguna**: baris = perangkat, kolom = grup.',s:'hasil = ',sol:'hasil=pd.crosstab(df["perangkat"],df["grup"])'}),
  py('Kamu menjalankan **8 uji** sekaligus. Berapa batas p-value dengan koreksi Bonferroni (dari 0,05)?','hasil = ','hasil=0.05/8','Bagi batasnya dengan banyaknya uji.',[],{q:'Dari daftar p-value `[0.03, 0.004, 0.2, 0.011]`, berapa yang lolos koreksi Bonferroni?',s:'p = [0.03, 0.004, 0.2, 0.011]\nhasil = ',sol:'hasil=2'}),
  pil('Satu dari 20 kelompok punya p = 0,03. Sikap yang tepat?',['Terapkan promo khusus kelompok itu','Anggap dugaan baru, lalu uji ulang dengan percobaan baru','Hapus 19 kelompok lain dari laporan','Turunkan batasnya menjadi 0,03'],1,'Satu dari 20 memang diperkirakan muncul karena kebetulan.',['Bisa jadi hanya kebetulan.',null,'Menyembunyikan jumlah uji menyesatkan pembaca.','Mengubah batas setelah melihat hasil sama dengan memilih jawabannya.'])]},
lama(13,{ m:11, h:4, sumber:[S.openintro], pesan:'Besok rapat direksi. Aku butuh satu keputusan yang bisa kupertanggungjawabkan: lanjut atau tidak?' })
];
