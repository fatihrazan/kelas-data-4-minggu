# Menjalankan contoh materi sekali, supaya keluarannya langsung tampil di halaman.
import sys,json,os,base64,types,glob,importlib.util
A=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.environ['MPLBACKEND']='Agg'
r=types.ModuleType('runner');exec(open(A+'/public/runner.txt').read(),r.__dict__)
import duckdb,datetime
os.chdir(A+'/public/data');c=duckdb.connect()
for t in ['pelanggan','produk','pesanan','item','ulasan']:c.execute(f"create table {t} as select * from read_csv_auto('toko/{t}.csv')")
for f in glob.glob(A+'/public/materi/*'):os.remove(f)
def nl(v):
    if v is None:return None
    if isinstance(v,(datetime.date,datetime.datetime)):return str(v)[:10]
    if isinstance(v,(int,float,str,bool)):return v
    return float(v) if v.__class__.__name__=='Decimal' else str(v)
O={}
for s in json.load(open(A+'/.uji/sesi.json')):
    r.RUANG.clear()
    if s['alat']=='py':r.RUANG.update(r.ruang_baru(s.get('siap') or ''))
    for i,m in enumerate(s['materi']):
        if not m.get('k'):continue
        k=f"{s['m']}-{s['h']}-{i}"
        if s['alat']=='py':
            x=json.loads(r.sel(m['k']));assert not x['galat'],(k,x['galat']);g=[]
            for n,b in enumerate(x['gambar']):
                f=f'{k}-{n}.png';open(A+'/public/materi/'+f,'wb').write(base64.b64decode(b));g.append(f)
            O[k]={'teks':x['teks'].rstrip(),'gbr':g}
        elif s['alat']=='sql':
            q=c.execute(m['k']);f=q.fetchall();O[k]={'kolom':[d[0] for d in q.description],'baris':[[nl(v) for v in b] for b in f[:8]],'n':len(f)}
json.dump(O,open(A+'/isi/hasil-materi.json','w'),ensure_ascii=False);print(len(O))
for f in ('laporan.csv',):
    if os.path.exists(f):os.remove(f)
