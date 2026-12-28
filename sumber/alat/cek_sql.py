import os as _o;AKAR=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)))
import json,duckdb,re,sys
c=duckdb.connect();D=AKAR+'/public/data/toko/'
for t in ['pelanggan','produk','pesanan','item','ulasan']:c.execute(f"create table {t} as select * from read_csv_auto('{D}{t}.csv')")
b=0
def j(q,l):
    global b
    try:
        r=c.execute(q);f=r.fetchall();return [d[0] for d in r.description],f
    except Exception as e:print('GALAT',l,str(e)[:200],q[:120]);b+=1;return [],[]
for s in json.load(open(AKAR+'/.uji/sesi.json')):
    if s['alat']!='sql':continue
    for i,m in enumerate(s['materi']):
        if m.get('k'):
            h,f=j(m['k'],(s['m'],s['h'],'m',i));print(f"M {s['m']}.{s['h']}.{i}",h,f[:6])
    for i,q in enumerate(s['soal']):
        if q['t']!='sql':continue
        for k,x in (('',q),('v',q.get('v') or {})):
            if not x:
                if not q.get('lat'):print('tanpa v',s['m'],s['h'],i)
                continue
            h,f=j(x['sol'],(s['m'],s['h'],i,k));print(f"  {s['m']}.{s['h']}.{i+1}{k}",len(f),f[:3])
            for p in q['salah']:
                try:
                    if re.search(p[0],x['sol'],re.S) and not k:print('   !! pola kena kunci',p[0])
                except re.error as e:print('regex',p[0],e)
print('masalah',b)
