// Pulau isometrik. Tiap proyek punya bangunan yang muncul bertahap; yang belum terbangun tampak sebagai garis rancangan.
import { memo } from 'react';
type B = [x: number, y: number, z: number, w: number, d: number, h: number, warna: string];
type Bagian = { t: number; b: B[]; s?: (P: Proy) => React.ReactNode };
type Proy = (x: number, y: number, z: number) => [number, number];
const S = 17, P: Proy = (x, y, z) => [+(((x - y) * .866) * S).toFixed(1), +(((x + y) * .5 - z) * S).toFixed(1)];
const campur = (h: string, k: string, t: number) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - t) + parseInt(k.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const titik = (...a: [number, number][]) => a.map(p => p.join()).join(' ');
function Kotak({ b: [x, y, z, w, d, h, c], hantu }: { b: B; hantu?: boolean }) {
  const X = x + w, Y = y + d, Z = z + h, atas = titik(P(x, y, Z), P(X, y, Z), P(X, Y, Z), P(x, Y, Z)), kiri = titik(P(x, Y, Z), P(X, Y, Z), P(X, Y, z), P(x, Y, z)), kanan = titik(P(X, y, Z), P(X, Y, Z), P(X, Y, z), P(X, y, z));
  if (hantu) return <g fill="#c9cbff" fillOpacity=".05" stroke="#c9cbff" strokeOpacity=".38" strokeWidth=".8" strokeDasharray="3 2.5"><polygon points={atas} /><polygon points={kiri} /><polygon points={kanan} /></g>;
  return <g strokeWidth=".5" strokeLinejoin="round"><polygon points={atas} fill={campur(c, '#ffffff', .2)} stroke={campur(c, '#ffffff', .2)} /><polygon points={kiri} fill={campur(c, '#1b1450', .12)} stroke={campur(c, '#1b1450', .12)} /><polygon points={kanan} fill={campur(c, '#1b1450', .38)} stroke={campur(c, '#1b1450', .38)} /></g>;
}
const pohon = (x: number, y: number, z = 0, c = '#3f9d8b'): B[] => [[x + .25, y + .25, z, .3, .3, .5, '#8a5a44'], [x, y, z + .5, .8, .8, .55, c], [x + .15, y + .15, z + 1.05, .5, .5, .5, c]];
const lampu = (x: number, y: number): B[] => [[x, y, 0, .18, .18, 1.7, '#4b4a86'], [x - .11, y - .11, 1.7, .4, .4, .35, '#ffd98a']];
/** Bidang di sisi kiri (menghadap depan-kiri) dan kanan bangunan. */
const kiri = (Q: Proy, x: number, y: number, z: number, w: number, h: number, f: string, k?: string | number) => <polygon key={k} points={titik(Q(x, y, z + h), Q(x + w, y, z + h), Q(x + w, y, z), Q(x, y, z))} fill={f} />;
const kanan = (Q: Proy, x: number, y: number, z: number, d: number, h: number, f: string, k?: string | number) => <polygon key={k} points={titik(Q(x, y, z + h), Q(x, y + d, z + h), Q(x, y + d, z), Q(x, y, z))} fill={f} />;
const KRIM = '#f6e3c8', PINK = '#ff6f91', UNGU = '#8d86f0', KACA = '#ffd98a', GELAP = '#3a3678', BIRU = '#5f7bea', BATA = '#d9835f';
const PULAU: Record<number, Bagian[]> = {
  1: [ // kedai kopi
    { t: 0, b: [[1.5, 1.5, 0, 5, 4, .3, '#b9a7d9']] },
    { t: .1, b: [[2, 2, .3, 4, 3, 2.4, KRIM]], s: Q => <>{kiri(Q, 2.4, 5, .9, 1.2, 1.1, KACA)}{kiri(Q, 4.5, 5, .3, .9, 1.7, '#8a5a44')}{kanan(Q, 6, 2.5, .9, 1.9, 1.1, KACA)}</> },
    { t: .3, b: [[1.8, 5, 2.05, 4.4, .9, .25, PINK], [1.8, 1.8, 2.7, 4.4, 3.4, .35, '#7a4f8f']] },
    { t: .5, b: [[3.2, 2.8, 3.05, 1.5, 1.5, 1.3, '#ffffff'], [4.7, 3.3, 3.35, .5, .4, .7, '#ffffff'], [3.35, 2.95, 4.35, 1.2, 1.2, .08, '#7b4a35']] },
    { t: .65, b: [[7.3, 3.2, 0, .9, .9, .7, UNGU], [7.4, 5.4, 0, .9, .9, .7, UNGU]] },
    { t: .8, b: [...lampu(7.6, 1.5), ...pohon(.6, 7.2), ...pohon(8.2, 8)] },
    { t: 1, b: [[2.2, 7.4, 0, 1.6, 1, .5, PINK], [2.3, 7.5, .5, 1.4, .8, .12, KRIM], [4.6, 7.6, 0, 1.6, 1, .5, BIRU], [4.7, 7.7, .5, 1.4, .8, .12, KRIM]] }],
  2: [ // gudang toko daring
    { t: 0, b: [[1, 1, 0, 6, 4.5, .25, '#a9b2e8']] },
    { t: .1, b: [[1.4, 1.4, .25, 5.2, 3.6, 2.6, BIRU]], s: Q => <>{kiri(Q, 1.9, 5, .25, 1.7, 1.7, '#dfe3ff')}{kiri(Q, 4.3, 5, .25, 1.7, 1.7, '#dfe3ff')}{[.6, 1, 1.4].map(z => kiri(Q, 1.9, 5, z, 1.7, .08, '#a9b2e8', z))}</> },
    { t: .3, b: [[1.2, 1.2, 2.85, 5.6, 4, .3, GELAP], [2.2, 1.9, 3.15, 1.1, 1.1, .5, UNGU]] },
    { t: .45, b: [[7.3, 1.4, 0, 1.1, 1.1, 1, BATA], [7.4, 2.8, 0, 1, 1, .9, KRIM], [7.45, 1.55, 1, .8, .8, .7, KRIM]] },
    { t: .6, b: [[4.4, 6.3, .3, 2.6, 1.4, 1.5, '#ffffff'], [7, 6.3, .3, 1, 1.4, 1.1, PINK], [4.7, 7.5, 0, .5, .3, .4, GELAP], [7.1, 7.5, 0, .5, .3, .4, GELAP]], s: Q => <>{kanan(Q, 8, 6.5, .75, 1, .5, KACA)}</> },
    { t: .8, b: [...pohon(.5, 6.4), ...pohon(1.4, 8), ...lampu(9, 5)] },
    { t: 1, b: [[3.6, 2.2, 3.15, .2, .2, 1.6, GELAP], [3.8, 2.25, 4, 1.5, .12, .75, PINK]] }],
  3: [ // mesin laporan
    { t: 0, b: [[1, 1.5, 0, 7.5, 3.6, .25, '#b9a7d9']] },
    { t: .12, b: [[1.4, 2, .25, 2.8, 2.6, 2.3, UNGU]], s: Q => <>{kiri(Q, 1.8, 4.6, 1.2, 1.3, .8, '#1b1450')}{kiri(Q, 1.9, 4.6, 1.35, .2, .3, PINK)}{kiri(Q, 2.25, 4.6, 1.35, .2, .5, KACA)}{kiri(Q, 2.6, 4.6, 1.35, .2, .42, '#7fe3c0')}{kiri(Q, 3.45, 4.6, 1.5, .4, .4, PINK)}</> },
    { t: .3, b: [[4.2, 2.6, .25, 4.2, 1.4, .7, GELAP], [4.2, 2.7, .95, 4.2, 1.2, .1, '#6f74c9']] },
    { t: .5, b: [[4.9, 2.9, 1.05, .8, .8, .12, '#ffffff'], [6.2, 2.9, 1.05, .8, .8, .12, '#ffffff'], [7.4, 2.9, 1.05, .8, .8, .12, '#ffffff']] },
    { t: .65, b: [[1.8, 2.4, 2.55, .6, .6, 1.4, BATA], [2.9, 2.4, 2.55, .6, .6, .9, BATA]], s: Q => <g fill="#fff" fillOpacity=".55"><circle cx={Q(2.1, 2.7, 4.6)[0]} cy={Q(2.1, 2.7, 4.6)[1]} r="8" /><circle cx={Q(2.1, 2.7, 5.4)[0] + 9} cy={Q(2.1, 2.7, 5.4)[1]} r="11" /></g> },
    { t: .8, b: [[6.6, 6, 0, 1.7, 1.7, .5, KRIM], [6.75, 6.15, .5, 1.4, 1.4, .3, '#ffffff'], ...pohon(.8, 7)] },
    { t: 1, b: [[2.6, 6.6, 0, 1.9, 1.3, .8, BIRU], [3, 6.8, .8, 1.1, .2, .9, GELAP], ...lampu(5.4, 7.6)], s: Q => kiri(Q, 3.1, 7, .95, .9, .6, '#7fe3c0') }],
  4: [ // menara pantau
    { t: 0, b: [[2.6, 2.2, 0, 3.8, 3.8, .4, '#a9a0dc']] },
    { t: .1, b: [[3, 2.6, .4, 3, 3, 1.6, KRIM]], s: Q => kiri(Q, 4, 5.6, .4, .9, 1.2, '#8a5a44') },
    { t: .28, b: [[3.3, 2.9, 2, 2.4, 2.4, 1.6, PINK]], s: Q => <>{kiri(Q, 4, 5.3, 2.4, .9, .8, KACA)}{kanan(Q, 5.7, 3.6, 2.4, .9, .8, KACA)}</> },
    { t: .45, b: [[3.5, 3.1, 3.6, 2, 2, 1.2, KRIM], [3.1, 2.7, 4.8, 2.8, 2.8, .25, GELAP]] },
    { t: .6, b: [[3.8, 3.4, 5.05, 1.4, 1.4, 1, KACA], [3.6, 3.2, 6.05, 1.8, 1.8, .3, PINK]], s: Q => <polygon points={titik(Q(5.2, 4, 5.7), Q(13, 6, 7), Q(13, 6, 3.6))} fill="#ffe9b0" fillOpacity=".18" /> },
    { t: .8, b: [[7.4, 1.6, 0, .25, .25, 2.2, GELAP], [6.9, 1.5, 2.2, 1.3, .4, .9, '#dfe3ff'], ...pohon(.7, 6.8), ...pohon(1.7, 7.9)] },
    { t: 1, b: [[6.6, 6.8, 0, 2, 1.3, .35, '#8a5a44'], [6.6, 6.8, .35, .2, 1.3, .7, '#8a5a44'], ...lampu(4.6, 8.2)] }],
  5: [ // laboratorium percobaan A dan B
    { t: 0, b: [[1, 1, 0, 3.4, 3.4, .25, '#b9a7d9'], [5.4, 1, 0, 3.4, 3.4, .25, '#b9a7d9']] },
    { t: .12, b: [[1.4, 1.4, .25, 2.6, 2.6, 1.8, BIRU]], s: Q => <>{kiri(Q, 1.8, 4, .8, .8, .8, KACA)}{kiri(Q, 2.9, 4, .25, .7, 1.3, GELAP)}</> },
    { t: .3, b: [[5.8, 1.4, .25, 2.6, 2.6, 1.8, PINK]], s: Q => <>{kiri(Q, 6.2, 4, .8, .8, .8, KACA)}{kiri(Q, 7.3, 4, .25, .7, 1.3, GELAP)}</> },
    { t: .45, b: [[1.2, 1.2, 2.05, 3, 3, .3, GELAP], [5.6, 1.2, 2.05, 3, 3, .3, GELAP]] },
    { t: .6, b: [[2.1, 2.1, 2.35, 1.2, 1.2, .6, '#dfe3ff'], [6.5, 2.1, 2.35, 1.2, 1.2, 1.6, '#dfe3ff']] },
    { t: .8, b: [[4.3, 6, 0, 1.4, 1.4, .4, KRIM], [4.85, 6.55, .4, .3, .3, 1.9, GELAP], [3.2, 6.6, 2.3, 3.6, .2, .18, GELAP], [3, 6.3, 1.5, .9, .8, .15, BIRU], [6.1, 6.3, 1.3, .9, .8, .15, PINK]] },
    { t: 1, b: [...pohon(.7, 7), ...pohon(8.3, 6.8), ...lampu(2, 8.6)] }],
  6: [ // ruang kendali
    { t: 0, b: [[1, 1, 0, 6.6, 3.4, .3, '#a9b2e8']] },
    { t: .1, b: [[1.4, 1.4, .3, 5.8, 2.4, 3.6, GELAP]] },
    { t: .25, b: [], s: Q => <>{kiri(Q, 1.8, 3.8, 2.2, 3, 1.4, '#0c0a2c')}{[.5, .9, .7, 1.15].map((h, i) => kiri(Q, 2.05 + i * .65, 3.8, 2.3, .4, h, i === 3 ? PINK : '#9fa5ff', i))}</> },
    { t: .4, b: [], s: Q => <>{kiri(Q, 5.1, 3.8, 2.2, 1.8, 1.4, '#0c0a2c')}<polyline points={titik(Q(5.25, 3.8, 2.5), Q(5.7, 3.8, 2.95), Q(6.15, 3.8, 2.75), Q(6.7, 3.8, 3.35))} fill="none" stroke="#7fe3c0" strokeWidth="2.4" /></> },
    { t: .55, b: [], s: Q => <>{kiri(Q, 1.8, 3.8, .8, 1.5, 1, KACA)}{kiri(Q, 3.6, 3.8, .8, 1.5, 1, '#7fe3c0')}{kiri(Q, 5.4, 3.8, .8, 1.5, 1, PINK)}</> },
    { t: .7, b: [[2, 5.6, 0, 4.6, 1.1, .8, UNGU], [2.6, 5.8, .8, .9, .2, .6, '#dfe3ff'], [4.7, 5.8, .8, .9, .2, .6, '#dfe3ff']] },
    { t: .85, b: [[2, 1.8, 3.9, .2, .2, 1.8, KRIM], [1.6, 1.7, 5.7, 1, .4, .7, '#dfe3ff'], [3.4, 7.5, 0, .9, .9, .6, PINK], [5, 7.5, 0, .9, .9, .6, PINK]] },
    { t: 1, b: [...pohon(8.2, 3), ...pohon(.6, 7.6), ...lampu(8, 6.6)] }],
  7: [ // panggung dan kapal
    { t: 0, b: [[1.4, 1.2, 0, 6, 4, .7, '#8a5a44']] },
    { t: .12, b: [[1.7, 1.4, .7, 5.4, .3, 3, '#0c0a2c']], s: Q => <>{kiri(Q, 1.9, 1.7, .95, 5, 2.5, '#dfe3ff')}{[.6, 1.1, 1.6, 2].map((h, i) => kiri(Q, 2.3 + i * .75, 1.7, 1.1, .5, h, i === 3 ? PINK : UNGU, i))}</> },
    { t: .3, b: [[1.4, 1.2, 3.7, 6, .7, .3, PINK]] },
    { t: .45, b: [[6, 3.4, .7, .8, .6, 1.1, KRIM], [3.2, 3.5, .7, .5, .5, .8, BIRU], [3.25, 3.55, 1.5, .4, .4, .4, '#e8b48f']] },
    { t: .6, b: [[1.8, 6.4, 0, 1, .8, .45, UNGU], [3.3, 6.4, 0, 1, .8, .45, UNGU], [4.8, 6.4, 0, 1, .8, .45, UNGU], [6.3, 6.4, 0, 1, .8, .45, UNGU]] },
    { t: .8, b: [[1.8, 7.8, 0, 1, .8, .45, UNGU], [3.3, 7.8, 0, 1, .8, .45, UNGU], [4.8, 7.8, 0, 1, .8, .45, UNGU], ...lampu(8.6, 4.8)] },
    { t: 1, b: [[8.4, 1.4, 0, .2, .2, 4.4, KRIM], [8.6, 1.45, 4.4, 1.3, .12, 1, KACA], ...pohon(7.9, 7.8)] }],
};
const DASAR: B[] = [[2.6, 2.6, -8.4, 4, 4, 2.2, '#4c3f9e'], [1.7, 1.7, -6.2, 6, 6, 2.1, '#5a4bb2'], [.9, .9, -4.1, 8, 8, 2, '#6656c0'], [.3, .3, -2.1, 9.4, 9.4, 1.5, '#7565cf'], [0, 0, -.6, 10, 10, .6, '#3fb295']];
export const Pulau = memo(function Pulau({ p, maju, className, judul }: { p: number; maju: number; className?: string; judul?: string }) {
  const bag = PULAU[p], jadi = (t: number) => t === 0 ? maju > 0 : maju >= t - .001;
  return <svg viewBox="-152 -118 304 382" className={className} role={judul ? 'img' : undefined} aria-label={judul} aria-hidden={judul ? undefined : true}>
    {DASAR.map((b, i) => <Kotak key={i} b={b} />)}
    {[[1, 8.9, 1.2], [8.8, .6, .7], [7, 9.2, .8]].map(([x, y, w], i) => <polygon key={i} points={titik(P(x, y, 0), P(x + w, y, 0), P(x + w, y + .4, 0), P(x, y + .4, 0))} fill="#8ff0cd" opacity=".6" />)}
    {bag.filter(g => !jadi(g.t)).map((g, i) => <g key={'h' + i}>{g.b.map((b, j) => <Kotak key={j} b={b} hantu />)}</g>)}
    {bag.filter(g => jadi(g.t)).flatMap((g, i) => { const satuan = g.b.map((b, j) => ({ k: `${i}-${j}`, d: b[0] + b[3] / 2 + b[1] + b[4] / 2 + b[2] * .9 + (b[2] + b[5]) * .02, el: <Kotak b={b} /> as React.ReactNode })); if (g.s) { const m = g.b.length ? Math.max(...satuan.map(s => s.d)) : 0; satuan.push({ k: `${i}-s`, d: g.b.length ? m + .01 : 6.95, el: g.s(P) }); } return satuan; }).sort((a, b) => a.d - b.d).map(s => <g key={s.k}>{s.el}</g>)}
  </svg>;
});
