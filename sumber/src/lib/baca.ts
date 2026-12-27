import fs from 'node:fs'; import path from 'node:path';
export const bacaIsi = <T,>(f: string): T => JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/isi', f + '.json'), 'utf8'));
export const MINGGU = Array.from({ length: 16 }, (_, i) => ({ m: String(i + 1) }));
