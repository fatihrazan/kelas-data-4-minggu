import { Lembar, Galat, acak, geser, isiBaku, pecah, rentang, samaNilai, galatTulis, teks, type Isi } from './lembar';
import type { Nilai, Salah, Soal, Versi, Jenis } from './tipe';

const luarKutip = (s: string, f: (x: string) => string) => s.split(/("(?:[^"]|"")*")/).map((x, i) => i % 2 ? x : f(x)).join('');
export const rapiRumus = (s: string) => luarKutip(s.trim(), x => x.replace(/\s+/g, '').toUpperCase().replace(/;/g, ','));
export function diagnosa(jawab: string, salah: Salah[] | undefined, bendera = ''): { jenis: Jenis; pesan: string } | null {
  for (const [p, jenis, pesan] of salah || []) { try { if (typeof p === 'string' && new RegExp(p, bendera).test(jawab)) return { jenis, pesan }; } catch { /* pola tidak didukung peramban lama */ } }
  return null;
}
/** Menilai lembar siswa pada data asli dan pada data yang diacak. */
export function cekLembar(dasar: Isi, siswa: Isi, q: Soal | Versi): Nilai {
  const sel = rentang(q.sel!), [k0, b0] = pecah(sel[0]), awal = isiBaku(dasar, q.isi), S = { ...awal, ...siswa };
  const f = S[sel[0]] || '', salah = (q as Soal).salah;
  if (!f) return { ok: false, pesan: `Sel \`${sel[0]}\` masih kosong.`, jenis: 'pilih' };
  const g = galatTulis(f); if (g) return { ok: false, pesan: g, jenis: 'syntax' };
  const kunci = (d: Isi) => { const o = { ...d }; for (const a of sel) { const [k, b] = pecah(a); o[a] = geser(q.sol!, k - k0, b - b0); } return new Lembar(o); };
  const beda = (d: Isi, s: Isi) => { const x = new Lembar(s), y = kunci(d); return sel.filter(a => !samaNilai(x.nilai(a), y.nilai(a))); };
  const b = beda(awal, S), d = () => diagnosa(rapiRumus(f), salah);
  if (b.length) {
    const kosong = sel.filter(a => !S[a]);
    if (kosong.length && kosong.length === b.length) return { ok: false, pesan: `\`${sel[0]}\` sudah benar. Sekarang isi sampai \`${sel.at(-1)}\` dengan tombol **Isi ke bawah**.`, jenis: undefined };
    const p = d(); if (p) return { ok: false, ...p };
    const v = new Lembar(S).nilai(sel[0]);
    if (v instanceof Galat) return { ok: false, ...({ '#NAME?': { jenis: 'nama', pesan: 'Ada nama yang tidak dikenali. Cek ejaan fungsinya, dan beri tanda kutip pada teks.' }, '#N/A': { jenis: 'pilih', pesan: 'Yang dicari tidak ditemukan. Cek kolom pencariannya.' }, '#DIV/0!': { jenis: 'metode', pesan: 'Pembaginya nol atau kosong.' }, '#REF!': { jenis: 'pilih', pesan: 'Rumusnya merujuk ke dirinya sendiri atau ke kolom yang tidak ada.' }, '#VALUE!': { jenis: 'satuan', pesan: 'Jenis datanya tidak cocok, atau rentangnya tidak sama panjang.' } } as Record<string, { jenis: Jenis; pesan: string }>)[v.kode] ?? { jenis: 'syntax', pesan: 'Rumusnya menghasilkan ' + v.kode + '.' } };
    if (sel.length > 1 && !b.includes(sel[0])) return { ok: false, jenis: 'kunci', pesan: `\`${sel[0]}\` benar, tetapi mulai \`${b[0]}\` hasilnya berbeda. Cek alamat mana yang seharusnya dikunci dengan \`$\`.` };
    return { ok: false, jenis: 'metode', pesan: `Hasil di \`${sel[0]}\` adalah ${teks(v) || 'kosong'}, dan itu belum tepat. Baca lagi: apa yang dihitung, dan baris mana yang ikut?` };
  }
  if ([7, 91].some(n => { const A = acak(awal, n); return beda(A, { ...A, ...siswa }).length; })) { const p = d(); return p ? { ok: false, ...p } : { ok: false, jenis: 'kunci', pesan: 'Hasilnya cocok untuk data ini, tetapi menjadi salah saat datanya berubah. Pakai alamat sel, jangan mengetik angkanya langsung.' }; }
  return { ok: true, pesan: '' };
}

/* ---------- Angka dan teks yang diketik ---------- */
export const normal = (s: unknown) => String(s ?? '').trim().toLowerCase().replace(/^["'`]+|["'`.]+$/g, '').replace(/\s+/g, ' ');
export function bacaAngka(s: unknown): number[] { // semua tafsir wajar: 27,5 / 27.5 / 31.994 / 31,994
  const t = String(s ?? '').replace(/rp|\$|%|£|juta|rupiah|hari|poin|\s/gi, '').replace('−', '-'); if (!/^-?[\d.,]+$/.test(t)) return [];
  const c = new Set<number>();
  if (/^-?\d{1,3}([.,]\d{3})+$/.test(t)) c.add(+t.replace(/[.,]/g, ''));
  if ((t.match(/[.,]/g) || []).length <= 1) c.add(+t.replace(',', '.'));
  else { const i = Math.max(t.lastIndexOf('.'), t.lastIndexOf(',')); c.add(+(t.slice(0, i).replace(/[.,]/g, '') + '.' + t.slice(i + 1))); }
  return [...c].filter(Number.isFinite);
}
export const cocokAngka = (v: unknown, k: number, tol = .001) => bacaAngka(v).some(x => Math.abs(x - k) <= Math.max(tol * Math.abs(k), 1e-9));
export function cekIsian(j: string, q: Soal): Nilai {
  if (!j.trim()) return { ok: false, pesan: 'Isi dulu jawabannya.' };
  if (q.teks) return normal(j) === normal(q.kunci) ? { ok: true, pesan: '' } : { ok: false, jenis: 'baca', pesan: 'Belum tepat. Urutkan visualnya, lalu cek filter yang aktif.' };
  const tol = q.tol ?? .001, k = q.kunci as number;
  if (cocokAngka(j, k, tol) || (Math.abs(k) >= 1e4 && cocokAngka(j, k / 1e3, tol)) || (q.satuan?.includes('juta') && cocokAngka(j, k * 1e6, tol))) return { ok: true, pesan: '' };
  if (!bacaAngka(j).length) return { ok: false, jenis: 'satuan', pesan: 'Tulis angkanya saja, misalnya 1.250 atau 12,5.' };
  for (const [x, jenis, p] of q.salah || []) if (cocokAngka(j, x as number, tol)) return { ok: false, jenis, pesan: p };
  if (q.satuan === '%' && cocokAngka(j, k / 100, tol)) return { ok: false, jenis: 'satuan', pesan: 'Itu proporsi. Yang diminta persen, jadi kalikan 100.' };
  return { ok: false, jenis: 'pilih', pesan: 'Angkanya belum cocok. Cek filter, ringkasan (Sum, Average, Count Distinct), dan tipe kolomnya.' };
}
const rapiKetik = (s: string) => luarKutip(s.trim().toLowerCase().replace(/[“”]/g, '"'), x => x.replace(/\s+/g, '').replace(/;/g, ',').replace(/'/g, ''));
export function cekKetik(j: string, q: Soal): Nilai {
  if (!j.trim()) return { ok: false, pesan: 'Isi dulu jawabannya.' };
  const x = rapiKetik(j), a = (q.a as string[]).map(rapiKetik);
  if (a.some(k => k === x || k === x.replace(/^=/, '') || '=' + k === x)) return { ok: true, pesan: '' };
  const p = diagnosa(j.replace(/\s+/g, ''), q.salah, 'i'); if (p) return { ok: false, ...p };
  const n = (c: string) => x.split(c).length; if (n('(') !== n(')')) return { ok: false, jenis: 'syntax', pesan: 'Jumlah kurung buka dan tutupnya belum sama.' };
  return { ok: false, jenis: 'syntax', pesan: 'Belum sama dengan yang diminta. Cek nama fungsi, urutan argumen, dan nama kolomnya.' };
}
/* ---------- Pesan Python menjadi jenis kesalahan ---------- */
export function jenisPy(galat: { jenis: string } | null, pesan: string): Jenis {
  if (galat) return /Syntax|Indentation|Tab/.test(galat.jenis) ? 'syntax' : /Name|Key|Attribute|Module/.test(galat.jenis) ? 'nama' : /Type/.test(galat.jenis) ? 'satuan' : 'metode';
  if (/persen atau proporsi/.test(pesan)) return 'satuan'; if (/urut/i.test(pesan)) return 'urut'; if (/Ukurannya|Jumlah nilainya|Jumlah isinya|Label indeks|Kolomnya berbeda/.test(pesan)) return 'pilih';
  if (/variabel bernama/.test(pesan)) return 'nama'; if (/seharusnya/.test(pesan)) return 'metode'; return 'baca';
}
/* ---------- Hasil SQL ---------- */
export type Tabel = { kolom: string[]; baris: any[][] };
const kc = (v: any) => v === null || v === undefined ? '∅' : typeof v === 'number' ? (Math.abs(v) < 1e-9 ? '0' : v.toPrecision(7)) : typeof v === 'boolean' ? String(+v) : String(v);
export function cekSQL(a: Tabel, k: Tabel, urut: boolean, kode: string, salah?: Salah[]): Nilai {
  const p = () => diagnosa(kode.replace(/--.*$/gm, '').replace(/\s+/g, ' ').trim(), salah, 'i'), gagal = (jenis: Jenis, pesan: string): Nilai => ({ ok: false, ...(p() ?? { jenis, pesan }) });
  if (a.kolom.length !== k.kolom.length) return gagal('pilih', `Hasilmu punya ${a.kolom.length} kolom, seharusnya ${k.kolom.length}.`);
  // Urutan kolom boleh berbeda: cocokkan kolom menurut isinya
  const kolomKe = (t: Tabel, j: number) => t.baris.map(r => kc(r[j])).sort().join('|'); let idx = k.kolom.map((_, i) => i);
  if (a.baris.length === k.baris.length && k.kolom.length > 1) { const sisa = new Set(idx), c: number[] = []; for (const j of idx) { const t = kolomKe(k, j), i = sisa.has(j) && kolomKe(a, j) === t ? j : [...sisa].find(i => kolomKe(a, i) === t); if (i === undefined) { c.length = 0; break; } sisa.delete(i); c.push(i); } if (c.length) idx = c; }
  const A = a.baris.map(r => idx.map(i => kc(r[i])).join('|')), K = k.baris.map(r => r.map(kc).join('|'));
  if (A.length !== K.length) return gagal(A.length > K.length && / join /i.test(kode) ? 'kunci' : 'pilih', `Hasilmu ${A.length} baris, seharusnya ${K.length}. ` + (A.length > K.length ? (/ join /i.test(kode) ? 'Mungkin ada baris yang berulang setelah JOIN, atau syaratnya kurang.' : 'Ada baris yang seharusnya tidak ikut.') : 'Ada baris yang terbuang. Cek syarat di WHERE, HAVING, atau jenis JOIN.'));
  if ([...A].sort().join('\n') !== [...K].sort().join('\n')) {
    if (A.length === 1 && k.kolom.length === 1) { const x = +a.baris[0][0], y = +k.baris[0][0]; if (y && (Math.abs(x / y - 100) < .1 || Math.abs(x / y - .01) < 1e-5)) return gagal('satuan', 'Hampir. Perhatikan apakah yang diminta persen atau proporsi.'); return gagal('metode', `Hasilmu ${Number.isFinite(x) ? x.toLocaleString('id-ID') : a.baris[0][0]}, dan itu belum tepat. Baca lagi: baris mana yang dihitung, dan dengan fungsi apa?`); }
    return gagal('metode', 'Jumlah barisnya sudah benar, tetapi isinya belum. Cek rumus dan kolom yang ditampilkan.');
  }
  if (urut && A.join('\n') !== K.join('\n')) return gagal('urut', 'Isinya benar, tetapi urutannya belum. Cek `ORDER BY` dan arahnya.');
  return { ok: true, pesan: '' };
}
export function jenisSQL(p: string): { jenis: Jenis; pesan: string } {
  if (/Parser|syntax error/i.test(p)) return { jenis: 'syntax', pesan: 'Penulisannya belum bisa dibaca. Cek koma, kurung, dan urutan SELECT, FROM, WHERE, GROUP BY, ORDER BY.' };
  if (/must appear in the GROUP BY/i.test(p)) return { jenis: 'metode', pesan: 'Kolom di SELECT yang tidak diringkas harus ikut ditulis di GROUP BY.' };
  if (/aggregates? (functions? )?.*WHERE|WHERE clause cannot contain agg/i.test(p)) return { jenis: 'metode', pesan: 'Syarat pada hasil hitungan ditulis di HAVING, bukan WHERE.' };
  if (/WHERE clause cannot contain window/i.test(p)) return { jenis: 'metode', pesan: 'Window function tidak bisa di WHERE. Bungkus dengan CTE, atau pakai QUALIFY.' };
  if (/Ambiguous/i.test(p)) return { jenis: 'nama', pesan: 'Kolom itu ada di lebih dari satu tabel. Tulis nama tabelnya, misalnya `p.id_produk`.' };
  if (/Binder|Catalog|not found|does not exist/i.test(p)) return { jenis: 'nama', pesan: 'Nama kolom, tabel, atau fungsinya tidak ditemukan. Ingat, teks memakai kutip tunggal.' };
  if (/Conversion|cast/i.test(p)) return { jenis: 'satuan', pesan: 'Jenis datanya tidak cocok, misalnya teks dibandingkan dengan angka.' };
  return { jenis: 'syntax', pesan: 'Kuerinya belum bisa dijalankan.' };
}
