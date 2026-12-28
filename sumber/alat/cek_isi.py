import os as _o;AKAR=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)))
# Hitung kunci soal isian Tableau/Power BI
import json,pandas as pd
D=AKAR+'/public/data/';df=pd.read_csv(D+'penjualan_toko.csv');item,produk,pesanan,pelanggan,ulasan=[pd.read_csv(D+'toko/'+t+'.csv') for t in('item','produk','pesanan','pelanggan','ulasan')]
S=json.load(open(AKAR+'/.uji/sesi.json'));K={}
for s in S:
    for i,q in enumerate(s['soal']):
        if q['t']!='isi':continue
        f=lambda e:(lambda v:v.item() if hasattr(v,'item') else v)(eval(e,globals()));k=f(q['hit']);x=[f(z[0]) for z in q.get('salah') or []];K[f"{s['m']}.{s['h']}.{i}"]={'k':k,'x':x};print(s['m'],s['h'],i+1,k,x)
json.dump(K,open(AKAR+'/isi/kunci-isian.json','w'))
