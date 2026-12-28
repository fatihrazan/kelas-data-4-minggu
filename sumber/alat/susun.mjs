// Menyusun isi/*.mjs menjadi JSON yang dibaca aplikasi. Jalankan setelah mengubah isi.
import fs from 'fs';
const akar = new URL('../', import.meta.url), tulis = (f, o) => fs.writeFileSync(new URL(f, akar), JSON.stringify(o));
const baca = (f, d) => { try { return JSON.parse(fs.readFileSync(new URL(f, akar))); } catch { return d; } };
const proyek = (await import('../isi/proyek.mjs')).default, studio = (await import('../isi/studio.mjs')).default, ujian = (await import('../isi/ujian.mjs')).default;
const kunci = baca('isi/kunci-isian.json', {}), hasil = baca('isi/hasil-materi.json', {});
const latihan = (await import('../isi/latihan.mjs')).default;
const daftar = []; let n = 0;
for (const p of proyek) for (const s of (await import(`../isi/p${p.p}.mjs`)).default) {
  const id = `${s.m}-${s.h}`;
  s.materi.forEach((m, i) => { const h = hasil[`${id}-${i}`]; if (h) m.hasil = h; });
  const lat = latihan[id] || [];
  [...s.soal, ...lat].forEach((q, i) => { if (q.cek && q.v && !q.v.cek) q.v.cek = q.cek; if (q.t === 'isi') { const k = kunci[`${s.m}.${s.h}.${i}`]; Object.assign(q, { kunci: k.k }); q.salah = (q.salah || []).map((x, j) => [k.x[j], x[1], x[2]]); delete q.hit; } n++; });
  tulis(`public/isi/s${id}.json`, { id, p: p.p, ...s, latihan: lat });
  daftar.push({ id, p: p.p, m: s.m, h: s.h, judul: s.judul, alat: s.alat, n: s.soal.length, l: lat.length });
}
for (const u of ujian) tulis(`public/isi/u${u.m}.json`, u);
tulis('src/data/isi.json', { proyek, sesi: daftar, studio, ujian: ujian.map(({ m, judul, ds, alat }) => ({ m, judul, ds, alat })) });
console.log(daftar.length, 'sesi,', n, 'soal,', ujian.length, 'ujian');
