'use client';
import { useEffect, useState } from 'react'; import { Copy, Download } from 'lucide-react'; import { daftar, jalankan, keluar, konfigLokal, masuk, pasangKonfig, periksaKonfig, useSinkron } from '@/lib/sinkron'; import { ekspor, impor, useVersi } from '@/lib/simpan'; import { hariIni } from '@/lib/dasar'; import { Kepala } from './sesi'; import { Papan, Pesan, Tombol } from './ui';
export const SQL = `create table if not exists public.kemajuan (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  kunci text not null,
  isi jsonb not null,
  diubah timestamptz not null default now(),
  primary key (user_id, kunci)
);
create index if not exists kemajuan_diubah on public.kemajuan (user_id, diubah);

alter table public.kemajuan enable row level security;
drop policy if exists "milik sendiri" on public.kemajuan;
create policy "milik sendiri" on public.kemajuan for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
revoke all on public.kemajuan from anon;
grant select, insert, update, delete on public.kemajuan to authenticated;

create or replace function public.catat_waktu() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.diubah := clock_timestamp();
  return new;
end $$;
drop trigger if exists catat_waktu on public.kemajuan;
create trigger catat_waktu before insert or update on public.kemajuan
  for each row execute function public.catat_waktu();`;
const L = (p: { t: string } & React.ComponentProps<'input'>) => { const { t, ...x } = p; return <label className="block"><span className="mb-1 block text-sm font-semibold text-lav">{t}</span><input className="bidang" autoCapitalize="off" autoCorrect="off" spellCheck={false} {...x} /></label>; };
export function AkunView() {
  const s = useSinkron(), siap = useVersi() >= 0, [url, setUrl] = useState(''), [key, setKey] = useState(''), [g, setG] = useState(''), [e, setE] = useState(''), [p, setP] = useState(''), [ga, setGa] = useState(''), [ok, setOk] = useState(''), [sb, setSb] = useState(false), [salin, setSalin] = useState(false), [im, setIm] = useState(''), [lokal, setLokal] = useState(false);
  useEffect(() => { const k = konfigLokal(); setLokal(!!k); if (k) { setUrl(k.supabaseUrl); setKey(k.supabaseKey); } }, []);
  const aksi = async (f: () => Promise<void>) => { setGa(''); setOk(''); setSb(true); try { await f(); setP(''); } catch (x: any) { setGa(x.message); } setSb(false); }, alamat = typeof location === 'undefined' ? '' : location.origin + '/kelas-data-4-minggu/akun/';
  return <><Kepala remah="Akun" judul="Sinkron antar perangkat" ket="Masuk dengan akun yang sama di laptop dan iPad, dan kemajuanmu ikut." />
    <div className="mx-auto grid max-w-4xl gap-6 px-3 py-7 sm:px-6">{!siap ? <div className="h-72 rounded-3xl bg-papan" /> : <>
      {s.email ? <Papan><h2 className="text-2xl">Masuk sebagai {s.email}</h2>{s.keadaan === 'galat' ? <Pesan jenis="salah" judul="Sinkronisasi gagal" className="mt-4">{s.pesan}</Pesan> : <p className="mt-2 text-redup">{s.keadaan === 'jalan' ? 'Menyinkronkan…' : s.keadaan === 'luring' ? 'Sedang luring. Perubahanmu disimpan di sini dan dikirim saat tersambung.' : `Terakhir sinkron ${s.kapan ? new Date(s.kapan).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : 'belum'}.`}</p>}<div className="mt-5 flex flex-wrap gap-2"><Tombol v="lav" onClick={() => jalankan()}>Sinkronkan sekarang</Tombol><Tombol onClick={() => keluar()}>Keluar</Tombol></div></Papan>
      : s.keadaan === 'keluar' ? <Papan><h2 className="text-2xl">Masuk</h2><form className="mt-4 grid max-w-md gap-4" onSubmit={x => { x.preventDefault(); aksi(() => masuk(e, p)); }}><L t="Email" type="email" autoComplete="email" required value={e} onChange={x => setE(x.target.value)} /><L t="Kata sandi" type="password" autoComplete="current-password" required minLength={6} value={p} onChange={x => setP(x.target.value)} />{ga && <Pesan jenis="salah">{ga}</Pesan>}{ok && <Pesan jenis="ok">{ok}</Pesan>}<div className="flex flex-wrap gap-2"><Tombol v="utama" type="submit" disabled={sb}>Masuk</Tombol><Tombol disabled={sb || !e || p.length < 6} onClick={() => aksi(async () => { if (!await daftar(e, p)) setOk('Akun dibuat. Buka email konfirmasi dari Supabase, lalu masuk di sini.'); })}>Buat akun</Tombol></div></form></Papan>
      : <Papan><h2 className="text-2xl">Nyalakan sinkronisasi</h2><p className="mt-2 max-w-[62ch] text-redup">Kemajuanmu akan disimpan di database gratis milikmu sendiri. Disiapkan sekali saja, sekitar 10 menit.</p>
        <ol className="mt-6 grid gap-7"><li><h3 className="text-lg text-lav2">1. Buat proyek Supabase</h3><p className="mt-1">Daftar di <a className="text-lav underline underline-offset-3" href="https://supabase.com/dashboard" target="_blank" rel="noreferrer">supabase.com</a>, lalu buat proyek baru dengan paket gratis. Simpan kata sandi database di tempatmu sendiri, karena situs ini tidak membutuhkannya.</p></li>
          <li className="min-w-0"><h3 className="text-lg text-lav2">2. Buat tabelnya</h3><p className="mt-1 mb-3">Buka SQL Editor di Supabase, tempel skrip ini, lalu jalankan.</p><pre tabIndex={0} className="max-h-64 overflow-auto rounded-xl bg-[#0d0d16] p-4 font-mono text-[13px]">{SQL}</pre><Tombol u="kecil" className="mt-2" onClick={async () => { try { await navigator.clipboard.writeText(SQL); setSalin(true); setTimeout(() => setSalin(false), 2000); } catch { setSalin(false); } }}><Copy size={15} aria-hidden />{salin ? 'Tersalin' : 'Salin skrip'}</Tombol></li>
          <li><h3 className="text-lg text-lav2">3. Isi alamat situs ini</h3><p className="mt-1">Di Authentication, bagian URL Configuration, isi Site URL dengan <code className="rounded bg-papan2 px-1.5 font-mono text-sm break-all">{alamat}</code>. Tanpa ini, tautan konfirmasi email mengarah ke halaman yang salah.</p></li>
          <li><h3 className="text-lg text-lav2">4. Hubungkan</h3><p className="mt-1 mb-4">Buka tombol Connect di proyekmu (atau Settings, API Keys), lalu salin Project URL dan publishable key. Jangan pernah menempel secret key atau kata sandi database.</p><div className="grid gap-4"><L t="Project URL" placeholder="https://nama-proyek.supabase.co" value={url} onChange={x => setUrl(x.target.value)} /><L t="Publishable key" placeholder="sb_publishable_…" value={key} onChange={x => setKey(x.target.value)} />{g && <Pesan jenis="salah">{g}</Pesan>}<div><Tombol v="utama" onClick={async () => { const k = { supabaseUrl: url.trim(), supabaseKey: key.trim() }, x = periksaKonfig(k); setG(x || ''); if (!x) { setLokal(true); await pasangKonfig(k); } else setKey(''); }}>Hubungkan</Tombol></div></div></li></ol></Papan>}
      {lokal && s.keadaan !== 'mati' && <Papan><h2 className="text-2xl">Pakai di perangkat lain</h2><p className="mt-2 max-w-[62ch] text-redup">Pengaturan Supabase baru tersimpan di perangkat ini. Supaya perangkat lain tinggal masuk, isi file <code className="font-mono text-sm">konfigurasi.json</code> di GitHub dengan teks berikut. Dua nilai ini memang boleh terlihat publik.</p><pre className="mt-4 overflow-auto rounded-xl bg-[#0d0d16] p-4 font-mono text-[13px]">{JSON.stringify({ supabaseUrl: url, supabaseKey: key }, null, 2)}</pre><div className="mt-3 flex flex-wrap gap-2"><Tombol asChild v="lav" u="kecil"><a href="https://github.com/fatihrazan/kelas-data-4-minggu/edit/main/konfigurasi.json" target="_blank" rel="noreferrer">Buka file di GitHub</a></Tombol><Tombol u="kecil" onClick={async () => { await pasangKonfig(null); setLokal(false); }}>Lepas dari perangkat ini</Tombol></div></Papan>}
      <Papan><h2 className="text-2xl">Cadangan</h2><p className="mt-2 text-redup">Simpan semua kemajuan sebagai file, atau pindahkan tanpa akun. File yang dibuka digabung dengan yang ada, tidak menimpa.</p><div className="mt-4 flex flex-wrap items-center gap-3"><Tombol onClick={() => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ekspor()], { type: 'application/json' })); a.download = `kepulauan-data-${hariIni()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }}><Download size={16} aria-hidden />Unduh cadangan</Tombol><label className="text-[15px]"><span className="mr-2">Buka cadangan</span><input type="file" accept=".json" onChange={async x => { const f = x.target.files?.[0]; if (f) try { setIm(`${impor(await f.text())} catatan digabungkan.`); } catch (y: any) { setIm('Gagal: ' + y.message); } }} /></label></div>{im && <p role="status" className="mt-3">{im}</p>}</Papan>
      <p className="px-1 text-redup">Kemajuan dari kelas 4 minggu yang lama tetap ada di <a className="text-lav underline underline-offset-3" href="/kelas-data-4-minggu/lama/">versi lama</a>.</p></>}</div></>;
}
