import os as _o;AKAR=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)))
import numpy as np,pandas as pd,json,html
r=np.random.default_rng(42);D=AKAR+'/public/data/'
# --- Proyek 2 dan 6: toko online perlengkapan rumah
kota=['Yogyakarta','Sleman','Solo','Semarang','Bandung','Surabaya','Jakarta'];pk=[.2,.16,.1,.13,.14,.12,.15]
dep=['Adit','Bagas','Citra','Dewi','Eka','Fajar','Gita','Hana','Indra','Joko','Kirana','Laras','Mira','Nanda','Oki','Putri','Rani','Sari','Tio','Wulan'];bel=['Pratama','Saputra','Lestari','Wijaya','Hidayat','Nugroho','Anggraini','Kusuma','Santoso','Maharani']
n=300;P=pd.DataFrame(dict(id_pelanggan=range(1,n+1),nama=[f'{r.choice(dep)} {r.choice(bel)}' for _ in range(n)],kota=r.choice(kota,n,p=pk),tgl_daftar=(pd.Timestamp('2025-01-01')+pd.to_timedelta(np.sort(r.integers(0,500,n)),'D')).strftime('%Y-%m-%d')))
K={'Dapur':[('Panci 24 cm',185000),('Wajan anti lengket',210000),('Set pisau',149000),('Talenan bambu',58000),('Botol minum',72000),('Rak piring',265000)],'Dekorasi':[('Lampu meja',129000),('Cermin bulat',240000),('Vas keramik',95000),('Bingkai foto',45000),('Jam dinding',118000)],'Kebersihan':[('Alat pel putar',235000),('Sapu lantai',39000),('Keranjang cucian',88000),('Tempat sampah injak',156000)],'Furnitur':[('Meja lipat',420000),('Kursi kerja',890000),('Rak buku',560000),('Nakas kayu',375000)],'Tekstil':[('Sprei queen',275000),('Handuk mandi',69000),('Karpet kecil',198000),('Bantal tidur',84000),('Gorden',165000)]}
pr=[(i+1,a,k,h) for i,(k,a,h) in enumerate((k,a,h) for k,v in K.items() for a,h in v)];pr+= [(25,'Lilin aroma','Dekorasi',52000),(26,'Celemek','Dapur',61000)]
Q=pd.DataFrame(pr,columns=['id_produk','nama_produk','kategori','harga'])
m=2400;t=pd.Timestamp('2026-01-01')+pd.to_timedelta(np.sort((r.random(m)**.85*300).astype(int)),'D')
w=r.pareto(1.6,n)+.3;w[r.choice(n,38,False)]=0;w/=w.sum()
ip=r.choice(P.id_pelanggan,m,p=w);st=r.choice(['selesai','batal','dikembalikan'],m,p=[.89,.07,.04]);dur=r.poisson(3.2,m)+1+np.where(P.set_index('id_pelanggan').kota.reindex(ip).isin(['Jakarta','Surabaya','Bandung']).values,1,0)
tb=pd.Series((t+pd.to_timedelta(dur,'D')).strftime('%Y-%m-%d'));tb[st=='batal']=np.nan
O=pd.DataFrame(dict(id_pesanan=range(1001,1001+m),id_pelanggan=ip,tgl_pesan=t.strftime('%Y-%m-%d'),tgl_tiba=tb,status=st,kanal=r.choice(['Aplikasi','Website','Marketplace'],m,p=[.45,.2,.35])))
pw=r.dirichlet(np.ones(24)*2);rows=[]
for o in O.id_pesanan:
    for p in r.choice(24,r.choice([1,2,3,4],p=[.52,.29,.13,.06]),False,p=pw):
        q=Q.iloc[p];rows.append((o,int(q.id_produk),int(r.choice([1,1,1,2,3])),int(q.harga),float(r.choice([0,0,0,.05,.1,.2]))))
I=pd.DataFrame(rows,columns='id_pesanan id_produk jumlah harga_satuan diskon'.split())
u=O[(O.status!='batal')&(r.random(m)<.62)];d=dur[u.index];U=pd.DataFrame(dict(id_pesanan=u.id_pesanan,skor=np.clip(np.round(5.1-.28*d-1.3*(u.status=='dikembalikan')+r.normal(0,.75,len(u))),1,5).astype(int)))
T=D+'toko/';P.to_csv(T+'pelanggan.csv',index=False);Q.to_csv(T+'produk.csv',index=False);O.to_csv(T+'pesanan.csv',index=False);I.to_csv(T+'item.csv',index=False);U.to_csv(T+'ulasan.csv',index=False)
X=I.merge(O,on='id_pesanan').merge(Q,on='id_produk').merge(P,on='id_pelanggan');X['penjualan']=(X.jumlah*X.harga_satuan*(1-X.diskon)).round().astype(int)
X[['id_pesanan','tgl_pesan','status','kanal','kota','kategori','nama_produk','jumlah','harga_satuan','diskon','penjualan']].sort_values(['id_pesanan','nama_produk']).to_csv(D+'penjualan_toko.csv',index=False)
# --- Proyek 4: tiga halaman pesaing tiruan dan satu API
nm=['Panci 24 cm','Wajan anti lengket','Set pisau','Talenan bambu','Botol minum','Rak piring','Lampu meja','Cermin bulat','Vas keramik','Jam dinding','Alat pel putar','Sapu lantai','Keranjang cucian','Meja lipat','Kursi kerja','Rak buku','Sprei queen','Handuk mandi','Karpet kecil','Bantal tidur','Gorden','Bingkai foto','Nakas kayu','Tempat sampah injak']
h=dict(zip(Q.nama_produk,Q.harga));it=[]
for i,x in enumerate(nm):
    g=int(round(h[x]*r.uniform(.82,1.15)/500)*500);it.append(dict(nama=x,harga=g,rating=round(float(r.uniform(3.6,5)),1),terjual=int(r.choice([12,45,87,130,240,560,1200,2300])),stok=bool(r.random()>.15)))
rp=lambda v:'Rp'+f'{v:,}'.replace(',','.')
def tj(v):return f'{v/1000:.1f}'.replace('.',',')+'rb terjual' if v>=1000 else f'{v} terjual'
for hal in range(3):
    k=''.join(f'''
    <article class="produk" data-id="{hal*8+j+1}">
      <h3 class="nama">{html.escape(("  "+x["nama"].upper()+" ") if (hal*8+j)%7==3 else x["nama"])}</h3>
      <span class="harga">{rp(x["harga"])}</span>{'<s class="coret">'+rp(int(x["harga"]*1.2))+'</s>' if j%3==0 else ''}
      {f'<span class="rating">{x["rating"]}</span>' if (hal*8+j)%9!=5 else ''}
      <small class="terjual">{tj(x["terjual"])}</small>
      <em class="stok">{"Tersedia" if x["stok"] else "Habis"}</em>
    </article>''' for j,x in enumerate(it[hal*8:hal*8+8]))
    if hal==2:k+=k.split('</article>')[0]+'</article>'
    lanjut=f'<a class="lanjut" href="/katalog?hal={hal+2}">Berikutnya</a>' if hal<2 else ''
    open(D+f'situs/katalog-{hal+1}.html','w').write(f'<!doctype html>\n<html lang="id">\n<head><title>Rumah Kita, halaman {hal+1}</title></head>\n<body>\n  <header><h1>Rumah Kita</h1><nav><a href="/">Beranda</a> <a href="/katalog?hal=1">Katalog</a></nav></header>\n  <main>{k}\n  </main>\n  {lanjut}\n</body>\n</html>\n')
json.dump({'halaman':1,'total':3,'data':[{'id':1,'kota':'Yogyakarta','ongkir':{'reguler':12000,'kilat':22000}},{'id':2,'kota':'Bandung','ongkir':{'reguler':18000,'kilat':34000}},{'id':3,'kota':'Surabaya','ongkir':{'reguler':17000,'kilat':31000}}]},open(D+'situs/ongkir.json','w'),indent=1)
open(D+'situs/robots.txt','w').write('User-agent: *\nDisallow: /akun\nDisallow: /keranjang\nCrawl-delay: 5\n')
# harga harian pesaing yang kotor
s=[]
for x in it[:12]:
    for d in pd.date_range('2026-11-01','2026-11-30'):
        if r.random()<.05:continue
        v=int(round(x['harga']*(0.8 if d.day in(11,12) else 1)*r.uniform(.98,1.02)/100)*100)
        s.append((d.strftime('%d-%m-%Y') if r.random()<.3 else d.strftime('%Y-%m-%d'),r.choice([x['nama'],x['nama'].upper(),x['nama']+' '],p=[.8,.1,.1]),r.choice([rp(v),str(v)],p=[.7,.3]) if r.random()>.03 else '-',r.choice(['Rumah Kita','rumah kita'],p=[.9,.1])))
H=pd.DataFrame(s,columns=['tanggal','produk','harga','toko']);H=pd.concat([H,H.sample(14,random_state=1)]).sample(frac=1,random_state=3);H.to_csv(D+'harga_pesaing.csv',index=False)
# lembar sebar kecil proyek 1
b=pd.read_csv(D+'kedai_bersih.csv');b=b[(b.tanggal>='2026-11-02')&(b.tanggal<='2026-11-04')].reset_index(drop=True)
b.head(40).to_csv(D+'lembar.csv',index=False);print(len(b),b.head(3))
pd.DataFrame(dict(produk=['Kopi Susu','Americano','Latte','Matcha','Croissant','Roti Bakar'],modal=[7500,5500,10500,12000,11000,6500],target=[300,180,170,130,100,120])).to_csv(D+'modal.csv',index=False)
print(len(P),len(O),len(I),len(U),X.penjualan.sum(),len(H));print(O.id_pelanggan.nunique(),O.groupby('id_pelanggan').size().describe());print(O.tgl_pesan.min(),O.tgl_pesan.max(),X.groupby('kategori').penjualan.sum())
