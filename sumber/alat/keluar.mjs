import fs from 'fs';const L=(await import('../isi/latihan.mjs')).default;const o=[];for(const p of [1,2,3,4,5,6,7]){const m=await import(`../isi/p${p}.mjs`);m.default.forEach(s=>o.push({p,...s,soal:[...s.soal,...(L[`${s.m}-${s.h}`]||[]).map(q=>({...q,lat:1}))]}))}
for(const s of o)for(const q of s.soal)if(q.cek&&q.v&&!q.v.cek)q.v.cek=q.cek;
const U=new URL('../.uji/',import.meta.url);fs.mkdirSync(U,{recursive:true});fs.writeFileSync(new URL('sesi.json',U),JSON.stringify(o));
const m={};for(const s of o)(m[s.m]??=[]).push(s.h);console.log(o.length,'sesi',o.reduce((a,s)=>a+s.soal.length,0),'soal',Object.values(m).every(x=>x.join()==='1,2,3,4')||JSON.stringify(m));
