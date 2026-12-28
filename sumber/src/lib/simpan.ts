'use client';
import { useCallback, useSyncExternalStore } from 'react';
import { hariIni, tambahHari } from './dasar'; import type { Jenis } from './tipe';
// Semua kemajuan disimpan per kunci: sesi/1-2, studio/1, ujian/1, revisi/1, salah/1-2.0, atur.
export type Isi = { upd: number; [k: string]: any };
export type JawabSoal = { ok?: boolean; isi?: any; coba?: number; kunci?: boolean; w: number };
export type Salah = Isi & { id: string; jenis: Jenis; jawab: string; kenapa: string; catatan?: string; kali: number; tahap: number; tempo: string; tuntas?: boolean; dibuat: string };
const AWAL = 'kd:', dengar = new Set<() => void>(), cache = new Map<string, Isi>(); let muat = false, versi = 0;
export const kotor = new Set<string>(); let kirim: () => void = () => {};
export const saatKotor = (f: () => void) => { kirim = f; };
const siar = () => { versi++; dengar.forEach(f => f()); };
function mulai() {
  if (muat || typeof window === 'undefined') return; muat = true;
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i)!; if (k.startsWith(AWAL)) try { cache.set(k.slice(3), JSON.parse(localStorage.getItem(k)!)); } catch { /* abaikan */ } } for (const k of JSON.parse(localStorage.getItem('kd-kotor') || '[]')) kotor.add(k); } catch { /* penyimpanan ditolak */ }
  window.addEventListener('storage', e => { if (e.key?.startsWith(AWAL) && e.newValue) { try { cache.set(e.key.slice(3), JSON.parse(e.newValue)); siar(); } catch { /* abaikan */ } } });
}
export let gagalSimpan = false;
const tulis = (k: string, v: Isi) => { cache.set(k, v); try { localStorage.setItem(AWAL + k, JSON.stringify(v)); gagalSimpan = false; } catch { gagalSimpan = true; } };
export const simpanKotor = () => { try { localStorage.setItem('kd-kotor', JSON.stringify([...kotor])); } catch { /* abaikan */ } };
export const ambil = <T extends Isi = Isi>(k: string): T | undefined => { mulai(); return cache.get(k) as T | undefined; };
export const semua = () => { mulai(); return [...cache.entries()]; };
export function taruh(k: string, f: (lama: any) => any) { mulai(); const v = { ...f(cache.get(k) || {}), upd: Date.now() }; tulis(k, v); kotor.add(k); simpanKotor(); siar(); kirim(); }
/** Gabungkan dua versi dari perangkat berbeda. Jawaban sesi digabung per soal, sisanya memakai yang terbaru. */
export function gabung(k: string, a: Isi | undefined, b: Isi): Isi {
  if (!a) return b; const [l, r] = a.upd > b.upd ? [b, a] : [a, b]; const o: Isi = { ...l, ...r };
  if (l.j || r.j) { o.j = { ...l.j }; for (const [i, v] of Object.entries<any>(r.j || {})) if (!o.j[i] || (v.w || 0) >= (o.j[i].w || 0)) o.j[i] = v; }
  if (l.sel && r.sel) o.sel = { ...l.sel, ...r.sel };
  if (l.versi && r.versi) { const m = new Map([...l.versi, ...r.versi].map((x: any) => [x.w, x])); o.versi = [...m.values()].sort((x: any, y: any) => x.w - y.w); }
  if (l.riwayat && r.riwayat) { const m = new Map([...l.riwayat, ...r.riwayat].map((x: any) => [x.w, x])); o.riwayat = [...m.values()].sort((x: any, y: any) => x.w - y.w); }
  return o;
}
/** Terima data dari server. Mengembalikan kunci yang perlu dikirim balik karena hasil gabungannya lebih lengkap. */
export function terima(baris: [string, Isi][]): string[] {
  mulai(); const balik: string[] = []; for (const [k, v] of baris) { const g = gabung(k, cache.get(k), v), t = JSON.stringify(g); if (t !== JSON.stringify(cache.get(k))) tulis(k, g); if (t !== JSON.stringify(v)) { if (!samaIsi(g, v)) balik.push(k); } }
  if (baris.length) siar(); return balik;
}
const kanon = (x: any): any => Array.isArray(x) ? x.map(kanon) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map(k => [k, kanon(x[k])])) : x;
export const samaIsi = (a: any, b: any) => JSON.stringify(kanon(a)) === JSON.stringify(kanon(b));
const langganan = (f: () => void) => { mulai(); dengar.add(f); return () => { dengar.delete(f); }; };
export function useSimpan<T extends Isi = Isi>(k: string): T | undefined { return useSyncExternalStore(langganan, useCallback(() => ambil<T>(k), [k]), () => undefined); }
/** Naik setiap ada perubahan; -1 saat halaman masih dibuat di server. */
export const useVersi = () => useSyncExternalStore(langganan, () => versi, () => -1);

/* ---------- Buku kesalahan ---------- */
const JARAK = [1, 3, 7];
export function catatSalah(id: string, x: { jenis: Jenis; jawab: string; kenapa: string }) {
  taruh('salah/' + id, (l: Partial<Salah>) => ({ ...l, id, ...x, jawab: x.jawab.slice(0, 1500), kali: (l.kali || 0) + 1, tahap: 0, tuntas: false, tempo: tambahHari(hariIni(), 1), dibuat: l.dibuat || hariIni() }));
}
export function hasilUlang(id: string, ok: boolean, x?: { jenis: Jenis; jawab: string; kenapa: string }) {
  if (!ok) return catatSalah(id, x || { ...(ambil<Salah>('salah/' + id) as Salah) });
  const s = ambil<Salah>('salah/' + id); if (!s || s.tempo > hariIni()) return; // latihan lebih awal tidak memajukan jadwal
  taruh('salah/' + id, l => { const t = (l.tahap || 0) + 1; return { ...l, tahap: t, tuntas: t >= 3, tempo: tambahHari(hariIni(), JARAK[t] ?? 7) }; });
}
export const daftarSalah = (): Salah[] => semua().filter(([k]) => k.startsWith('salah/')).map(([, v]) => v as Salah);
export const jatuhTempo = () => daftarSalah().filter(s => !s.tuntas && s.tempo <= hariIni()).sort((a, b) => a.tempo.localeCompare(b.tempo));
/* ---------- Kemajuan ---------- */
export const sesiSelesai = (id: string, n: number) => { const j = ambil('sesi/' + id)?.j || {}; let k = 0; for (let i = 0; i < n; i++) if (j[i]?.ok || j[i]?.kunci) k++; return { k, n, beres: k >= n }; };
export const latihanSelesai = (id: string, n: number) => { const j = ambil('sesi/' + id)?.j || {}; let k = 0; for (let i = 0; i < n; i++) if (j[100 + i]?.ok || j[100 + i]?.kunci) k++; return k; };
export const studioSelesai = (m: number) => !!ambil('studio/' + m)?.versi?.length;
export const ujianSelesai = (m: number) => !!ambil('ujian/' + m)?.riwayat?.length;
export const revisiSelesai = (m: number) => !!ambil('revisi/' + m)?.selesai;
export const ekspor = () => JSON.stringify({ aplikasi: 'kepulauan-data', versi: 1, isi: Object.fromEntries(semua()) });
export function impor(t: string) { const o = JSON.parse(t); if (o.aplikasi !== 'kepulauan-data' || typeof o.isi !== 'object') throw new Error('Ini bukan file cadangan dari situs ini.'); const b = Object.entries(o.isi).filter(([k, v]) => /^(sesi|studio|ujian|revisi|salah)\/|^atur$/.test(k) && v && typeof (v as Isi).upd === 'number') as [string, Isi][]; terima(b); b.forEach(([k]) => kotor.add(k)); simpanKotor(); kirim(); return b.length; }
