// Mengangkat sesi dari versi 4 minggu, ditambah soal versi ulang (V).
import fs from 'fs'; import vm from 'vm';
const c = { String }; c.window = c; vm.createContext(c);
for (const f of ['minggu1', 'minggu2', 'minggu3', 'minggu4', 'materi']) vm.runInContext(fs.readFileSync(new URL((fs.existsSync(new URL('../../lama/minggu1.js', import.meta.url)) ? '../../lama/' : '../../site/') + f + '.js', import.meta.url), 'utf8'), c);
const v = (q, sol, s = 'hasil = ', x = {}) => ({ q, sol, s, ...x });
const V = {
'1.1':v('Simpan **jumlah kolom** `df` ke `hasil`.','hasil=df.shape[1]'),
'1.2':v('Berapa kali tiap **produk** muncul?','hasil=df["produk"].value_counts()'),
'1.4':v('Ambil **jam terkecil** di kolom `jam`.','hasil=df["jam"].min()'),
'2.0':v('Ambil semua transaksi yang dibayar **Tunai**.','hasil=df[df["bayar"]=="Tunai"]'),
'2.1':v('Berapa transaksi yang terjadi **sebelum jam 9**?','hasil=len(df[df["jam"]<9])'),
'2.2':v('Ambil transaksi **Matcha** di cabang **Kaliurang**.','hasil=df[(df["produk"]=="Matcha")&(df["cabang"]=="Kaliurang")]'),
'2.3':v('Buat kolom `diskon` = 10% dari jumlah × harga, lalu simpan **totalnya**.','hasil=(df["jumlah"]*df["harga"]*0.1).sum()','df["diskon"] = \nhasil = '),
'2.4':v('Ambil transaksi **sebelum jam 10** kategori **Kopi**, hanya kolom `jam` dan `produk`.','hasil=df.loc[(df["jam"]<10)&(df["kategori"]=="Kopi"),["jam","produk"]]'),
'3.0':v('Hitung **persen** nilai kosong per kolom.','hasil=df.isna().mean()*100'),
'3.1':v('Ada **berapa baris** yang duplikat persis?','hasil=df.duplicated().sum()'),
'3.2':v('Rapikan `cabang` menjadi **huruf kecil tanpa spasi tepi**, simpan nama uniknya.','hasil=df["cabang"].str.strip().str.lower().unique()'),
'3.3':v('Ubah `harga` menjadi angka, lalu simpan **rata-ratanya**.','hasil=df["harga"].str.replace("Rp","",regex=False).str.replace(".","",regex=False).astype(int).mean()'),
'3.4':v('Ada berapa baris yang `jumlah`-nya **kosong**?','hasil=df["jumlah"].isna().sum()'),
'4.0':v('Hitung **total jumlah barang per kategori**.','hasil=df.groupby("kategori")["jumlah"].sum()'),
'4.1':v('Hitung total omzet per **cabang**, urut dari **terkecil**.','hasil=df.groupby("cabang")["omzet"].sum().sort_values()'),
'4.2':v('**Produk** apa yang transaksinya paling banyak?','hasil=df["produk"].value_counts().idxmax()'),
'4.3':v('Buat tabel total omzet dengan **baris = bayar** dan **kolom = cabang**.','hasil=df.pivot_table(index="bayar",columns="cabang",values="omzet",aggfunc="sum")'),
'4.4':v('Hitung **rata-rata transaksi per hari** tiap cabang.','h=df.groupby(["cabang","tanggal"]).size()\nhasil=h.groupby("cabang").mean()'),
'5.2':v('Buat **histogram** kolom `jam` dengan 15 batang, beri nama sumbu x.','df["jam"].hist(bins=15)\nplt.xlabel("Jam")','\nplt.show()',{cek:'ax=plt.gcf().axes\nassert ax, "Belum ada grafik."\nassert len(ax[0].patches)==15, "Seharusnya 15 batang."\nassert ax[0].get_xlabel(), "Beri nama sumbu x."'}),
'5.3':v('Berapa **rentang antarkuartil** `omzet` (kuartil 75% − 25%)?','hasil=df["omzet"].quantile(.75)-df["omzet"].quantile(.25)'),
'8.1':v('Buat **grafik batang** jumlah pengguna tiap `grup`.','df["grup"].value_counts().plot(kind="bar")','\nplt.show()',{cek:'ax=plt.gcf().axes\nassert ax and len(ax[0].patches)==2, "Seharusnya dua batang."'}),
'8.2':v('Buat **boxplot** `kunjungan` untuk tiap `perangkat`.','df.boxplot(column="kunjungan",by="perangkat")','\nplt.show()',{cek:'ax=plt.gcf().axes\nassert ax and len(ax[0].lines)>=12, "Seharusnya dua kotak."'}),
'9.3':v('Hitung **jumlah barang terjual per minggu**.','hasil=df.set_index("tanggal")["jumlah"].resample("W").sum()'),
'9.4':v('Buat **line chart** transaksi harian dengan judul berupa temuan (minimal 4 kata).','df.groupby("tanggal").size().plot()\nplt.title("Transaksi harian naik turun tanpa tren")','\nplt.show()',{cek:'ax=plt.gcf().axes\nassert ax and ax[0].lines, "Belum ada garis."\nassert len(ax[0].get_title().split())>=4, "Judul minimal 4 kata."'}),
'10.0':v('Hitung korelasi antara `lama_bulan` dan `total_belanja`.','hasil=df["lama_bulan"].corr(df["total_belanja"])'),
'10.1':v('Buat **tabel korelasi** `biaya_bulanan`, `total_belanja`, dan `login_30hari`.','hasil=df[["biaya_bulanan","total_belanja","login_30hari"]].corr()'),
'10.2':v('Kolom mana yang korelasinya dengan `total_belanja` paling kuat: `lama_bulan`, `biaya_bulanan`, atau `keluhan`?','hasil=df[["lama_bulan","biaya_bulanan","keluhan","total_belanja"]].corr()["total_belanja"].drop("total_belanja").abs().idxmax()'),
'11.0':v('Hitung **galat baku** rata-rata `kunjungan` semua pengguna (`df`).','hasil=df["kunjungan"].std()/np.sqrt(len(df))'),
'11.1':v('Buat **interval 95%** rata-rata `kunjungan` pembeli sebagai `[bawah, atas]`.','x=pembeli["kunjungan"]\ns=x.std()/np.sqrt(len(x))\nhasil=[x.mean()-1.96*s,x.mean()+1.96*s]'),
'11.2':v('Hitung **tingkat pembelian** tiap `perangkat`.','hasil=df.groupby("perangkat")["beli"].mean()'),
'12.0':v('Buat tabel silang `perangkat` (baris) dan `grup` (kolom).','hasil=pd.crosstab(df["perangkat"],df["grup"])'),
'12.1':v('Hitung **p-value** chi-square untuk hubungan `perangkat` dan `beli`.','hasil=stats.chi2_contingency(pd.crosstab(df["perangkat"],df["beli"]))[1]'),
'12.2':v('Apakah rata-rata `kunjungan` berbeda antar **grup**? Hitung p-value uji t (`equal_var=False`).','hasil=stats.ttest_ind(df[df.grup=="promo"]["kunjungan"],df[df.grup=="kontrol"]["kunjungan"],equal_var=False).pvalue'),
'13.0':v('Berapa selisih tingkat pembelian **Laptop dikurangi HP**, dalam poin persen?','m=df.groupby("perangkat")["beli"].mean()\nhasil=(m["Laptop"]-m["HP"])*100'),
'13.1':v('Berapa **kenaikan relatif** Laptop dibanding HP, dalam persen?','m=df.groupby("perangkat")["beli"].mean()\nhasil=(m["Laptop"]/m["HP"]-1)*100'),
'13.2':v('Hitung selisih **rata-rata belanja per pengguna** Laptop dikurangi HP (semua pengguna).','m=df.groupby("perangkat")["belanja"].mean()\nhasil=m["Laptop"]-m["HP"]'),
'13.3':v('Berapa **biaya promo per pengguna tertinggi** supaya masih impas (margin 30%)?','m=df.groupby("grup")["belanja"].mean()\nhasil=(m["promo"]-m["kontrol"])*0.3'),
'22.0':v('Di tabel mana `id_produk` **unik**? Jawab dengan nama tabelnya.','hasil="produk"','hasil = ""'),
'22.1':v('Berapa **baris item terbanyak** dalam satu pesanan?','hasil=item.groupby("id_pesanan").size().max()'),
'22.2':v('Berapa pesanan berstatus **batal**?','hasil=(pesanan["status"]=="batal").sum()'),
'23.0':v('Gabungkan `item` dengan `produk`, lalu hitung **total jumlah barang per kategori**.','hasil=item.merge(produk,on="id_produk").groupby("kategori")["jumlah"].sum()'),
'23.1':v('Hitung **rata-rata banyak barang per pesanan** tiap `wilayah`.','t=item.groupby("id_pesanan",as_index=False)["jumlah"].sum()\nhasil=pesanan.merge(t,on="id_pesanan").groupby("wilayah")["jumlah"].mean()'),
'23.2':v('Hitung **banyak ulasan** per `wilayah`.','hasil=ulasan.merge(pesanan,on="id_pesanan").groupby("wilayah").size()'),
'24.1':v('Untuk pesanan selesai, simpan **lama kirim terlama**.','s=pesanan[pesanan["status"]=="selesai"]\nhasil=(s.tgl_tiba-s.tgl_pesan).dt.days.max()'),
'24.2':v('Hitung **rata-rata lama kirim per wilayah** untuk pesanan selesai.','s=pesanan[pesanan["status"]=="selesai"].copy()\ns["l"]=(s.tgl_tiba-s.tgl_pesan).dt.days\nhasil=s.groupby("wilayah")["l"].mean()'),
'24.3':v('Gambar **histogram** jumlah barang per pesanan, dengan judul dan nama sumbu x.','item.groupby("id_pesanan")["jumlah"].sum().hist()\nplt.xlabel("Barang")\nplt.title("Kebanyakan pesanan berisi sedikit barang")','\nplt.show()',{cek:'ax=plt.gcf().axes\nassert ax and ax[0].patches, "Belum ada histogram."\nassert ax[0].get_xlabel() and ax[0].get_title(), "Lengkapi judul dan sumbu x."'}),
'25.0':v('Berapa **persen ulasan bernilai 1 atau 2** pada pesanan **telat**?','g=selesai.merge(ulasan,on="id_pesanan")\nhasil=(g[g.telat]["skor"]<=2).mean()*100'),
'25.1':v('Buat tabel **banyak ulasan** dengan baris = wilayah dan kolom = telat.','g=selesai.merge(ulasan,on="id_pesanan")\nhasil=pd.crosstab(g["wilayah"],g["telat"])'),
'25.2':v('Apakah lama kirim **Jawa dan Sulawesi** berbeda nyata (p < 0,05, uji t)? Jawab True atau False.','hasil=stats.ttest_ind(selesai[selesai.wilayah=="Jawa"].lama,selesai[selesai.wilayah=="Sulawesi"].lama,equal_var=False).pvalue<0.05'),
'26.0':v('Buat tabel per `janji_hari`: kolom `pesanan` (jumlah baris) dan `rata_lama` (rata-rata lama, 1 desimal).','hasil=selesai.groupby("janji_hari").agg(pesanan=("lama","size"),rata_lama=("lama","mean")).round(1)'),
'26.1':v('Buat **grafik batang** rata-rata lama kirim per wilayah, diurutkan, dengan judul berupa temuan.','selesai.groupby("wilayah")["lama"].mean().sort_values().plot(kind="barh")\nplt.title("Pengiriman ke Sulawesi paling lama")','\nplt.show()'),
};
export function lama(n, info) {
  const h = c.HARI.find(x => x.n === n), mt = c.MATERI[n];
  const soal = h.soal.filter(s => s.t !== 'manajer').map((s) => {
    const i = h.soal.indexOf(s);
    if (s.t === 'kode') { const w = V[`${n}.${i}`]; if (!w) console.log('tanpa versi ulang', n, i); return { t: 'py', q: s.q.replace(/hari 12/g, 'uji hipotesis').replace('Jalankan kode di ruang coba. ', ''), s: s.s, sol: s.sol, h: s.h, cek: s.cek, urut: s.urut, salah: [], v: w && s.cek && !w.cek ? { ...w, cek: s.cek } : w }; }
    if (s.t === 'tulis') return { t: 'tulis', q: s.q, rubrik: s.r.split(/[;.]\s/).map(x => x.trim().replace(/\.$/, '')).filter(x => x.length > 8).slice(0, 4), c: s.c, img: s.img, alt: s.alt };
    return { ...s, q: s.q.replace('Jalankan kode di ruang coba. ', '').replace('Lihat keluaran `df.head()` di materi 1.', 'Lihat keluaran `df.head()` di materi.') };
  });
  // "coba dulu" sebaiknya soal yang bisa dicoba, bukan uraian
  const a = soal.findIndex(s => s.t !== 'tulis'); if (a > 0) soal.unshift(soal.splice(a, 1)[0]);
  const bersih = t => t.replace(/ di hari 12| seperti hari 12/g, '').replace(/yang dipelajari\./, 'yang dipelajari di minggu berikutnya.');
  return { judul: h.judul, alat: 'py', data: h.data, siap: h.siap, catat: h.catat || `\`df\` berisi data dari ${h.data[0]}.`, materi: mt.map((m) => ({ ...m, t: bersih(m.t) })), soal, ...info };
}
