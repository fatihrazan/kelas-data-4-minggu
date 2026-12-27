import { bacaCSV } from './csv';
export type Pv = { baris?: string; kolom?: string; nilai?: string; ringkas?: string; persen?: string; filter?: [string, string] };
export type Baris = Record<string, string | number>;
export const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
export function dataKedai(csv: string): Baris[] {
  const [h, ...b] = bacaCSV(csv);
  return b.map(r => { const o: Baris = {}; h.forEach((k, i) => (o[k] = r[i] !== '' && Number.isFinite(+r[i]) ? +r[i] : r[i])); o.omzet = (o.jumlah as number) * (o.harga as number); o.hari = HARI[(new Date(o.tanggal + 'T00:00:00Z').getUTCDay() + 6) % 7]; return o; });
}
export type Hasil = { baris: (string | number)[]; kolom: (string | number)[]; sel: (number | null)[][]; total: number };
const urut = (a: string | number, b: string | number) => typeof a === 'number' && typeof b === 'number' ? a - b : HARI.includes(a as string) ? HARI.indexOf(a as string) - HARI.indexOf(b as string) : String(a).localeCompare(String(b));
export function hitung(d: Baris[], c: Pv): Hasil {
  if (c.filter?.[0] && c.filter[1] !== '') d = d.filter(r => String(r[c.filter![0]]) === c.filter![1]);
  const u = (k?: string) => k ? [...new Set(d.map(r => r[k]))].sort(urut) : ['Semua'];
  const B = u(c.baris), K = u(c.kolom), ib = new Map(B.map((v, i) => [v, i])), ik = new Map(K.map((v, i) => [v, i]));
  const n = B.map(() => K.map(() => 0)), s = B.map(() => K.map(() => 0));
  for (const r of d) { const i = c.baris ? ib.get(r[c.baris])! : 0, j = c.kolom ? ik.get(r[c.kolom])! : 0; n[i][j]++; if (c.nilai && c.nilai !== '*') s[i][j] += +r[c.nilai] || 0; }
  const hit = c.ringkas === 'hitung' || c.nilai === '*';
  let sel: (number | null)[][] = n.map((x, i) => x.map((m, j) => !m ? null : hit ? m : c.ringkas === 'rata' ? s[i][j] / m : s[i][j]));
  const total = sel.flat().reduce<number>((a, b) => a + (b || 0), 0);
  if (c.persen === 'baris') sel = sel.map(r => { const t = r.reduce<number>((a, b) => a + (b || 0), 0); return r.map(v => v === null ? null : v / t * 100); });
  if (c.persen === 'kolom') { const t = K.map((_, j) => sel.reduce((a, r) => a + (r[j] || 0), 0)); sel = sel.map(r => r.map((v, j) => v === null ? null : v / t[j] * 100)); }
  if (c.persen === 'total') sel = sel.map(r => r.map(v => v === null ? null : v / total * 100));
  return { baris: B, kolom: K, sel, total };
}
const NAMA: Record<string, string> = { baris: 'Baris', kolom: 'Kolom' };
export function cekPivot(d: Baris[], a: Pv, k: Pv): { ok: boolean; pesan: string; jenis?: string } {
  a = { ...a, ringkas: a.nilai === '*' ? 'hitung' : a.ringkas || 'jumlah' };
  if (!a.baris && !a.kolom) return { ok: false, pesan: 'Isi dulu kotak Baris atau Kolom.', jenis: 'pilih' };
  if (!a.nilai) return { ok: false, pesan: 'Kotak Nilai masih kosong.', jenis: 'pilih' };
  const x = hitung(d, a), y = hitung(d, k), s = (h: Hasil) => JSON.stringify([h.baris, h.kolom, h.sel.map(r => r.map(v => v === null ? null : +v.toPrecision(9)))]);
  if (s(x) === s(y)) return { ok: true, pesan: '' };
  const f = (p?: Pv['filter']) => p?.[0] && p[1] !== '' ? p.join() : '';
  if (a.baris === k.kolom && a.kolom === k.baris && k.kolom) return { ok: false, jenis: 'metode', pesan: 'Isinya benar, tetapi Baris dan Kolom tertukar dari yang diminta.' };
  if ((a.baris || '') !== (k.baris || '') || (a.kolom || '') !== (k.kolom || '')) { const w = (a.baris || '') !== (k.baris || '') ? 'baris' : 'kolom'; return { ok: false, jenis: 'pilih', pesan: k[w as 'baris'] ? `Kotak ${NAMA[w]} belum sesuai. Cari kata setelah "per" di pertanyaannya.` : `Kotak ${NAMA[w]} seharusnya kosong untuk pertanyaan ini.` }; }
  if (f(a.filter) !== f(k.filter)) return { ok: false, jenis: 'pilih', pesan: k.filter ? 'Datanya belum disaring sesuai pertanyaan.' : 'Ada filter yang tidak diminta, jadi sebagian data tidak ikut.' };
  if ((k.nilai === '*') !== (a.nilai === '*' || a.ringkas === 'hitung')) return { ok: false, jenis: 'metode', pesan: k.nilai === '*' ? 'Yang ditanya seberapa banyak kejadian, jadi hitung barisnya, bukan menjumlahkan isinya.' : 'Yang ditanya besarnya, bukan banyaknya baris.' };
  if (a.nilai !== k.nilai && k.nilai !== '*') return { ok: false, jenis: 'pilih', pesan: 'Kolom di kotak Nilai belum sesuai yang ditanyakan.' };
  if (a.ringkas !== k.ringkas && k.nilai !== '*') return { ok: false, jenis: 'metode', pesan: 'Kolomnya sudah benar, tetapi cara meringkasnya belum. Yang diminta total atau rata-rata?' };
  return { ok: false, jenis: 'satuan', pesan: k.persen ? 'Angkanya belum ditampilkan sebagai persen yang diminta. Pikirkan apa yang menjadi 100%.' : 'Yang diminta angka aslinya, bukan persen.' };
}
