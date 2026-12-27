'use client';
import { aset } from './dasar'; import { bacaCSV } from './csv'; import { keKol, type Isi } from './lembar'; import { dataKedai, type Baris } from './pivot'; import type { Sesi } from './tipe';
const c = new Map<string, Promise<any>>();
const sekali = <T,>(k: string, f: () => Promise<T>): Promise<T> => { if (!c.has(k)) c.set(k, f().catch(e => { c.delete(k); throw e; })); return c.get(k)!; };
export const teksFile = (p: string) => sekali('t:' + p, async () => { const r = await fetch(aset('data/' + p)); if (!r.ok) throw new Error('Data gagal dimuat'); return r.text(); });
export const dataLembar = (id: string): Promise<Isi> => sekali('l:' + id, async () => { const [a, b] = await Promise.all([teksFile('lembar.csv'), teksFile('modal.csv')]), o: Isi = {}; bacaCSV(a).forEach((r, i) => r.forEach((v, j) => (o[keKol(j + 1) + (i + 1)] = v))); bacaCSV(b).forEach((r, i) => r.forEach((v, j) => (o[keKol(j + 11) + (i + 1)] = v))); if (id === '1-4') { o.P1 = '  sETURAN '; o.P3 = 'Rp24.500'; } return o; });
export const dataPivot = (): Promise<Baris[]> => sekali('pivot', async () => dataKedai(await teksFile('kedai_bersih.csv')));
export const ambilSesi = (id: string): Promise<Sesi> => sekali('s:' + id, async () => { const r = await fetch(aset(`isi/s${id}.json`)); if (!r.ok) throw new Error('Sesi gagal dimuat'); return r.json(); });
