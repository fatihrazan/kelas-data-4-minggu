// Python (Pyodide 0.28.3) di Web Worker, dengan cadangan di halaman kalau worker ditolak.
// Folder py/ berisi mesin Python, pustaka standar, pandas, scipy, dan scikit-learn sebagai file terbuka,
// karena halaman tidak boleh mengunduh dari situs lain. stdlib.json = {jalur: isi}, paket = {teks:{jalur: isi}, modul:[[tujuan, file]]}.
const DASAR = new URL('../py/', document.baseURI.split('#')[0]).href;
// Fungsi ini dikirim ke worker sebagai teks, jadi tidak boleh memakai variabel luar.
function intiPython(skrip, kabar) {
  let py, c; const ada = {};
  const ambil = async u => { for (let k = 0; ; k++) try { const r = await fetch(c + u); if (!r.ok) throw new Error('unduhan ' + r.status); return r; } catch (e) { if (k > 1) throw new Error('Unduhan terputus (' + u + ')'); } };
  // Susun pustaka standar menjadi zip tanpa kompresi, bentuk yang dibaca Python saat mulai
  function susunZip(isi) {
    const T = new Int32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? n >>> 1 ^ 0xEDB88320 : n >>> 1; return n; });
    const e = new TextEncoder(), b = [], pusat = []; let pos = 0, n = 0;
    for (const [nama, t] of Object.entries(isi)) {
      const a = e.encode(nama), d = e.encode(t); let r = -1; for (let i = 0; i < d.length; i++) r = r >>> 8 ^ T[(r ^ d[i]) & 255]; r = (r ^ -1) >>> 0;
      const kepala = (sig, x) => { const v = new DataView(new ArrayBuffer(sig === 0x04034b50 ? 30 : 46)); let o = 0; const h = z => { v.setUint16(o, z, true); o += 2; }, w = z => { v.setUint32(o, z, true); o += 4; }; w(sig); if (x) h(20); h(20); h(0x800); h(0); h(0); h(0x5a21); w(r); w(d.length); w(d.length); h(a.length); h(0); if (x) { h(0); h(0); h(0); w(0); w(pos); } return new Uint8Array(v.buffer); };
      pusat.push(kepala(0x02014b50, 1), a); b.push(kepala(0x04034b50), a, d); pos += 30 + a.length + d.length; n++;
    }
    const p = pusat.reduce((s, x) => s + x.length, 0), v = new DataView(new ArrayBuffer(22)); v.setUint32(0, 0x06054b50, true); v.setUint16(8, n, true); v.setUint16(10, n, true); v.setUint32(12, p, true); v.setUint32(16, pos, true);
    return new Blob([...b, ...pusat, v.buffer]);
  }
  async function paket(nama, label) {
    if (ada[nama]) return; kabar('Memuat ' + label + '…');
    const p = await (await ambil(nama + '.json')).json(), root = '/lib/python3.13/', dir = new Set();
    const tulis = (f, d) => { f = f[0] === '/' ? f : root + f; const m = f.slice(0, f.lastIndexOf('/')); if (!dir.has(m)) { py.FS.mkdirTree(m); dir.add(m); } py.FS.writeFile(f, d); };
    for (const f in p.teks) tulis(f, p.teks[f]);
    let dapat = 0; const antre = [...p.modul];
    await Promise.all(Array.from({ length: 8 }, async () => { for (let m; m = antre.shift();) { const d = new Uint8Array(await (await ambil(m[1])).arrayBuffer()); tulis(m[0], d); dapat += d.length; kabar('Memuat ' + label + '… ' + Math.round(dapat / p.ukuran * 100) + '%'); } }));
    py.runPython('import importlib; importlib.invalidate_caches()'); ada[nama] = 1;
  }
  return async function (m) {
    if (m.op === 'mulai') {
      c = m.dasar; kabar('Menyiapkan Python. Hanya lama saat pertama dibuka.');
      const [std] = await Promise.all([ambil('stdlib.json').then(r => r.json()), skrip(c + 'pyodide.js')]);
      const zip = URL.createObjectURL(susunZip(std));
      py = await loadPyodide({ indexURL: c, stdLibURL: zip }); URL.revokeObjectURL(zip);
      await paket('inti', 'pandas dan matplotlib');
      kabar('Menyiapkan ruang latihan…'); py.runPython(m.kode);
      return 'siap';
    }
    if (m.op === 'berkas') { py.FS.writeFile(m.nama, m.isi); return 'ok'; }
    if (m.op === 'panggil') {
      const teks = m.arg.filter(a => typeof a === 'string').join('\n').replace(/\\n/g, '\n');
      if (/\b(import|from)\s+(scipy|sklearn)/.test(teks) || /\bmethod\s*=\s*["'](spearman|kendall)|\.sem\(|kind\s*=\s*["'](kde|density)|\.kde\(/.test(teks)) await paket('scipy', 'pustaka statistik');
      if (/\b(import|from)\s+sklearn/.test(teks)) await paket('sklearn', 'pustaka machine learning');
      kabar('');
      const f = py.globals.get(m.fn);
      try { return f(...m.arg); } finally { f.destroy(); }
    }
  };
}
const Py = (() => {
  let w, siap, no = 0, tunggu = new Map(), berkas = new Set(), kode;
  const papan = document.getElementById('py');
  const kabar = t => { papan.hidden = !t; papan.textContent = t; };
  const isiWorker = () => `self.onunhandledrejection=e=>postMessage({mati:String(e.reason&&e.reason.message||e.reason)});
const inti=(${intiPython})(async u=>importScripts(u),t=>postMessage({kabar:t}));
onmessage=async e=>{try{postMessage({id:e.data.id,hasil:await inti(e.data)})}catch(x){postMessage({id:e.data.id,galat:String(x&&x.message||x).slice(-600)})}}`;
  function viaWorker() {
    const wk = new Worker(URL.createObjectURL(new Blob([isiWorker()], { type: 'text/javascript' })));
    const gagal = p => { for (const t of tunggu.values()) t[1](new Error(p)); tunggu.clear(); };
    wk.onmessage = ({ data: d }) => {
      if ('kabar' in d) return kabar(d.kabar);
      if ('mati' in d) return gagal(d.mati);
      const t = tunggu.get(d.id); if (!t) return; tunggu.delete(d.id);
      'galat' in d ? t[1](new Error(d.galat)) : t[0](d.hasil);
    };
    wk.onerror = e => { e.preventDefault?.(); gagal('worker'); };
    return { kirim: m => new Promise((a, b) => { m.id = ++no; tunggu.set(m.id, [a, b]); wk.postMessage(m); }), henti: () => { wk.terminate(); gagal('dihentikan'); } };
  }
  const viaHalaman = () => ({ henti: null, kirim: intiPython(u => new Promise((a, b) => { const s = document.createElement('script'); s.src = u; s.onload = a; s.onerror = () => b(new Error('unduhan')); document.head.append(s); }), kabar) });
  async function mulai() {
    kode ??= await (await fetch('runner.txt')).text();
    berkas.clear();
    const m = () => ({ op: 'mulai', dasar: DASAR, kode });
    try { w = viaWorker(); await w.kirim(m()); }
    catch (e) {
      if (e.message === 'dihentikan') throw e;
      try { w = viaHalaman(); await w.kirim(m()); }
      catch (e2) { kabar(''); throw new Error('Python gagal dimuat (' + e2.message + '). Periksa koneksi internet, lalu coba lagi.'); }
    }
    kabar('');
  }
  const siapkan = () => siap ??= mulai().catch(e => { siap = null; throw e; });
  return {
    siapkan,
    async berkas(nama, isi) { await siapkan(); await w.kirim({ op: 'berkas', nama, isi }); },
    async data(daftar) {
      await siapkan();
      for (const n of daftar) if (!berkas.has(n)) {
        const r = await fetch('data/' + n); if (!r.ok) throw new Error('Data ' + n + ' gagal dimuat');
        await w.kirim({ op: 'berkas', nama: n, isi: new Uint8Array(await r.arrayBuffer()) }); berkas.add(n);
      }
    },
    async panggil(fn, ...arg) { await siapkan(); return JSON.parse(await w.kirim({ op: 'panggil', fn, arg })); },
    bisaHenti: () => !!w?.henti,
    henti() { w?.henti?.(); siap = null; kabar(''); siapkan().catch(() => {}); }
  };
})();
