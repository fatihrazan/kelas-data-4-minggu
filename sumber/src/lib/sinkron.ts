'use client';
import { useSyncExternalStore } from 'react'; import type { SupabaseClient, User } from '@supabase/supabase-js';
import { aset, BASIS } from './dasar'; import { ambil, kotor, saatKotor, semua, simpanKotor, terima, type Isi } from './simpan';
export type Status = { keadaan: 'mati' | 'keluar' | 'sinkron' | 'jalan' | 'luring' | 'galat'; email?: string; pesan?: string; kapan?: number };
let status: Status = { keadaan: 'mati' }, sb: SupabaseClient | null = null, user: User | null = null, jam: ReturnType<typeof setTimeout> | undefined, sibuk = false, ulang = false, mulaiJanji: Promise<void> | null = null;
const MATI: Status = { keadaan: 'mati' }, dengar = new Set<() => void>(), set = (s: Status) => { status = s; dengar.forEach(f => f()); };
export const useSinkron = () => useSyncExternalStore(f => { dengar.add(f); return () => { dengar.delete(f); }; }, () => status, () => MATI);
export type Konfig = { supabaseUrl: string; supabaseKey: string };
/** Hanya kunci publik yang boleh dipakai di peramban. Kunci rahasia ditolak. */
export function periksaKonfig(k: Konfig): string | null {
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.(co|in)\/?$/i.test(k.supabaseUrl.trim())) return 'Project URL berbentuk https://nama-proyek.supabase.co';
  const s = k.supabaseKey.trim(); let peran = '';
  if (/^eyJ/.test(s)) try { peran = JSON.parse(atob(s.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role; } catch { /* bukan JWT */ }
  if (/^sb_secret_/.test(s) || peran === 'service_role') return 'Itu kunci rahasia. Jangan dipakai di sini, dan sebaiknya buat ulang kunci itu di Supabase. Yang diperlukan adalah publishable key.';
  if (!/^sb_publishable_/.test(s) && peran !== 'anon') return 'Publishable key diawali sb_publishable_ (atau anon key yang diawali eyJ).';
  return null;
}
export function konfigLokal(): Konfig | null { try { return JSON.parse(localStorage.getItem('kd-konfig') || 'null'); } catch { return null; } }
export async function pasangKonfig(k: Konfig | null) { try { k ? localStorage.setItem('kd-konfig', JSON.stringify(k)) : localStorage.removeItem('kd-konfig'); } catch { /* abaikan */ } user = null; sb = null; mulaiJanji = null; set({ keadaan: 'mati' }); await mulaiSinkron(); }
export const mulaiSinkron = () => mulaiJanji ??= (async () => {
  let k = konfigLokal(); if (!k) try { const r = await fetch(aset('konfigurasi.json'), { cache: 'no-cache' }); if (r.ok) k = await r.json(); } catch { /* luring */ }
  if (!k?.supabaseUrl || !k.supabaseKey || periksaKonfig(k)) return;
  const { createClient } = await import('@supabase/supabase-js');
  const c = sb = createClient(k.supabaseUrl.trim().replace(/\/$/, ''), k.supabaseKey.trim(), { auth: { storageKey: 'kd-auth' } }); set({ keadaan: 'keluar' });
  c.auth.onAuthStateChange((_, s) => { if (sb !== c) return; const baru = s?.user ?? null, ganti = baru?.id !== user?.id; user = baru; if (!user) set({ keadaan: 'keluar' }); else if (ganti) { penuh(); setTimeout(jalankan, 0); } });
  saatKotor(() => { clearTimeout(jam); jam = setTimeout(jalankan, 1500); });
  if (!sekali) { sekali = true; window.addEventListener('online', jalankan); document.addEventListener('visibilitychange', jalankan); setInterval(() => { if (!document.hidden) jalankan(); }, 60000); }
})();
let sekali = false;
/** Akun baru di perangkat ini: kirim semua yang ada, dan ambil semuanya dari awal. */
function penuh() { try { if (localStorage.getItem('kd-akun') === user!.id) return; localStorage.setItem('kd-akun', user!.id); localStorage.removeItem('kd-tarik'); } catch { /* abaikan */ } semua().forEach(([x]) => kotor.add(x)); simpanKotor(); }
export async function jalankan(): Promise<void> {
  if (!sb || !user) return; if (sibuk) { ulang = true; return; } if (!navigator.onLine) return set({ keadaan: 'luring', email: user.email });
  sibuk = true; const c = sb, u = user; set({ ...status, keadaan: 'jalan', email: u.email });
  try {
    let sejak = ''; try { sejak = localStorage.getItem('kd-tarik') || ''; } catch { /* abaikan */ }
    for (let dari = 0; ; dari += 500) { // tarik dulu, supaya kiriman tidak menimpa pekerjaan dari perangkat lain
      let q = c.from('kemajuan').select('kunci,isi,diubah').order('diubah').order('kunci').range(dari, dari + 499); if (sejak) q = q.gte('diubah', sejak);
      const { data, error } = await q; if (error) throw error;
      terima(data.map(d => [d.kunci, d.isi as Isi] as [string, Isi])).forEach(k => kotor.add(k));
      if (data.length) try { localStorage.setItem('kd-tarik', data[data.length - 1].diubah); } catch { /* abaikan */ }
      if (data.length < 500) break;
    }
    const k = [...kotor];
    for (let i = 0; i < k.length; i += 100) {
      const b = k.slice(i, i + 100).map(x => [x, ambil(x)] as const).filter(([, v]) => v);
      const { error } = await c.from('kemajuan').upsert(b.map(([kunci, isi]) => ({ user_id: u.id, kunci, isi })), { onConflict: 'user_id,kunci' }); if (error) throw error;
      b.forEach(([x, v]) => { if (ambil(x)?.upd === v!.upd) kotor.delete(x); }); k.slice(i, i + 100).forEach(x => { if (!ambil(x)) kotor.delete(x); }); simpanKotor();
    }
    set({ keadaan: 'sinkron', email: u.email, kapan: Date.now() });
  } catch (e: any) {
    const p = String(e?.message || e); set({ keadaan: /fetch|network/i.test(p) ? 'luring' : 'galat', email: u.email, pesan: /kemajuan.*(not find|does not exist)|schema cache/i.test(p) ? 'Tabel `kemajuan` belum ada. Jalankan skrip SQL di langkah 2.' : p });
  } finally { sibuk = false; if (ulang) { ulang = false; setTimeout(jalankan, 300); } }
}
const arti = (p: string) => /Invalid login/i.test(p) ? 'Email atau kata sandinya belum cocok.' : /not confirmed/i.test(p) ? 'Emailnya belum dikonfirmasi. Buka tautan di kotak masukmu dulu.' : /already registered/i.test(p) ? 'Email ini sudah terdaftar. Pilih Masuk.' : /at least/i.test(p) ? 'Kata sandinya terlalu pendek.' : /signups? not allowed|disabled/i.test(p) ? 'Pendaftaran akun baru dimatikan di Supabase.' : /rate limit/i.test(p) ? 'Terlalu banyak percobaan. Tunggu beberapa menit.' : p;
export async function masuk(email: string, password: string) { const { error } = await sb!.auth.signInWithPassword({ email, password }); if (error) throw new Error(arti(error.message)); }
export async function daftar(email: string, password: string) { const { data, error } = await sb!.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + BASIS + '/akun/' } }); if (error) throw new Error(arti(error.message)); return !!data.session; }
export async function keluar() { await jalankan(); await sb!.auth.signOut({ scope: 'local' }); }
