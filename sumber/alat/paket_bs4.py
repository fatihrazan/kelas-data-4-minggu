import zipfile,json,sys,glob
W,O=sys.argv[1:];T={}
for w in('beautifulsoup4','soupsieve','typing_extensions'):
    z=zipfile.ZipFile(glob.glob(f'{W}/{w}-*.whl')[0])
    for i in z.namelist():
        if i.endswith('.py') and '/tests/' not in i:T['site-packages/'+i]=z.read(i).decode()
json.dump({'modul':[],'ukuran':1,'teks':T},open(O,'w'),separators=(',',':'));print(len(T))
