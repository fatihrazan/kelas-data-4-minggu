import isi from '@/data/isi.json'; import { revisiSelesai, sesiSelesai, studioSelesai, ujianSelesai } from './simpan';
export type Proyek = (typeof isi.proyek)[number]; export const PROYEK = isi.proyek, SESI = isi.sesi, UJIAN = isi.ujian, STUDIO = isi.studio as unknown as Record<string, { judul: string; brief: string; l: string[]; r: string[]; c: string; unduh?: string[] }>;
export type Langkah = { jenis: 'sesi' | 'studio' | 'revisi' | 'ujian'; href: string; judul: string; hari: string; m: number; p: number; id?: string; n?: number; l?: number };
export const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
export const proyekMinggu = (m: number) => PROYEK.find(p => p.minggu.includes(m))!;
export const langkahMinggu = (m: number): Langkah[] => { const p = proyekMinggu(m).p; return [...SESI.filter(s => s.m === m).map(s => ({ jenis: 'sesi' as const, href: `/sesi/${s.id}/`, judul: s.judul, hari: HARI[s.h - 1], m, p, id: s.id, n: s.n, l: s.l })), { jenis: 'studio', href: `/studio/${m}/`, judul: STUDIO[m].judul, hari: 'Jumat', m, p }, { jenis: 'revisi', href: `/revisi/${m}/`, judul: 'Latihan dari kesalahan', hari: 'Sabtu', m, p }, { jenis: 'ujian', href: `/ujian/${m}/`, judul: UJIAN[m - 1].judul, hari: 'Minggu', m, p }]; };
export const SEMUA: Langkah[] = Array.from({ length: 16 }, (_, i) => langkahMinggu(i + 1)).flat();
export const beres = (l: Langkah) => l.jenis === 'sesi' ? sesiSelesai(l.id!, l.n!).beres : l.jenis === 'studio' ? studioSelesai(l.m) : l.jenis === 'revisi' ? revisiSelesai(l.m) : ujianSelesai(l.m);
export const maju = (p?: number) => { const a = p ? SEMUA.filter(l => l.p === p) : SEMUA; return a.filter(beres).length / a.length; };
/** Langkah berikutnya setelah yang terakhir diselesaikan. */
export function berikut(): Langkah | null { let i = -1; SEMUA.forEach((l, k) => { if (beres(l)) i = k; }); return SEMUA.slice(i + 1).find(l => !beres(l)) ?? SEMUA.find(l => !beres(l)) ?? null; }
export const sesudah = (href: string) => SEMUA[SEMUA.findIndex(l => l.href === href) + 1] ?? null;
