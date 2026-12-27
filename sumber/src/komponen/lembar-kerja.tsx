'use client';
import { useEffect, useMemo, useRef, useState } from 'react'; import { ArrowDownToLine } from 'lucide-react'; import { Lembar, Galat, Tanggal, geser, keKol, pecah, rentang, teks, type Isi } from '@/lib/lembar'; import { cn } from '@/lib/dasar'; import { Tombol } from './ui';
const NK = 16, NB = 41;
const tampil = (v: any) => typeof v === 'number' ? v.toLocaleString('id-ID', { maximumFractionDigits: 4, useGrouping: Math.abs(v) >= 1e4 }) : teks(v);
export function LembarKerja({ dasar, siswa, ubah, target, label }: { dasar: Isi; siswa: Isi; ubah: (s: Isi) => void; target: string; label: string }) {
  const T = useMemo(() => rentang(target), [target]), [aktif, setAktif] = useState(T[0]), isi = useMemo(() => ({ ...dasar, ...siswa }), [dasar, siswa]), [buf, setBuf] = useState<string | null>(null), bar = useRef<HTMLInputElement>(null), kotak = useRef<HTMLDivElement>(null), klip = useRef<{ a: string; f: string } | null>(null);
  const L = useMemo(() => new Lembar(isi), [isi]), kunci = (a: string) => dasar[a] !== undefined && siswa[a] === undefined && !T.includes(a), teksBar = buf ?? isi[aktif] ?? '';
  const taruh = (x: Isi) => { const o = { ...siswa }; for (const [a, f] of Object.entries(x)) o[a] = f; ubah(o); /* sel kosong disimpan sebagai '' supaya penghapusan ikut tersinkron */ };
  const simpan = () => { if (buf !== null && !kunci(aktif) && buf !== (isi[aktif] ?? '')) taruh({ [aktif]: buf.trim() === '' ? '' : buf }); setBuf(null); };
  const gulir = (a: string, awal = false) => { const w = kotak.current, e = w?.querySelector<HTMLElement>(`[data-a="${a}"]`); if (!w || !e) return; const kiri = e.offsetLeft - 44, atas = e.offsetTop - 34; if (awal) { w.scrollLeft = Math.max(0, kiri - w.clientWidth / 2); return; } if (kiri < w.scrollLeft) w.scrollLeft = kiri; else if (kiri + e.offsetWidth + 44 > w.scrollLeft + w.clientWidth) w.scrollLeft = kiri + e.offsetWidth + 44 - w.clientWidth; if (atas < w.scrollTop) w.scrollTop = atas; else if (atas + e.offsetHeight + 34 > w.scrollTop + w.clientHeight) w.scrollTop = atas + e.offsetHeight + 34 - w.clientHeight; };
  useEffect(() => { gulir(T[0], true); }, [T]);
  const ke = (a: string) => { simpan(); setAktif(a); requestAnimationFrame(() => gulir(a)); };
  const pindah = (dk: number, db: number) => { const [k, b] = pecah(aktif); ke(keKol(Math.min(NK, Math.max(1, k + dk))) + Math.min(NB, Math.max(1, b + db))); };
  const klik = (a: string, e: React.PointerEvent) => {
    if (buf !== null && buf.startsWith('=') && /[=(,;+\-*/&<>:^]$/.test(buf.trimEnd()) && a !== aktif) { e.preventDefault(); setBuf(buf + a); return; } // ketuk sel untuk memasukkan alamatnya
    ke(a);
  };
  const [ak, ab] = pecah(aktif), akhir = T.length > 1 && pecah(T[0])[0] === ak ? pecah(T.at(-1)!)[1] : NB, bisaIsi = ab < akhir && !kunci(aktif) && !!(buf ?? isi[aktif]) && dasar[keKol(ak) + (ab + 1)] === undefined;
  const isiBawah = () => { const f = (buf ?? isi[aktif]).trim(), o: Isi = {}; for (let b = ab; b <= akhir; b++) o[keKol(ak) + b] = geser(f, 0, b - ab); taruh(o); setBuf(null); };
  const tombol = (e: React.KeyboardEvent) => {
    const m = e.ctrlKey || e.metaKey, P: Record<string, [number, number]> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
    if (P[e.key]) { e.preventDefault(); pindah(...P[e.key]); } else if (m && e.key === 'd') { e.preventDefault(); if (bisaIsi) isiBawah(); }
    else if (m && e.key === 'c') klip.current = { a: aktif, f: isi[aktif] ?? '' }; else if (m && e.key === 'v' && klip.current && !kunci(aktif)) { const [k, b] = pecah(klip.current.a); taruh({ [aktif]: geser(klip.current.f, ak - k, ab - b) }); }
    else if (e.key === 'Enter' || e.key === 'F2') { e.preventDefault(); bar.current?.focus(); } else if ((e.key === 'Delete' || e.key === 'Backspace') && !kunci(aktif)) taruh({ [aktif]: '' });
    else if (e.key.length === 1 && !m && !kunci(aktif)) { e.preventDefault(); setBuf(e.key); bar.current?.focus(); }
  };
  return <div><div className="mb-2 flex items-stretch gap-2"><span className="grid min-w-14 place-items-center rounded-xl bg-lav px-2 font-mono text-sm font-semibold text-tinta">{aktif}</span>
    <input ref={bar} className="bidang min-w-0 flex-1 font-mono !text-[15px]" aria-label={`Isi sel ${aktif}. ${label}`} value={teksBar} readOnly={kunci(aktif)} placeholder="Ketik rumus, diawali =" autoCapitalize="off" autoCorrect="off" spellCheck={false} onChange={e => setBuf(e.target.value)} onBlur={() => simpan()} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); simpan(); pindah(0, 1); kotak.current?.focus({ preventScroll: true }); } else if (e.key === 'Escape') { setBuf(null); kotak.current?.focus({ preventScroll: true }); } }} />
    <Tombol disabled={!bisaIsi} onPointerDown={e => e.preventDefault()} onClick={isiBawah}><ArrowDownToLine size={17} aria-hidden /><span className="max-sm:sr-only">Isi ke bawah</span></Tombol></div>
    <div ref={kotak} tabIndex={0} role="grid" aria-label={label} onKeyDown={tombol} className="relative h-[21rem] overflow-auto rounded-xl border border-garis bg-[#f7f7ff] text-[13.5px] text-tinta select-none">
      <table className="border-separate border-spacing-0 tabular-nums"><thead><tr><th className="sticky top-0 left-0 z-20 h-8 w-11 min-w-11 border-r border-b border-[#c9cbe8] bg-[#dfe0fb]" />{Array.from({ length: NK }, (_, j) => <th key={j} className={cn('sticky top-0 z-10 h-8 min-w-16 border-r border-b border-[#c9cbe8] bg-[#dfe0fb] px-2 font-semibold', j + 1 === ak && 'bg-[#bdbfff]')}>{keKol(j + 1)}</th>)}</tr></thead>
        <tbody>{Array.from({ length: NB }, (_, i) => <tr key={i}><th className={cn('sticky left-0 z-10 h-8 border-r border-b border-[#c9cbe8] bg-[#dfe0fb] text-center font-medium', i + 1 === ab && 'bg-[#bdbfff]')}>{i + 1}</th>{Array.from({ length: NK }, (_, j) => { const a = keKol(j + 1) + (i + 1), v = L.nilai(a), jd = i === 0 && dasar[a]; return <td key={a} data-a={a} role="gridcell" aria-selected={a === aktif} onPointerDown={e => klik(a, e)} className={cn('h-8 max-w-56 truncate border-r border-b border-[#dcddf3] px-2 whitespace-nowrap', typeof v === 'number' && 'text-right', T.includes(a) && 'bg-[#fff0c9]', jd && 'bg-[#ececff] font-semibold', v instanceof Galat && 'text-[#b3123b]', a === aktif && 'outline-[2.5px] -outline-offset-2 outline-[#e0366a]')}>{v instanceof Tanggal ? teks(v) : tampil(v)}</td>; })}</tr>)}</tbody></table>
    </div><p className="mt-1.5 text-sm text-redup">Sel kuning adalah tempat jawabanmu. Saat menulis rumus, ketuk sel lain untuk memasukkan alamatnya.</p></div>;
}
