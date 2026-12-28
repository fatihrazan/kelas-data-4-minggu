'use client';
import { useEffect, useMemo, useState } from 'react'; import type { Sesi, Soal, Ujian } from '@/lib/tipe'; import { JENIS, soalKe, type Jenis } from '@/lib/tipe'; import { hasilUlang, type Salah } from '@/lib/simpan'; import { ambilSesi } from '@/lib/data-klien'; import { jsonDari, hariIni } from '@/lib/dasar'; import { Md, Pesan, Tombol } from './ui'; import { SoalView } from './soal';
/** Versi soal untuk diulang: isi baru untuk kode, pilihan diacak untuk pilihan ganda. */
export const versiUlang = (q: Soal, tahap: number): Soal => q.v && tahap !== 1 ? { ...q, ...q.v, cek: q.v.cek, urut: q.v.urut ?? q.urut, salah: [], e: undefined } : q;
/** Satu soal ulang. id: "1-2.0" dari sesi, atau "u1.3" dari ujian. */
export function Ulang({ x, selesai }: { x: Pick<Salah, 'id' | 'tahap'> & Partial<Salah>; selesai: (ok: boolean) => void }) {
  const [a, b] = x.id.split('.'), uj = a[0] === 'u', [s, setS] = useState<Sesi | null>(null), [u, setU] = useState<Ujian | null>(null), [g, setG] = useState(''), [hasil, setHasil] = useState<boolean | null>(null), [pernah, setPernah] = useState(false), tahap = useState(x.tahap)[0];
  useEffect(() => { (uj ? jsonDari<Ujian>(`isi/${a}.json`).then(setU) : ambilSesi(a).then(setS)).catch(e => setG(e.message)); }, [a, uj]);
  const q = useMemo<Soal | null>(() => { if (s) { const z = soalKe(s, +b); return z ? versiUlang(z, tahap) : null; } const p = u?.soal.find(z => z.id === b); return p?.t === 'pil' ? { t: 'pil', q: p.q, o: p.o, a: p.a, e: p.cara } : null; }, [s, u, b, tahap]), ps = u?.soal.find(z => z.id === b);
  const catat = (ok: boolean, d?: { jenis: Jenis; jawab: string; kenapa: string }) => { if (ok) { if (!pernah && x.jenis) hasilUlang(x.id, true); setHasil(true); selesai(!pernah); } else { if (!pernah && (x.jenis || d)) hasilUlang(x.id, false, d); setPernah(true); setHasil(false); } };
  if (g) return <Pesan jenis="salah">{g}</Pesan>; if (!s && !u) return <div className="h-64" aria-label="Memuat soal" />;
  return <div className="grid gap-4"><p className="text-[15px] text-redup">{s ? `Dari minggu ${s.m}: ${s.judul}` : `Dari ujian ${u!.m}: ${u!.judul}`}{x.jenis && <>, <span className="text-pink">{JENIS[x.jenis].nama.toLowerCase()}</span></>}</p>
    {q ? <>{s && <Md t={s.catat} className="text-[15px] text-redup" />}<SoalView s={s ?? ({ data: [] } as any)} q={q} acak tanpaKunci={false} kunciDibuka={() => { if (!pernah) catat(false); }} hasil={(n, jawab) => { if (n.ok) catat(true); else if (n.jenis) catat(false, { jenis: n.jenis, jawab, kenapa: n.pesan }); }} /></> : ps && <Ingat q={ps.q} cara={ps.cara} hasil={ok => catat(ok)} />}
    {hasil === true && pernah && <p className="text-redup">Benar setelah mencoba lagi. Soal ini tetap muncul besok supaya kamu bisa mengerjakannya sekali jalan.</p>}</div>;
}
function Ingat({ q, cara, hasil }: { q: string; cara: string; hasil: (ok: boolean) => void }) {
  const [t, setT] = useState(''), [b, setB] = useState(false), [j, setJ] = useState<boolean | null>(null);
  return <><Md t={q} className="text-[17.5px]" /><p className="text-redup">Datasetnya tidak ada di sini, jadi tulis langkah atau rumus yang akan kamu pakai.</p><textarea className="bidang min-h-24" aria-label="Langkahmu" value={t} onChange={e => setT(e.target.value)} />{!b ? <div><Tombol v="utama" disabled={t.trim().length < 5} onClick={() => setB(true)}>Bandingkan</Tombol></div> : <><Pesan jenis="info" judul="Caranya"><Md t={cara} /></Pesan>{j === null && <div className="flex flex-wrap gap-2"><Tombol v="lav" onClick={() => { setJ(true); hasil(true); }}>Langkahku sama</Tombol><Tombol onClick={() => { setJ(false); hasil(false); }}>Belum sama</Tombol></div>}</>}</>;
}
export const bolehMaju = (s: Salah) => s.tempo <= hariIni();
