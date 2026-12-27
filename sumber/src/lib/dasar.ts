import { clsx, type ClassValue } from 'clsx'; import { twMerge } from 'tailwind-merge';
export const BASIS = '/kelas-data-4-minggu';
export const aset = (p: string) => `${BASIS}/${p}`;
export const cn = (...x: ClassValue[]) => twMerge(clsx(x));
export const angkaId = (n: number, d = 2) => n.toLocaleString('id-ID', { maximumFractionDigits: d });
export const hariIni = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
export const tambahHari = (t: string, n: number) => new Date(Date.parse(t + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
export const tglId = (t: string) => new Date(t + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long' });
const E: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
export const lolos = (s: string) => s.replace(/[&<>"]/g, c => E[c]);
/** Markdown secukupnya: tebal, kode, paragraf. */
export const md = (s: string) => lolos(s).split(/\n\n+/).map(p => '<p>' + p.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>') + '</p>').join('');
export const mdBaris = (s: string) => md(s).replace(/^<p>|<\/p>$/g, '').replace(/<\/p><p>/g, '<br>');
export const jsonDari = async <T,>(p: string): Promise<T> => { const r = await fetch(aset(p)); if (!r.ok) throw new Error('Gagal memuat ' + p); return r.json(); };
