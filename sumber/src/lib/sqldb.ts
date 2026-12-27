'use client';
import { aset } from './dasar'; import type { Tabel } from './periksa';
// DuckDB-Wasm dari jsDelivr, versi dikunci sama dengan paket npm.
let janji: Promise<any> | null = null, kabar: (t: string) => void = () => {}; export const saatKabarSQL = (f: (t: string) => void) => { kabar = f; };
export const TOKO = ['pelanggan', 'produk', 'pesanan', 'item', 'ulasan'];
const ada = new Set<string>(); let db: any, D: any;
async function buka() {
  kabar('Menyiapkan database. Unduhan pertama sekitar 7 sampai 36 MB.');
  D = await import('@duckdb/duckdb-wasm'); const b = await D.selectBundle(D.getJsDelivrBundles());
  const u = URL.createObjectURL(new Blob([`importScripts("${b.mainWorker}");`], { type: 'text/javascript' }));
  db = new D.AsyncDuckDB(new D.VoidLogger(), new Worker(u)); await db.instantiate(b.mainModule, b.pthreadWorker); URL.revokeObjectURL(u);
  await db.open({ query: { castBigIntToDouble: true, castDecimalToDouble: true } });
  const c = await db.connect(); kabar(''); return c;
}
export const sambung = () => janji ??= buka().catch(e => { janji = null; kabar(''); throw new Error('Database gagal dimuat. Periksa koneksi internet, lalu coba lagi. (' + String(e.message || e).slice(0, 120) + ')'); });
export async function muatToko() { const c = await sambung(); for (const t of TOKO) if (!ada.has(t)) { const r = await fetch(aset(`data/toko/${t}.csv`)); if (!r.ok) throw new Error('Data gagal dimuat'); await muatCSV(t, new Uint8Array(await r.arrayBuffer()), c); ada.add(t); } }
export async function muatCSV(nama: string, isi: Uint8Array, c?: any) { c ??= await sambung(); const f = nama + '.csv'; await db.registerFileBuffer(f, isi); await c.query(`CREATE OR REPLACE TABLE "${nama}" AS SELECT * FROM read_csv_auto('${f}', sample_size=-1)`); await db.dropFile(f); }
const HARI = 864e5;
function nilai(v: any, tipe: string): any {
  if (v === null || v === undefined) return null; if (typeof v === 'bigint') return Number(v);
  if (/^(Date|Timestamp)/.test(tipe)) { const n = typeof v === 'number' ? v : +v, d = new Date(n); return n % HARI === 0 ? d.toISOString().slice(0, 10) : d.toISOString().slice(0, 19).replace('T', ' '); }
  if (typeof v === 'object') { const s = String(v), n = Number(s); return s !== '' && Number.isFinite(n) ? n : s; } return v;
}
export async function tanya(q: string): Promise<Tabel> { const c = await sambung(); if (!q.replace(/--.*$/gm, '').trim()) throw new Error('Kuerinya masih kosong.'); const t = await c.query(q.replace(/;\s*$/, '')), f = t.schema.fields; return { kolom: f.map((x: any) => x.name), baris: Array.from({ length: t.numRows }, (_, i) => f.map((x: any, j: number) => nilai(t.getChildAt(j).get(i), String(x.type)))) }; }
