'use client';
import { useEffect, useState } from 'react'; import * as Tabs from '@radix-ui/react-tabs'; import { bacaCSV } from '@/lib/csv'; import { teksFile } from '@/lib/data-klien'; import { TOKO } from '@/lib/sqldb'; import { Pesan, Tabel, Unduh } from './ui';
function Isi({ f }: { f: string }) {
  const [t, setT] = useState<string | null>(null), [g, setG] = useState(''); useEffect(() => { teksFile(f).then(setT, e => setG(e.message)); }, [f]); if (g) return <Pesan jenis="salah">{g}</Pesan>; if (t === null) return <div className="h-52 rounded-xl bg-papan2" />;
  const unduh = <div className="mt-2"><Unduh f={f}>Unduh {f.split('/').pop()}</Unduh></div>; if (!f.endsWith('.csv')) return <><pre tabIndex={0} className="max-h-80 overflow-auto rounded-xl bg-[#0d0d16] p-4 font-mono text-[13px]">{t}</pre>{unduh}</>;
  const [h, ...b] = bacaCSV(t); return <><Tabel kolom={h} baris={b.slice(0, 6)} n={b.length} />{unduh}</>;
}
export function LihatData({ data }: { data: string[] }) {
  const f = data.flatMap(d => d === 'toko' ? TOKO.map(t => `toko/${t}.csv`) : d === 'lembar' ? [] : [d]), [buka, setBuka] = useState(false); if (!f.length) return null; const nama = (x: string) => x.split('/').pop()!.replace('.csv', '');
  return <details onToggle={e => setBuka((e.target as HTMLDetailsElement).open)} className="rounded-2xl border border-garis bg-papan2/40 px-4 py-1.5"><summary className="min-h-10 py-2 font-semibold text-lav">Lihat isi data ({f.length === 1 ? nama(f[0]) : `${f.length} ${data[0].startsWith('situs') ? 'file' : 'tabel'}`})</summary>{buka && <Tabs.Root defaultValue={f[0]} className="pb-3">{f.length > 1 && <Tabs.List aria-label="File data" className="mb-3 flex gap-1 overflow-x-auto pb-1">{f.map(x => <Tabs.Trigger key={x} value={x} className="min-h-10 shrink-0 rounded-lg px-3 font-mono text-sm text-redup data-[state=active]:bg-lav data-[state=active]:text-tinta">{nama(x)}</Tabs.Trigger>)}</Tabs.List>}{f.map(x => <Tabs.Content key={x} value={x} tabIndex={-1}><Isi f={x} /></Tabs.Content>)}</Tabs.Root>}</details>;
}
