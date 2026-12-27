import { bacaCSV } from './csv'; import { cocokAngka, normal } from './periksa'; import type { Ujian, Jenis } from './tipe';
export type Rinci = { ok: boolean; jwb: string; kunci: string; jenis?: Jenis };
export const POIN = { angka: 9, teks: 9, pil: 8 };
export function bacaJawaban(nama: string, teks: string): Record<string, string> {
  const j: Record<string, string> = {}; if (/\.csv$/i.test(nama)) { for (const r of bacaCSV(teks)) if (/^\d+$/.test(r[0]?.trim())) j[r[0].trim()] = (r[1] ?? '').trim(); return j; }
  const nb = JSON.parse(teks); if (!Array.isArray(nb.cells)) throw new Error('Notebook tidak bisa dibaca.'); const s = (x: any) => Array.isArray(x) ? x.join('') : x || '';
  for (const c of nb.cells) { if (c.cell_type === 'markdown') for (const p of s(c.source).split(/(?=JAWABAN\s+\d+\s*[:=])/i)) { const m = p.match(/^JAWABAN\s+(\d+)\s*[:=]\s*([\s\S]+)/i); if (m) j[m[1]] = m[2].trim(); } else for (const o of c.outputs || []) for (const m of ((s(o.text) || s(o.data?.['text/plain'])) as string).matchAll(/JAWABAN\s+(\d+)\s*[:=]\s*(.+)/gi)) j[m[1]] = m[2].trim(); }
  return j;
}
export const pilKe = (s: string) => { const m = normal(s).match(/^([a-d])\b/); return m ? 'abcd'.indexOf(m[1]) : /^\d$/.test(s) ? +s : -1; };
export function nilaiUjian(u: Ujian, jwb: Record<string, string>, kunci: Record<string, any>): { rinci: Record<string, Rinci>; poin: number } {
  const rinci: Record<string, Rinci> = {}; let poin = 0;
  for (const s of u.soal) {
    const j = String(jwb[s.id] ?? '').trim(); let r: Rinci;
    if (s.t === 'pil') { const i = pilKe(j); r = { ok: i === s.a, jwb: s.o![i] ?? '', kunci: s.o![s.a!], jenis: 'baca' }; }
    else if (s.t === 'teks') r = { ok: !!j && normal(j) === normal(kunci[s.id]), jwb: j, kunci: String(kunci[s.id]), jenis: 'pilih' };
    else { const k = Number(kunci[s.id]); r = { ok: cocokAngka(j, k, s.tol ?? .001), jwb: j, kunci: k.toLocaleString('id-ID', { maximumFractionDigits: 3 }), jenis: cocokAngka(j, k / 100, .01) || cocokAngka(j, k * 100, .01) ? 'satuan' : 'metode' }; }
    if (r.ok) { delete r.jenis; poin += POIN[s.t]; } rinci[s.id] = r;
  }
  return { rinci, poin };
}
