// Uji mesin rumus, pivot, dan pemeriksa: semua kunci harus lolos, jawaban salah harus tertolak.
import fs from 'node:fs'; import { bacaCSV } from '../src/lib/csv'; import { Lembar, keKol, isiBaku, geser, pecah, rentang, teks, type Isi } from '../src/lib/lembar'; import { cekLembar, cekKetik, cekIsian, rapiRumus } from '../src/lib/periksa'; import { dataKedai, cekPivot, hitung } from '../src/lib/pivot';
const D = new URL('../public/data/', import.meta.url), isi: Isi = {}; let b = 0; const gagal = (...x: unknown[]) => { b++; console.log('GAGAL', ...x); };
bacaCSV(fs.readFileSync(new URL('lembar.csv', D), 'utf8')).forEach((r, i) => r.forEach((v, j) => (isi[keKol(j + 1) + (i + 1)] = v)));
bacaCSV(fs.readFileSync(new URL('modal.csv', D), 'utf8')).forEach((r, i) => r.forEach((v, j) => (isi[keKol(j + 11) + (i + 1)] = v)));
const kedai = dataKedai(fs.readFileSync(new URL('kedai_bersih.csv', D), 'utf8')); console.log('kedai', kedai.length);
for (const f of fs.readdirSync(new URL('../public/isi/', import.meta.url))) { if (f[0] !== 's') continue; const s = JSON.parse(fs.readFileSync(new URL('../public/isi/' + f, import.meta.url), 'utf8'));
  if (s.id === '1-4') Object.assign(isi, { P1: '  sETURAN ', P3: 'Rp24.500' });
  if (s.alat === 'sheet') for (const m of s.materi) if (m.k) console.log('M', s.id, m.k, '→', teks(new Lembar(isi).rumus(m.k)));
  [...s.soal, ...s.latihan].forEach((q: any, i: number) => { const id = s.id + '.' + (i + 1);
    if (q.t === 'sheet') for (const w of [q, q.v].filter(Boolean)) { const sel = rentang(w.sel), [k0, b0] = pecah(sel[0]), j: Isi = {}; for (const a of sel) { const [k, r] = pecah(a); j[a] = geser(w.sol, k - k0, r - b0); }
      const x = cekLembar(isi, j, w); if (!x.ok) gagal(id, w.sol, x); const nilai = new Lembar({ ...isiBaku(isi, w.isi), ...j }).nilai(sel[0]); console.log(id, w.sol, '→', teks(nilai));
      const ketik: Isi = {}; for (const a of sel) ketik[a] = teks(new Lembar({ ...isiBaku(isi, w.isi), ...j }).nilai(a)); const z = cekLembar(isi, ketik, w); if (z.ok) gagal(id, 'angka diketik lolos'); 
      for (const [p] of w.salah || []) if (new RegExp(p).test(rapiRumus(w.sol))) gagal(id, 'pola kena kunci', p); }
    if (q.t === 'pivot') for (const w of [q, q.v].filter(Boolean)) { const x = cekPivot(kedai, w.kunci, w.kunci); if (!x.ok) gagal(id, x); const y = cekPivot(kedai, { ...w.kunci, ringkas: w.kunci.ringkas === 'jumlah' ? 'rata' : 'jumlah', nilai: w.kunci.nilai === '*' ? 'id' : w.kunci.nilai }, w.kunci); if (y.ok) gagal(id, 'pivot salah lolos'); console.log(id, y.jenis, y.pesan, JSON.stringify(hitung(kedai, w.kunci)).slice(0, 170)); }
    if (q.t === 'ketik') { for (const a of q.a) if (!cekKetik(a, q).ok || !cekKetik(a.replace(/,/g, ' , ').toLowerCase(), q).ok) gagal(id, a); if (cekKetik('=1', q).ok) gagal(id); for (const [p] of q.salah || []) for (const a of q.a) if (new RegExp(p, 'i').test(a.replace(/\s/g, ''))) gagal(id, 'pola kena kunci', p); }
    if (q.t === 'isi') { if (!cekIsian(String(q.kunci).replace('.', ','), q).ok) gagal(id, q.kunci); if (cekIsian('7,77', q).ok) gagal(id); }
  }); }
const L = (r: string) => teks(new Lembar({ A1: '3', A2: '4', B1: 'x', A3: '2026-11-01' }).rumus(r));
for (const [r, h] of [['=1+2*3^2', '19'], ['=-2^2', '4'], ['=SUM(A1:A2)/2', '3.5'], ['=IF(A1>3;"a";"b")', 'b'], ['=A1&"-"&B1', '3-x'], ['=1/0', '#DIV/0!'], ['=FOO(1)', '#NAME?'], ['=SUM(A1:A2', '#ERROR!'], ['=WEEKDAY(A3,2)', '7'], ['=A3+1', '2026-11-02'], ['=TEXT(1234.5,"#,##0.00")', '1,234.50'], ['=SUMPRODUCT((A1:A2>3)*A1:A2)', '4'], ['=50%', '0.5'], ['=INDEX(A1:B2,1,2)', 'x'], ['=UGM', '#NAME?'], ['=ROUND(2.345,2)', '2.35'], ['=B1*2', '#VALUE!']]) if (L(r) !== h) gagal(r, L(r), h);
console.log(b ? b + ' gagal' : 'semua lolos'); process.exit(b ? 1 : 0);
