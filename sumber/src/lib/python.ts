'use client';
import { aset } from './dasar'; import INTI from './inti-python.js';
export type HasilPy = { teks: string; gambar: string[]; galat: { jenis: string; pesan: string; baris: number | null; bantu: string } | null; ok: boolean | null; pesan: string };
let w: Worker | null = null, siap: Promise<void> | null = null, no = 0, kode: string | undefined, kabar: (t: string) => void = () => {}; export const saatKabarPy = (f: (t: string) => void) => { kabar = f; };
const tunggu = new Map<number, [(v: any) => void, (e: Error) => void]>(), berkas = new Set<string>();
const gagal = (p: string) => { for (const t of tunggu.values()) t[1](new Error(p)); tunggu.clear(); };
const kirim = (m: any) => new Promise<any>((a, b) => { m.id = ++no; tunggu.set(m.id, [a, b]); w!.postMessage(m); });
async function mulai() {
  if (!kode) { const r = await fetch(aset('runner.txt')); if (!r.ok) throw new Error('runner'); kode = await r.text(); } berkas.clear();
  const u = URL.createObjectURL(new Blob([`self.onunhandledrejection=e=>postMessage({mati:String(e.reason&&e.reason.message||e.reason)});const inti=(${INTI.trim()})(async u=>importScripts(u),t=>postMessage({kabar:t}));let antre=Promise.resolve();onmessage=e=>{antre=antre.then(async()=>{try{postMessage({id:e.data.id,hasil:await inti(e.data)})}catch(x){postMessage({id:e.data.id,galat:String(x&&x.message||x).slice(-600)})}})}`], { type: 'text/javascript' }));
  const k = w = new Worker(u);
  k.onmessage = ({ data: d }) => { if ('kabar' in d) return kabar(d.kabar); if ('mati' in d) return gagal(d.mati); const t = tunggu.get(d.id); if (!t) return; tunggu.delete(d.id); 'galat' in d ? t[1](new Error(d.galat)) : t[0](d.hasil); };
  k.onerror = e => { e.preventDefault?.(); gagal('Python berhenti: ' + (e.message || 'worker')); };
  try { await kirim({ op: 'mulai', dasar: location.origin + aset('py/'), kode }); } catch (e: any) { kabar(''); if (e.message === 'dihentikan') throw e; throw new Error('Python gagal dimuat. Periksa koneksi internet, lalu coba lagi. (' + e.message.slice(0, 120) + ')'); }
  kabar('');
}
export const siapkan = () => siap ??= mulai().catch(e => { siap = null; throw e; });
export async function taruhBerkas(nama: string, isi: Uint8Array) { await siapkan(); await kirim({ op: 'berkas', nama, isi }); }
export async function muatData(d: string[]) { await siapkan(); for (const n of d) if (!berkas.has(n)) { const r = await fetch(aset('data/' + n)); if (!r.ok) throw new Error('Data ' + n + ' gagal dimuat'); await kirim({ op: 'berkas', nama: n, isi: new Uint8Array(await r.arrayBuffer()) }); berkas.add(n); } }
export async function panggil<T = HasilPy>(fn: string, ...arg: any[]): Promise<T> { await siapkan(); return JSON.parse(await kirim({ op: 'panggil', fn, arg })); }
export function henti() { w?.terminate(); w = null; gagal('dihentikan'); siap = null; kabar(''); siapkan().catch(() => {}); }
