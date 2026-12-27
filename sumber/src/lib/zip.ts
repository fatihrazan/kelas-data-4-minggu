/** Membaca isi .zip dari Kaggle langsung di peramban. */
export async function bukaZip(f: Blob): Promise<{ nama: string; isi: Uint8Array }[]> {
  const b = new Uint8Array(await f.arrayBuffer()), v = new DataView(b.buffer); let e = b.length - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('File zip tidak bisa dibaca.');
  const o: { nama: string; isi: Uint8Array }[] = []; let p = v.getUint32(e + 16, true); const n = v.getUint16(e + 10, true);
  for (let i = 0; i < n; i++) {
    const cara = v.getUint16(p + 10, true), uk = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), kl = v.getUint16(p + 32, true), at = v.getUint32(p + 42, true), nama = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + kl;
    if (!/\.csv$/i.test(nama) || /__MACOSX/.test(nama)) continue; const s = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), d = b.subarray(s, s + uk);
    if (cara !== 0 && cara !== 8) throw new Error('Jenis kompresi zip ini tidak didukung. Ekstrak dulu, lalu pilih CSV-nya.');
    o.push({ nama: nama.split('/').pop()!, isi: cara === 0 ? d.slice() : new Uint8Array(await new Response(new Blob([d as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()) });
  }
  return o;
}
/** UTF-8 kalau bisa, selain itu Windows-1252. Keluarannya selalu UTF-8. */
export function keUtf8(b: Uint8Array): Uint8Array { try { new TextDecoder('utf-8', { fatal: true }).decode(b); return b; } catch { return new TextEncoder().encode(new TextDecoder('windows-1252').decode(b)); } }
