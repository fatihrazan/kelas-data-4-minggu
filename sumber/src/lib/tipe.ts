export type Jenis = 'syntax' | 'nama' | 'pilih' | 'metode' | 'urut' | 'baca' | 'satuan' | 'kunci';
export const JENIS: Record<Jenis, { nama: string; arti: string; tips: string }> = {
  syntax: { nama: 'Penulisan', arti: 'Tanda baca, kurung, kutip, atau urutan kata.', tips: 'Baca pesan errornya dari bawah, lalu cek baris yang disebut dan satu baris di atasnya.' },
  nama: { nama: 'Salah nama', arti: 'Nama kolom, tabel, atau variabel tidak cocok.', tips: 'Sebelum menulis, tampilkan dulu daftar kolomnya, lalu salin namanya.' },
  pilih: { nama: 'Salah pilih data', arti: 'Kolom, baris, atau rentang yang dipakai belum tepat.', tips: 'Tulis dulu dengan kata-kata: kolom mana, dan baris mana saja yang ikut.' },
  metode: { nama: 'Salah cara', arti: 'Datanya benar, tetapi hitungannya bukan yang diminta.', tips: 'Tanya: yang diminta total, banyaknya, rata-rata, atau rasio? Apa pembaginya?' },
  urut: { nama: 'Urutan', arti: 'Isinya benar, urutannya belum.', tips: 'Cari kata terbesar, terkecil, terbaru, atau teratas di pertanyaan.' },
  baca: { nama: 'Salah baca', arti: 'Soal, grafik, atau batasnya kurang teliti dibaca.', tips: 'Garis bawahi kata pembatas seperti minimal, kecuali, dan per.' },
  satuan: { nama: 'Satuan', arti: 'Persen, proporsi, poin, atau jenis data tertukar.', tips: 'Sebelum menjawab, tulis satuannya. Lalu tanya apakah besarnya masuk akal.' },
  kunci: { nama: 'Kunci dan pasangan', arti: 'Acuan rumus bergeser, atau JOIN menggandakan baris.', tips: 'Hitung jumlah baris sebelum dan sesudah menggabungkan, dan cek baris pertama serta terakhir.' },
};
export type Salah = [string | number, Jenis, string];
export type Versi = { q: string; s?: string; sol?: string; cek?: string; sel?: string; kunci?: any; isi?: Record<string, string>; urut?: number };
export type Soal = { t: 'sheet' | 'pivot' | 'sql' | 'py' | 'pil' | 'kasus' | 'tulis' | 'ketik' | 'isi'; q: string; sel?: string; sol?: string; s?: string; h?: string; salah?: Salah[]; v?: Versi; urut?: number; cek?: string; kunci?: any; isi?: Record<string, string>; o?: string[]; a?: any; e?: string; k?: (string | null)[]; d?: [string, number, string][]; rubrik?: string[]; c?: string; img?: string; alt?: string; tol?: number; satuan?: string; teks?: number };
export type Materi = { j: string; t: string; k?: string; b?: string; hasil?: { teks?: string; gbr?: string[]; kolom?: string[]; baris?: any[][]; n?: number } };
export type Sesi = { id: string; p: number; m: number; h: number; judul: string; alat: 'sheet' | 'pivot' | 'sql' | 'py' | 'luar'; app?: string; data: string[]; unduh?: string[]; siap?: string; catat: string; sumber: [string, string][]; pesan: string; materi: Materi[]; soal: Soal[]; latihan: Soal[]; olist?: number; tanya?: [string, string][] };
export type SoalUjian = { id: string; q: string; t: 'angka' | 'teks' | 'pil'; cara: string; tol?: number; o?: string[]; a?: number };
export type Ujian = { m: number; judul: string; ds: string; url: string; berkas: string[]; wajib: string[]; alat: string; sql?: number; cerita: string; kunci: string; soal: SoalUjian[]; uraian: string; rubrik: string[] };
/** Latihan tambahan memakai nomor 100 ke atas, supaya nomor soal utama tidak pernah bergeser. */
export const LAT = 100;
export const soalKe = (s: Sesi, i: number): Soal | undefined => i >= LAT ? s.latihan[i - LAT] : s.soal[i];
export const namaSoal = (i: number) => i >= LAT ? `latihan ${i - LAT + 1}` : `soal ${i + 1}`;
/** Hasil memeriksa satu jawaban. */
export type Nilai = { ok: boolean; pesan: string; jenis?: Jenis };
