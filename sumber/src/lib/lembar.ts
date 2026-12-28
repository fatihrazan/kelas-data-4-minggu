// Mesin rumus kecil bergaya Excel. Menerima pemisah argumen koma maupun titik koma.
export type Nilai = number | string | boolean | null | Galat | Tanggal;
export class Galat { constructor(public kode: string) {} }
export class Tanggal { constructor(public n: number) {} } // nomor seri Excel
export type Isi = Record<string, string>; // alamat -> teks mentah
type T = { j: 'n' | 's' | 'ref' | 'rng' | 'id' | 'op' | '(' | ')' | ','; v: string };
type N = { j: 'n'; v: number } | { j: 's'; v: string } | { j: 'ref'; v: string } | { j: 'rng'; a: string; b: string } | { j: 'fn'; v: string; a: N[] } | { j: 'bin'; v: string; a: N; b: N } | { j: 'neg'; a: N } | { j: 'pct'; a: N } | { j: 'nama'; v: string } | { j: 'kosong' };

export const kolKe = (s: string) => [...s].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
export const keKol = (n: number): string => (n > 26 ? keKol(Math.floor((n - 1) / 26)) : '') + String.fromCharCode(65 + ((n - 1) % 26));
export const pecah = (a: string): [number, number] => { const m = a.replace(/\$/g, '').match(/^([A-Z]+)(\d+)$/)!; return [kolKe(m[1]), +m[2]]; };
export function rentang(s: string): string[] {
  const [a, b = a] = s.replace(/\$/g, '').split(':'), [c1, r1] = pecah(a), [c2, r2] = pecah(b), o: string[] = [];
  for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) o.push(keKol(c) + r);
  return o;
}
const HARI0 = Date.UTC(1899, 11, 30);
export const seri = (y: number, m: number, d: number) => Math.round((Date.UTC(y, m - 1, d) - HARI0) / 864e5);
const tgl = (n: number) => new Date(HARI0 + Math.floor(n) * 864e5);

function token(s: string): T[] {
  const o: T[] = []; let i = 0;
  const re = /\s+|"((?:[^"]|"")*)"|(\$?[A-Za-z]{1,2}\$?\d+)(?::(\$?[A-Za-z]{1,2}\$?\d+))?(?![A-Za-z(])|([A-Za-z_.][\w.]*)|(\d+(?:\.\d+)?|\.\d+)|(<=|>=|<>|[-+*\/^&=<>%])|([(),;])/y;
  while (i < s.length) {
    re.lastIndex = i; const m = re.exec(s);
    if (!m) throw new SyntaxError(s[i] === '"' ? 'Tanda kutipnya belum ditutup.' : `Tanda \`${s[i]}\` tidak dikenali di dalam rumus.`);
    i = re.lastIndex;
    if (m[1] !== undefined) o.push({ j: 's', v: m[1].replace(/""/g, '"') });
    else if (m[2]) o.push(m[3] ? { j: 'rng', v: (m[2] + ':' + m[3]).toUpperCase() } : { j: 'ref', v: m[2].toUpperCase() });
    else if (m[4]) o.push({ j: 'id', v: m[4].toUpperCase() });
    else if (m[5]) o.push({ j: 'n', v: m[5] });
    else if (m[6]) o.push({ j: 'op', v: m[6] });
    else if (m[7]) o.push({ j: (m[7] === ';' ? ',' : m[7]) as T['j'], v: m[7] });
  }
  return o;
}
function urai(s: string): N {
  const t = token(s); let i = 0;
  const op = (...v: string[]) => t[i]?.j === 'op' && v.includes(t[i].v) ? t[i++].v : null;
  const tk = (sub: () => N, ...v: string[]) => () => { let a = sub(); for (let o; (o = op(...v));) a = { j: 'bin', v: o, a, b: sub() }; return a; };
  const atom = (): N => {
    const x = t[i++];
    if (!x) throw new SyntaxError('Rumusnya belum selesai.');
    if (x.j === 'n') return { j: 'n', v: +x.v };
    if (x.j === 's') return { j: 's', v: x.v };
    if (x.j === 'ref') return { j: 'ref', v: x.v };
    if (x.j === 'rng') { const [a, b] = x.v.split(':'); return { j: 'rng', a, b }; }
    if (x.j === '(') { const e = banding(); if (t[i++]?.j !== ')') throw new SyntaxError('Kurungnya belum ditutup.'); return e; }
    if (x.j === 'id') {
      if (t[i]?.j !== '(') return { j: 'nama', v: x.v };
      i++; const a: N[] = [];
      if (t[i]?.j === ')') { i++; return { j: 'fn', v: x.v, a }; }
      for (;;) {
        a.push(t[i]?.j === ',' || t[i]?.j === ')' ? { j: 'kosong' } : banding());
        const y = t[i++]; if (y?.j === ')') break;
        if (y?.j !== ',') throw new SyntaxError(y ? 'Pisahkan tiap argumen dengan koma atau titik koma.' : 'Kurungnya belum ditutup.');
      }
      return { j: 'fn', v: x.v, a };
    }
    throw new SyntaxError(`Tanda \`${x.v}\` tidak pada tempatnya.`);
  };
  const persen = (): N => { let a = atom(); while (op('%')) a = { j: 'pct', a }; return a; };
  const neg = (): N => op('-') ? { j: 'neg', a: neg() } : op('+') ? neg() : persen();
  const pangkat = tk(neg, '^'), kali = tk(pangkat, '*', '/'), tambah = tk(kali, '+', '-'), gabung = tk(tambah, '&'), banding: () => N = tk(gabung, '=', '<>', '<', '>', '<=', '>=');
  const e = banding(); if (i < t.length) throw new SyntaxError(t[i].j === ')' ? 'Ada kurung tutup yang berlebih.' : `Bagian \`${t[i].v}\` tidak bisa dibaca. Mungkin ada tanda yang kurang.`);
  return e;
}
const cache = new Map<string, N | SyntaxError>();
function pohon(s: string) { let p = cache.get(s); if (!p) { try { p = urai(s); } catch (e) { p = e as SyntaxError; } cache.set(s, p); } return p; }
export function galatTulis(s: string): string | null { if (!s.startsWith('=')) return null; const p = pohon(s.slice(1)); return p instanceof SyntaxError ? p.message : null; }

/** Geser alamat relatif, seperti saat rumus disalin. */
export function geser(f: string, dk: number, db: number): string {
  if (!f.startsWith('=')) return f;
  return f.replace(/"(?:[^"]|"")*"|(\$?)([A-Za-z]{1,2})(\$?)(\d+)(?![\w(])/g, (m, a, k, b, r, i: number) => {
    if (!k || /[A-Za-z_]/.test(f[i - 1] || '')) return m;
    const kk = a ? k.toUpperCase() : keKol(Math.max(1, kolKe(k.toUpperCase()) + dk)), rr = b ? r : Math.max(1, +r + db);
    return `${a}${kk}${b}${rr}`;
  });
}
const angka = (v: Nilai): number | Galat => {
  if (v instanceof Galat) return v; if (v instanceof Tanggal) return v.n; if (v === null || v === '') return v === '' ? new Galat('#VALUE!') : 0;
  if (typeof v === 'number') return v; if (typeof v === 'boolean') return +v;
  const x = +v.trim(); return v.trim() !== '' && Number.isFinite(x) ? x : new Galat('#VALUE!');
};
export const teks = (v: Nilai): string => v === null ? '' : v instanceof Galat ? v.kode : v instanceof Tanggal ? iso(v.n) : typeof v === 'boolean' ? (v ? 'TRUE' : 'FALSE') : typeof v === 'number' ? String(+v.toPrecision(12)) : v;
export const iso = (n: number) => tgl(n).toISOString().slice(0, 10);
const polos = (v: Nilai) => v instanceof Tanggal ? v.n : v;
function cocok(v: Nilai, k: Nilai): boolean {
  k = polos(k); v = polos(v); if (v instanceof Galat) return false;
  let op = '=', x: Nilai = k;
  if (typeof k === 'string') { const m = k.match(/^(<=|>=|<>|=|<|>)([\s\S]*)$/); if (m) { op = m[1]; x = m[2]; } const s = String(x).trim(); if (s !== '' && Number.isFinite(+s)) x = +s; else { const d = s.match(/^(\d{4})-(\d\d)-(\d\d)$/); if (d) x = seri(+d[1], +d[2], +d[3]); } }
  if (typeof x === 'number') { if (typeof v !== 'number') return op === '<>'; return op === '=' ? v === x : op === '<>' ? v !== x : op === '<' ? v < x : op === '>' ? v > x : op === '<=' ? v <= x : v >= x; }
  const a = teks(v).toLowerCase(), b = teks(x).toLowerCase();
  if (op === '=' || op === '<>') { const r = /[*?]/.test(b) ? new RegExp('^' + b.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$').test(a) : a === b; return op === '=' ? r : !r; }
  return op === '<' ? a < b : op === '>' ? a > b : op === '<=' ? a <= b : a >= b;
}
const samaCari = (a: Nilai, b: Nilai) => { a = polos(a); b = polos(b); return typeof a === 'string' && typeof b === 'string' ? a.toLowerCase() === b.toLowerCase() : a === b; };

export class Lembar {
  private memo = new Map<string, Nilai>(); private jalan = new Set<string>();
  constructor(public isi: Isi) {}
  nilai(a: string): Nilai {
    if (this.memo.has(a)) return this.memo.get(a)!;
    if (this.jalan.has(a)) return new Galat('#REF!');
    this.jalan.add(a); const v = this.hitungSel(this.isi[a]); this.jalan.delete(a); this.memo.set(a, v); return v;
  }
  private hitungSel(s?: string): Nilai {
    if (s === undefined || s === '') return null;
    if (s.startsWith('=')) return this.rumus(s);
    if (s.startsWith("'")) return s.slice(1);
    const d = s.match(/^(\d{4})-(\d\d)-(\d\d)$/); if (d) return new Tanggal(seri(+d[1], +d[2], +d[3]));
    const t = s.trim(); if (t !== '' && Number.isFinite(+t)) return +t; if (/^-?\d+,\d+$/.test(t)) return +t.replace(',', '.');
    if (/^true$/i.test(t)) return true; if (/^false$/i.test(t)) return false; return s;
  }
  rumus(s: string): Nilai { const p = pohon(s.slice(1)); if (p instanceof SyntaxError) return new Galat('#ERROR!'); const v = this.ev(p); return Array.isArray(v) ? (v.length === 1 ? v[0][0] : new Galat('#VALUE!')) : v; }
  private ev(n: N): Nilai | Nilai[][] {
    switch (n.j) {
      case 'n': return n.v; case 's': return n.v; case 'kosong': return null;
      case 'ref': return this.nilai(n.v.replace(/\$/g, ''));
      case 'rng': return this.kotak(n.a, n.b);
      case 'nama': return n.v === 'TRUE' ? true : n.v === 'FALSE' ? false : new Galat('#NAME?');
      case 'neg': { const a = this.a1(n.a); return a instanceof Galat ? a : -a; }
      case 'pct': { const a = this.a1(n.a); return a instanceof Galat ? a : a / 100; }
      case 'bin': return this.dua(n.v, n.a, n.b);
      case 'fn': return this.fn(n.v, n.a);
    }
  }
  private kotak(a: string, b: string): Nilai[][] { const [c1, r1] = pecah(a), [c2, r2] = pecah(b), o: Nilai[][] = []; for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) { const x: Nilai[] = []; for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) x.push(this.nilai(keKol(c) + r)); o.push(x); } return o; }
  private satu(n: N): Nilai { const v = this.ev(n); return Array.isArray(v) ? (v.length === 1 && v[0].length === 1 ? v[0][0] : new Galat('#VALUE!')) : v; }
  private a1(n: N) { return angka(this.satu(n)); }
  private dua(op: string, na: N, nb: N): Nilai | Nilai[][] {
    const x = this.ev(na), y = this.ev(nb);
    if (Array.isArray(x) || Array.isArray(y)) { // hitungan per elemen, untuk SUMPRODUCT
      const m = (Array.isArray(x) ? x : y) as Nilai[][];
      return m.map((r, i) => r.map((_, j) => this.bin(op, Array.isArray(x) ? x[i]?.[j] ?? null : x, Array.isArray(y) ? y[i]?.[j] ?? null : y)));
    }
    return this.bin(op, x, y);
  }
  private bin(op: string, x: Nilai, y: Nilai): Nilai {
    if (x instanceof Galat) return x; if (y instanceof Galat) return y;
    if (op === '&') return teks(x) + teks(y);
    if (/[=<>]/.test(op)) {
      let a = polos(x), b = polos(y); if (a === null) a = typeof b === 'string' ? '' : 0; if (b === null) b = typeof a === 'string' ? '' : 0;
      const w = (v: Nilai) => typeof v === 'number' ? 0 : typeof v === 'string' ? 1 : 2;
      const c = w(a) !== w(b) ? w(a) - w(b) : typeof a === 'string' ? (a.toLowerCase() < (b as string).toLowerCase() ? -1 : a.toLowerCase() > (b as string).toLowerCase() ? 1 : 0) : +(a as number) - +(b as number);
      return op === '=' ? c === 0 : op === '<>' ? c !== 0 : op === '<' ? c < 0 : op === '>' ? c > 0 : op === '<=' ? c <= 0 : c >= 0;
    }
    const a = angka(x), b = angka(y); if (a instanceof Galat) return a; if (b instanceof Galat) return b;
    const h = op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : op === '^' ? a ** b : b === 0 ? new Galat('#DIV/0!') : a / b;
    if (typeof h === 'number' && (op === '+' || op === '-') && (x instanceof Tanggal) !== (y instanceof Tanggal)) return new Tanggal(h);
    return h;
  }
  private fn(f: string, a: N[]): Nilai {
    const G = (k: string) => new Galat(k), s = (i: number): Nilai => a[i] ? this.satu(a[i]) : null;
    const arr = (i: number): Nilai[][] => { const v = a[i] ? this.ev(a[i]) : null; return Array.isArray(v) ? v : [[v]]; };
    const datar = (i: number) => arr(i).flat();
    let err: Galat | null = null;
    const num = (i: number, d?: number): number => { if (!a[i] && d !== undefined) return d; const v = angka(s(i)); if (v instanceof Galat) { err ??= v; return NaN; } return v; };
    const str = (i: number): string => { const v = s(i); if (v instanceof Galat) { err ??= v; return ''; } return teks(v); };
    const semua = (): number[] => { const o: number[] = []; a.forEach((x) => { const v = this.ev(x); if (Array.isArray(v)) v.flat().forEach(z => { if (z instanceof Galat) err ??= z; const p = polos(z); if (typeof p === 'number') o.push(p); }); else { const z = angka(v); if (z instanceof Galat) err ??= z; else if (v !== null) o.push(z); } }); return o; };
    const syarat = (dari: number, n: number): boolean[] | Galat => { const ok = Array(n).fill(true) as boolean[]; for (let i = dari; i < a.length; i += 2) { const r = datar(i), k = s(i + 1); if (k instanceof Galat) return k; if (r.length !== n || !a[i + 1]) return G('#VALUE!'); r.forEach((v, j) => { if (!cocok(v, k)) ok[j] = false; }); } return ok; };
    const jumlah = (x: number[]) => x.reduce((p, q) => p + q, 0);
    const k = (min: number, max = min) => a.length < min || a.length > max;
    const hasil = ((): Nilai => {
      switch (f) {
        case 'SUM': return jumlah(semua());
        case 'AVERAGE': { const x = semua(); return x.length ? jumlah(x) / x.length : G('#DIV/0!'); }
        case 'MIN': { const x = semua(); return x.length ? Math.min(...x) : 0; }
        case 'MAX': { const x = semua(); return x.length ? Math.max(...x) : 0; }
        case 'MEDIAN': { const x = semua().sort((p, q) => p - q), m = x.length >> 1; return !x.length ? G('#NUM!') : x.length % 2 ? x[m] : (x[m - 1] + x[m]) / 2; }
        case 'LARGE': case 'SMALL': { const x = datar(0).map(polos).filter((v): v is number => typeof v === 'number').sort((p, q) => f === 'LARGE' ? q - p : p - q), i = num(1); return x[i - 1] ?? G('#NUM!'); }
        case 'COUNT': return a.flatMap((_, i) => datar(i)).filter(v => typeof polos(v) === 'number').length;
        case 'COUNTA': return a.flatMap((_, i) => datar(i)).filter(v => v !== null).length;
        case 'COUNTBLANK': return datar(0).filter(v => v === null || v === '').length;
        case 'UNIQUE': return G('#VALUE!');
        case 'COUNTIF': if (k(2)) return G('#N/A'); // lanjut
        case 'COUNTIFS': { if (a.length < 2) return G('#N/A'); const o = syarat(0, datar(0).length); return o instanceof Galat ? o : o.filter(Boolean).length; }
        case 'SUMIF': case 'AVERAGEIF': { if (k(2, 3)) return G('#N/A'); const r = datar(0), y = a[2] ? datar(2) : r, kr = s(1); const p = r.map((v, i) => cocok(v, kr) ? polos(y[i] ?? null) : null).filter((v): v is number => typeof v === 'number'); return f === 'SUMIF' ? jumlah(p) : p.length ? jumlah(p) / p.length : G('#DIV/0!'); }
        case 'SUMIFS': case 'AVERAGEIFS': case 'MINIFS': case 'MAXIFS': {
          if (a.length < 3) return G('#N/A'); const y = datar(0), o = syarat(1, y.length); if (o instanceof Galat) return o;
          const p = y.filter((_, i) => o[i]).map(polos).filter((v): v is number => typeof v === 'number');
          return f === 'SUMIFS' ? jumlah(p) : f === 'AVERAGEIFS' ? (p.length ? jumlah(p) / p.length : G('#DIV/0!')) : p.length ? (f === 'MINIFS' ? Math.min(...p) : Math.max(...p)) : 0;
        }
        case 'SUMPRODUCT': { const m = a.map((_, i) => datar(i)); if (m.some(x => x.length !== m[0].length)) return G('#VALUE!'); let t = 0; for (let i = 0; i < m[0].length; i++) { let p = 1; for (const x of m) { const v = polos(x[i]); if (v instanceof Galat) return v; p *= typeof v === 'number' ? v : typeof v === 'boolean' && m.length === 1 ? +v : 0; } t += p; } return t; }
        case 'IF': { const c = s(0); if (c instanceof Galat) return c; const b = typeof c === 'string' ? null : !!polos(c); if (b === null) return G('#VALUE!'); return b ? (a[1] ? s(1) : true) : a[2] ? s(2) : false; }
        case 'IFS': for (let i = 0; i < a.length; i += 2) { const c = s(i); if (c instanceof Galat) return c; if (c) return s(i + 1); } return G('#N/A');
        case 'IFERROR': { const v = s(0); return v instanceof Galat ? s(1) : v; }
        case 'IFNA': { const v = s(0); return v instanceof Galat && v.kode === '#N/A' ? s(1) : v; }
        case 'AND': case 'OR': { const x = a.flatMap((_, i) => datar(i)).filter(v => v !== null); const e = x.find(v => v instanceof Galat); if (e) return e; if (x.some(v => typeof v === 'string')) return G('#VALUE!'); return f === 'AND' ? x.every(v => !!polos(v)) : x.some(v => !!polos(v)); }
        case 'NOT': { const v = s(0); return v instanceof Galat ? v : !polos(v); }
        case 'ISBLANK': return s(0) === null;
        case 'ISNUMBER': return typeof polos(s(0)) === 'number';
        case 'ISERROR': return s(0) instanceof Galat;
        case 'ISNA': { const v = s(0); return v instanceof Galat && v.kode === '#N/A'; }
        case 'ROUND': case 'ROUNDUP': case 'ROUNDDOWN': { const x = num(0), d = 10 ** num(1, 0), z = Math.abs(x) * d; const h = f === 'ROUND' ? Math.round(z + 1e-9) : f === 'ROUNDUP' ? Math.ceil(z - 1e-9) : Math.floor(z + 1e-9); return Math.sign(x) * h / d; }
        case 'MROUND': { const x = num(0), m = num(1); return m ? Math.round(x / m) * m : 0; }
        case 'INT': return Math.floor(num(0)); case 'ABS': return Math.abs(num(0)); case 'SQRT': { const x = num(0); return x < 0 ? G('#NUM!') : Math.sqrt(x); }
        case 'MOD': { const x = num(0), y = num(1); return y ? x - y * Math.floor(x / y) : G('#DIV/0!'); }
        case 'STDEV': case 'STDEV.S': { const x = semua(), m = jumlah(x) / x.length; return x.length > 1 ? Math.sqrt(jumlah(x.map(v => (v - m) ** 2)) / (x.length - 1)) : G('#DIV/0!'); }
        case 'RANK': case 'RANK.EQ': { const x = num(0), y = datar(1).map(polos).filter((v): v is number => typeof v === 'number'), naik = num(2, 0); return y.includes(x) ? 1 + y.filter(v => naik ? v < x : v > x).length : G('#N/A'); }
        case 'XLOOKUP': { if (k(3, 6)) return G('#N/A'); const c = s(0); if (c instanceof Galat) return c; const r = datar(1), h = datar(2); if (r.length !== h.length) return G('#VALUE!'); const i = r.findIndex(v => samaCari(v, c)); return i < 0 ? (a[3] ? s(3) : G('#N/A')) : h[i]; }
        case 'VLOOKUP': case 'HLOOKUP': {
          if (k(3, 4)) return G('#N/A'); const c = s(0); if (c instanceof Galat) return c; let m = arr(1); if (f === 'HLOOKUP') m = m[0].map((_, j) => m.map(r => r[j])); const n = num(2), dekat = a[3] ? !!polos(s(3)) : true;
          if (n < 1) return G('#VALUE!'); if (n > m[0].length) return G('#REF!');
          if (!dekat) { const r = m.find(r => samaCari(r[0], c)); return r ? r[n - 1] : G('#N/A'); }
          let ada: Nilai[] | null = null; const cc = polos(c); for (const r of m) { const v = polos(r[0]); if (typeof v === typeof cc && v !== null && cc !== null && (typeof v === 'string' ? v.toLowerCase() <= (cc as string).toLowerCase() : v <= cc)) ada = r; else break; } return ada ? ada[n - 1] : G('#N/A');
        }
        case 'MATCH': { const c = s(0), r = datar(1), j = num(2, 1); if (c instanceof Galat) return c; if (j === 0) { const i = r.findIndex(v => samaCari(v, c)); return i < 0 ? G('#N/A') : i + 1; } let h = 0; r.forEach((v, i) => { const p = polos(v), q = polos(c); if (typeof p === typeof q && p !== null && q !== null && (j > 0 ? p <= q : p >= q)) h = i + 1; }); return h || G('#N/A'); }
        case 'INDEX': { const m = arr(0); let r = num(1), c = num(2, 0); if (m.length === 1 && a.length === 2) { c = r; r = 1; } const v = m[(r || 1) - 1]?.[(c || 1) - 1]; return v === undefined ? G('#REF!') : v; }
        case 'TRIM': return str(0).trim().replace(/ +/g, ' ');
        case 'UPPER': return str(0).toUpperCase(); case 'LOWER': return str(0).toLowerCase();
        case 'PROPER': return str(0).toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu, (_, p, q) => p + q.toUpperCase());
        case 'LEFT': return str(0).slice(0, num(1, 1)); case 'RIGHT': { const n = num(1, 1); return n ? str(0).slice(-n) : ''; }
        case 'MID': return str(0).substr(num(1) - 1, num(2)); case 'LEN': return str(0).length;
        case 'SUBSTITUTE': { const x = str(0), l = str(1), b = str(2); if (!l) return x; if (!a[3]) return x.split(l).join(b); let n = 0; const ke = num(3); return x.split(l).reduce((p, q, i) => i === 0 ? q : p + (++n === ke ? b : l) + q, ''); }
        case 'FIND': case 'SEARCH': { const q = str(0), x = str(1), i = f === 'FIND' ? x.indexOf(q, num(2, 1) - 1) : x.toLowerCase().indexOf(q.toLowerCase(), num(2, 1) - 1); return i < 0 ? G('#VALUE!') : i + 1; }
        case 'VALUE': { const x = str(0).trim(); return x !== '' && Number.isFinite(+x) ? +x : G('#VALUE!'); }
        case 'CONCAT': case 'CONCATENATE': { const x = a.flatMap((_, i) => datar(i)); const e = x.find(v => v instanceof Galat); return e ?? x.map(teks).join(''); }
        case 'TEXTJOIN': { const d = str(0), l = !!polos(s(1)); return a.slice(2).flatMap((_, i) => datar(i + 2)).map(teks).filter(v => !l || v !== '').join(d); }
        case 'TEXT': { const x = num(0), p = str(1).toLowerCase(); if (/y|d|m/.test(p)) { const d = tgl(x), H = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], B = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'], P = (n: number) => String(n).padStart(2, '0'); return p.replace(/yyyy|yy|mmmm|mmm|mm|m|dddd|ddd|dd|d/g, z => ({ yyyy: d.getUTCFullYear() + '', yy: P(d.getUTCFullYear() % 100), mmmm: B[d.getUTCMonth()], mmm: B[d.getUTCMonth()].slice(0, 3), mm: P(d.getUTCMonth() + 1), m: d.getUTCMonth() + 1 + '', dddd: H[d.getUTCDay()], ddd: H[d.getUTCDay()].slice(0, 3), dd: P(d.getUTCDate()), d: d.getUTCDate() + '' }[z] || z)); } const ps = p.includes('%'), des = (p.match(/\.(0+)/)?.[1] || '').length; return (ps ? x * 100 : x).toLocaleString(p.includes(',') ? 'en-US' : 'en-US', { minimumFractionDigits: des, maximumFractionDigits: des, useGrouping: p.includes(',') }) + (ps ? '%' : ''); }
        case 'DATE': return new Tanggal(seri(num(0), num(1), num(2)));
        case 'YEAR': return tgl(num(0)).getUTCFullYear(); case 'MONTH': return tgl(num(0)).getUTCMonth() + 1; case 'DAY': return tgl(num(0)).getUTCDate();
        case 'WEEKDAY': { const h = tgl(num(0)).getUTCDay(), j = num(1, 1); return j === 2 ? (h || 7) : j === 3 ? (h + 6) % 7 : h + 1; }
        case 'DATEVALUE': { const d = str(0).match(/^(\d{4})-(\d\d)-(\d\d)$/); return d ? seri(+d[1], +d[2], +d[3]) : G('#VALUE!'); }
        default: return G('#NAME?');
      }
    })();
    return err ?? (typeof hasil === 'number' && Number.isNaN(hasil) ? G('#VALUE!') : hasil);
  }
}
export const samaNilai = (a: Nilai, b: Nilai) => {
  if (a instanceof Galat || b instanceof Galat) return a instanceof Galat && b instanceof Galat && a.kode === b.kode;
  const x = polos(a), y = polos(b); if (typeof x === 'number' && typeof y === 'number') return Math.abs(x - y) <= Math.max(1e-9, 1e-6 * Math.abs(y)); return x === y;
};

/** Data lain dengan bentuk sama, untuk membedakan rumus dari angka yang diketik. */
export function acak(isi: Isi, benih = 7): Isi {
  const o = { ...isi }, baris = Array.from({ length: 40 }, (_, i) => i + 2);
  let s = benih; const r = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const urut = baris.map(b => [r(), b] as const).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  baris.forEach((b, i) => { const d = urut[Math.floor(i * .6)]; for (const k of 'BDEFHI') if (isi[k + d] !== undefined) o[k + b] = isi[k + d]; if (isi['H' + d] !== undefined) o['H' + b] = String(+isi['H' + d] + 500 * Math.floor(r() * 9)); if (isi['B' + d]) o['B' + b] = iso(seri(+isi['B' + d].slice(0, 4), +isi['B' + d].slice(5, 7), +isi['B' + d].slice(8, 10)) + Math.floor(r() * 80)); if (isi['G' + b] !== undefined) o['G' + b] = String(1 + Math.floor(r() * 5)); if (isi['C' + b] !== undefined) o['C' + b] = String(7 + Math.floor(r() * 15)); });
  for (let b = 2; b < 8; b++) for (const k of 'LM') if (isi[k + b] && !isi[k + b].startsWith('=')) o[k + b] = String(+isi[k + b] + 500 * b);
  if (isi.P1) o.P1 = '  kALIURANG   '; if (isi.P3 === 'Rp24.500') o.P3 = 'Rp31.250';
  return o;
}
export function isiBaku(isi: Isi, x?: Record<string, string>): Isi {
  if (!x) return isi; const o = { ...isi };
  for (const [t, f] of Object.entries(x)) { const s = rentang(t), [k0, b0] = pecah(s[0]); for (const a of s) { const [k, b] = pecah(a); o[a] = geser(f, k - k0, b - b0); } }
  return o;
}
