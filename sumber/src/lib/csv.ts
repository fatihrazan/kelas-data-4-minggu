export function bacaCSV(t: string): string[][] {
  t = t.replace(/^\uFEFF/, ''); const a = t.split('\n', 1)[0], d = (a.match(/;/g) || []).length > (a.match(/,/g) || []).length ? ';' : ',';
  const b: string[][] = []; let r = [''], q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { r[r.length - 1] += '"'; i++; } else q = false; } else r[r.length - 1] += c; } else if (c === '"') q = true; else if (c === d) r.push(''); else if (c === '\n') { b.push(r); r = ['']; } else if (c !== '\r') r[r.length - 1] += c; }
  if (r.join('')) b.push(r); return b;
}
