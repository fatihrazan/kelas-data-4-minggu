import os as _o;AKAR=_o.path.dirname(_o.path.dirname(_o.path.abspath(__file__)))
import sys,json,os,re
os.environ['MPLBACKEND']='Agg';import types
r=types.ModuleType('runner');exec(open(AKAR+'/public/runner.txt').read(),r.__dict__)
D=AKAR+'/public/data';os.chdir(D);b=0;V='-v' in sys.argv
def per(k,s,sol,cek,u):return json.loads(r.periksa(k,s,sol or '',cek or '',bool(u)))
for s in json.load(open(AKAR+'/.uji/sesi.json')):
    if s['alat']!='py':continue
    n=f"{s['m']}.{s['h']}";siap=s.get('siap') or ''
    r.RUANG.clear();r.RUANG.update(r.ruang_baru(siap))
    for i,m in enumerate(s['materi']):
        if not m.get('k'):continue
        x=json.loads(r.sel(m['k']))
        if x['galat']:print('MATERI',n,i,x['galat']);b+=1
        elif V:print('M',n,i,x['teks'][:350])
    for i,q in enumerate(s['soal']):
        if q['t']!='py':continue
        for k,w in (('',q),('v',q.get('v'))):
            if not w:continue
            ck=w.get('cek') if k else q.get('cek');a=per(w['sol'],siap,w['sol'],ck,q.get('urut'));z=per(w.get('s') or 'hasil = ',siap,w['sol'],ck,q.get('urut'))
            if a['ok'] is not True:print('KUNCI',n,i+1,k,a['galat'],a['pesan']);b+=1
            if z['ok'] is True:print('AWAL LOLOS',n,i+1,k);b+=1
            if V and not ck:
                e=r.ruang_baru(siap);exec(w['sol'],e);print(' ',n,i+1,k,str(e['hasil'])[:150].replace('\n',' | '))
print('masalah',b)
