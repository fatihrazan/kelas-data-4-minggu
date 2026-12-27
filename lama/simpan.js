// Progres: langsung ke browser, lalu ke penyimpanan akun kalau tersedia. Yang terbaru menang.
const Simpan = (() => {
  const K = 'kelas-data-v1', st = {}, antre = {}, label = document.getElementById('simpan');
  try { Object.assign(st, JSON.parse(localStorage.getItem(K) || '{}')); } catch {}
  let kol = null, ubah = () => {};
  const lokal = () => { try { localStorage.setItem(K, JSON.stringify(st)); return true; } catch { return false; } };
  const sibuk = {};
  async function kirim(id) {
    if (!kol || sibuk[id]) return;
    sibuk[id] = 1; const u = st[id]?.upd;
    try { await kol.doc(id).set(JSON.parse(JSON.stringify(st[id]))); label.textContent = 'Tersimpan di akunmu'; }
    catch { label.textContent = 'Tersimpan di browser ini'; }
    sibuk[id] = 0; if (st[id]?.upd !== u) jadwal(id);
  }
  const jadwal = id => { clearTimeout(antre[id]); antre[id] = setTimeout(() => kirim(id), 1200); };
  (async () => {
    try {
      const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
      const uid = db && user && await user.id();
      if (!uid) { label.textContent = 'Tersimpan di browser ini'; return; }
      const c = db.collection('data/users/' + uid);
      const s = await c.get();
      const ada = {};
      for (const d of s.docs) {
        const v = JSON.parse(JSON.stringify(d.data())); ada[d.id] = v.upd || 0;
        if ((v.upd || 0) > (st[d.id]?.upd || 0)) st[d.id] = v;
      }
      kol = c; lokal(); label.textContent = 'Tersimpan di akunmu';
      for (const id in st) if ((st[id].upd || 0) > (ada[id] || 0)) jadwal(id);
      if (s.docs.length) ubah();
    } catch { label.textContent = 'Tersimpan di browser ini'; }
  })();
  return {
    st, ambil: id => st[id] ??= { a: {} },
    catat(id) { st[id].upd = Date.now(); label.textContent = lokal() ? 'Tersimpan' : 'Belum tersimpan'; jadwal(id); },
    hapus(id) { st[id] = { a: {} }; this.catat(id); },
    saatBerubah: f => ubah = f
  };
})();
