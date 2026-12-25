/* ---------- Ujian ---------- */
let muatan = null; // {n, info} dataset yang sedang ada di Python
const normal = s => String(s ?? '').trim().toLowerCase().replace(/^["'`]+|["'`.]+$/g, '').replace(/\s+/g, ' ');
function bacaAngka(s) { // semua tafsir wajar: 27,5 / 27.5 / 31.994 / 31,994
  s = String(s ?? '').replace(/rp|\$|%|hari|poin|\s/gi, '').replace('−', '-'); if (!/^-?[\d.,]+$/.test(s)) return [];
  const c = new Set();
  if (/^-?\d{1,3}([.,]\d{3})+$/.test(s)) c.add(+s.replace(/[.,]/g, ''));
  if ((s.match(/[.,]/g) || []).length <= 1) c.add(+s.replace(',', '.'));
  else { const i = Math.max(s.lastIndexOf('.'), s.lastIndexOf(',')); c.add(+(s.slice(0, i).replace(/[.,]/g, '') + '.' + s.slice(i + 1))); }
  return [...c].filter(Number.isFinite);
}
function cocokAngka(v, k, tol = .001) { return bacaAngka(v).some(x => Math.abs(x - k) <= Math.max(tol * Math.abs(k), 1e-9)); }
function pisahCSV(t) { const b = []; let r = [''], q = 0; const d = (t.split('\n')[0].match(/;/g) || []).length > (t.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
  for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { r[r.length - 1] += '"'; i++; } else q = 0; } else r[r.length - 1] += c; } else if (c === '"') q = 1; else if (c === d) r.push(''); else if (c === '\n') { b.push(r); r = ['']; } else if (c !== '\r') r[r.length - 1] += c; }
  if (r.join('')) b.push(r); return b; }
function bacaNotebook(teks) {
  const nb = JSON.parse(teks); if (!Array.isArray(nb.cells)) throw 0;
  const satu = x => Array.isArray(x) ? x.join('') : x || ''; const jwb = {}; let isi = '', nGrafik = 0;
  for (const c of nb.cells) {
    const src = satu(c.source); let out = '';
    for (const o of c.outputs || []) { out += satu(o.text) || satu(o.data?.['text/plain']) || (o.ename ? o.ename + ': ' + o.evalue : ''); if (o.data?.['image/png']) { nGrafik++; out += '\n[grafik]'; } }
    isi += `\n[${c.cell_type}]\n${src.slice(0, 2500)}${out ? '\n[keluaran]\n' + out.slice(0, 900) : ''}\n`;
    if (c.cell_type === 'markdown') { const m = src.match(/JAWABAN\s+([A-Z]\d)\s*[:=]\s*([\s\S]+)/i); if (m) { const l = src.split(/(?=JAWABAN\s+[A-Z]\d\s*[:=])/i); for (const p of l) { const z = p.match(/^JAWABAN\s+([A-Z]\d)\s*[:=]\s*([\s\S]+)/i); if (z) jwb[z[1].toUpperCase()] = z[2].trim(); } } }
    else for (const m of out.matchAll(/JAWABAN\s+([A-Z]\d)\s*[:=]\s*(.+)/gi)) jwb[m[1].toUpperCase()] = m[2].trim();
  }
  return { jwb, isi: isi.slice(0, 26000), sel: nb.cells.length, grafik: nGrafik };
}
function halUjian(u) {
  const id = 'ujian-' + u.n, d = Simpan.ambil(id); d.jwb ??= {}; let prediksi = null, sudah = muatan?.n === u.n;
  const bukan = u.soal.filter(s => s.t !== 'prediksi');
  isi.innerHTML = `<section class="band hijau"><h1>Ujian ${u.n}: ${u.judul}</h1><p>${u.cerita}</p><p>${fTgl(tgl(u.hari))}. Waktu 2 jam, tanpa AI. Contekan dan dokumentasi resmi boleh dibuka.</p><div class="baris" style="margin-top:20px"><button class="utama" id="jam" style="margin:0"></button></div></section>
  <div class="band"><div class="tata"><div id="hasil"></div>
  <section><h2>Materi yang diuji</h2><p style="margin:8px 0 12px">Ulangi dulu yang masih ragu sebelum menyalakan waktu.</p><div class="baris">${[6, 5, 4, 3, 2, 1].map(k => hari(u.hari - k)).filter(Boolean).map(h => `<a class="tombol" href="#hari-${h.n}">${h.n}. ${h.judul}</a>`).join('')}</div></section>
  <section class="soal"><h2>1. Muat dataset</h2><p>Unduh <a href="${u.url}">${u.ds} dari Kaggle</a>, lalu pilih file <code>${u.berkas}</code> atau .zip aslinya. Kunci jawaban dihitung dari file ini, dan filenya tidak dikirim ke mana pun.</p>
  <div class="jatuh" id="jatuh"><label for="fds"><strong>Pilih atau jatuhkan file dataset</strong></label><input type="file" id="fds" accept=".csv,.zip"><div id="kds" class="keluar" style="width:100%"></div></div></section>
  <section class="soal"><h2>2. Kerjakan</h2><p>${md(u.aturan)}</p><p class="catatan">Kerjakan di Jupyter, Kaggle, atau di ruang kerja ini. Dataset tersedia sebagai <code>df</code>, dan variabelmu tetap ada antar jalan.</p>
  <div class="sel-kode tinggi" id="rk"></div><div class="baris"><button id="jrk">Jalankan</button></div><div class="keluar" id="krk"></div></section>
  <section class="soal"><h2>3. Isi jawaban</h2><p>Isi langsung di bawah, atau kirim file. Halaman ini membaca notebook <code>.ipynb</code> dan <code>.csv</code>.</p>
  <div class="kartu" style="display:grid;gap:12px"><label for="fj"><strong>Isi dari file</strong></label><input type="file" id="fj" accept=".ipynb,.csv"><div id="kj" class="keluar"></div>
  <details><summary>Format file</summary><div style="display:grid;gap:10px;margin-top:10px"><p><strong>Notebook:</strong> cetak tiap jawaban seperti ini. Untuk soal uraian, tulis di sel Markdown yang diawali <code>JAWABAN L2:</code>. Pilihan ganda cukup hurufnya.</p><pre id="pola" class="kode" style="margin:0;overflow-x:auto;font-size:13.5px"></pre><p><strong>CSV:</strong> dua kolom, <code>nomor</code> dan <code>jawaban</code>.</p><div><button id="salin">Salin pola notebook</button></div></div></details></div>
  <div id="form" style="display:grid;gap:24px"></div></section>
  <section class="soal"><h2>4. Kirim</h2><p class="catatan" id="ringkas"></p><div class="baris"><button class="utama" id="kirim">Kirim dan periksa</button></div><div class="keluar" id="kk"></div></section>
  <div class="kaki"><a class="tombol" href="#hari-${u.hari - 1}">Hari ${u.hari - 1}</a>${hari(u.hari + 1) ? `<a class="tombol" href="#hari-${u.hari + 1}">Hari ${u.hari + 1}</a>` : '<a class="tombol" href="#peta">Peta</a>'}</div></div></div>`;
  const catat = () => { Simpan.catat(id); ringkas(); };
  const terisi = s => s.t === 'prediksi' ? !!prediksi : String(d.jwb[s.id] ?? '').trim() !== '';
  const ringkas = () => { const n = u.soal.filter(terisi).length; $('#ringkas').textContent = `${n} dari ${u.soal.length} jawaban terisi.` + (sudah ? '' : ' Dataset belum dimuat.'); };
  // waktu
  const jam = $('#jam'), tik = () => { if (!jam.isConnected) return clearInterval(tm); if (!d.mulai) { jam.textContent = 'Mulai waktu 2 jam'; return; } const s = Math.round((d.mulai + 72e5 - Date.now()) / 1000); jam.textContent = s > 0 ? `Sisa ${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : 'Waktu habis, mulai lagi'; };
  const tm = setInterval(tik, 1000); tik();
  jam.onclick = () => { if (!d.mulai || Date.now() > d.mulai + 72e5) { d.mulai = Date.now(); catat(); tik(); } };
  // dataset
  const kds = $('#kds'), tunjuk = i => { kds.replaceChildren(); pesan(kds, 1, 'Dataset siap', `${angkaId(i.baris)} baris dan ${i.kolom.length} kolom. Sekarang tersedia sebagai \`df\`.`); };
  if (sudah) tunjuk(muatan.info);
  async function ds(f) {
    if (!f) return; kds.replaceChildren(); pesan(kds, 1, 'Membaca file…', `${angkaId(f.size / 1048576, 1)} MB`);
    try {
      const nama = 'unggahan' + (/\.zip$/i.test(f.name) ? '.zip' : '.csv');
      await Py.berkas(nama, new Uint8Array(await f.arrayBuffer()));
      const i = await Py.panggil('ruang_ujian', nama, u.berkas), kurang = u.wajib.filter(k => !i.kolom.includes(k));
      if (kurang.length) { muatan = null; sudah = false; kds.replaceChildren(); pesan(kds, 0, 'Ini bukan dataset yang diminta', 'Kolom yang tidak ditemukan: ' + kurang.join(', ') + '. Pastikan yang dipilih `' + u.berkas + '`.'); }
      else { muatan = { n: u.n, info: i }; sudah = true; if (kds.isConnected) tunjuk(i); }
    } catch (e) { muatan = null; sudah = false; kds.replaceChildren(); pesan(kds, 0, 'File belum bisa dibaca', e.message.split('\n').filter(Boolean).at(-1)); }
    ringkas();
  }
  $('#fds').onchange = e => ds(e.target.files[0]);
  const jt = $('#jatuh'); jt.ondragover = e => { e.preventDefault(); jt.classList.add('atas'); }; jt.ondragleave = () => jt.classList.remove('atas'); jt.ondrop = e => { e.preventDefault(); jt.classList.remove('atas'); ds(e.dataTransfer.files[0]); };
  // ruang kerja
  const jr = $('#jrk'), kr = $('#krk'); let er;
  const lari = () => jr.disabled || denganTombol(jr, 'Menjalankan…', async () => { if (!sudah) throw new Error('Muat datasetnya dulu di langkah 1.'); try { tampil(kr, await Py.panggil('sel', er.get())); } catch (e) { if (e.message === 'dihentikan') { muatan = null; sudah = false; kds.replaceChildren(); pesan(kds, 0, 'Pilih ulang datasetnya', 'Python dimulai dari awal setelah dihentikan.'); ringkas(); } throw e; } }, kr);
  er = editor($('#rk'), d.kode ?? 'df.head()', v => { d.kode = v; Simpan.catat(id); }, lari); jr.onclick = lari;
  // form
  const form = $('#form');
  const gambarForm = () => {
    form.innerHTML = Object.entries(ASPEK).map(([k, [nama, b]]) => `<div style="display:grid;gap:22px"><h3>${nama} (${b} poin)</h3>${u.soal.filter(s => s.as === k).map(s => `<div style="display:grid;gap:9px" id="u-${s.id}"><label for="j-${s.id}"><strong>${s.id}.</strong> ${md(s.q)} <span class="catatan">${s.p} poin</span></label>${s.t === 'pil' ? `<div class="opsi" role="group">${s.o.map((o, i) => `<button data-s="${s.id}" data-p="${i}" aria-pressed="${d.jwb[s.id] === i}" class="${d.jwb[s.id] === i ? 'pilih' : ''}"><strong>${'ABCD'[i]}</strong><span>${md(o)}</span></button>`).join('')}</div>` : s.t === 'tulis' ? `<textarea id="j-${s.id}" data-j="${s.id}" rows="7">${esc(d.jwb[s.id] || '')}</textarea>` : s.t === 'prediksi' ? `<input type="file" id="j-${s.id}" accept=".csv"><div class="keluar" id="kp"></div>` : `<input type="text" id="j-${s.id}" data-j="${s.id}" style="max-width:320px" autocomplete="off" value="${esc(d.jwb[s.id] ?? '')}">`}</div>`).join('')}</div>`).join('');
    $$('[data-j]', form).forEach(e => e.oninput = () => { d.jwb[e.dataset.j] = e.value; catat(); });
    $$('[data-s]', form).forEach(b => b.onclick = () => { d.jwb[b.dataset.s] = +b.dataset.p; $$(`[data-s=${b.dataset.s}]`, form).forEach(x => { const y = x === b; x.classList.toggle('pilih', y); x.setAttribute('aria-pressed', y); }); catat(); });
    const fp = $('input[type=file]', form); if (fp) fp.onchange = async () => { prediksi = fp.files[0] || null; const kp = $('#kp'); kp.replaceChildren(); if (prediksi) pesan(kp, 1, 'File prediksi dipilih', prediksi.name + ', dinilai saat dikirim.'); ringkas(); };
  }; gambarForm();
  const pola = bukan.filter(s => s.t !== 'tulis').map(s => `print("JAWABAN ${s.id}:", ${s.t === 'pil' ? '"A"' : '...'})`).join('\n'); $('#pola').textContent = pola;
  $('#salin').onclick = async e => { try { await navigator.clipboard.writeText(pola); e.target.textContent = 'Tersalin'; } catch { getSelection().selectAllChildren($('#pola')); e.target.textContent = 'Tekan Ctrl + C'; } };
  $('#fj').onchange = async e => {
    const f = e.target.files[0], kj = $('#kj'); if (!f) return; kj.replaceChildren(); let j = {}, info = '';
    try {
      const t = await f.text();
      if (/\.ipynb$/i.test(f.name)) { const nb = bacaNotebook(t); j = nb.jwb; d.nb = nb.isi; info = `Notebook berisi ${nb.sel} sel dan ${nb.grafik} grafik. Isinya ikut dibaca saat menilai uraian.`; }
      else { const b = pisahCSV(t), h = b[0].map(normal), a = h.indexOf('nomor'), c = h.indexOf('jawaban'); if (a < 0 || c < 0) return void pesan(kj, 0, 'Kolomnya belum sesuai', 'File CSV harus punya kolom `nomor` dan `jawaban`. File prediksi ujian 3 dipilih di soal K3.'); for (const r of b.slice(1)) if (r[a]) j[r[a].trim().toUpperCase()] = r[c]; }
    } catch { return void pesan(kj, 0, 'File belum bisa dibaca', 'Pastikan filenya notebook Jupyter atau CSV yang utuh.'); }
    const masuk = [], tolak = [];
    for (const s of bukan) if (s.id in j) { let v = String(j[s.id]).trim(); if (s.t === 'pil') { const i = 'ABCD'.indexOf(v[0]?.toUpperCase()); if (i < 0 || v.length > 2) { tolak.push(s.id); continue; } v = i; } d.jwb[s.id] = v; masuk.push(s.id); }
    gambarForm(); catat(); if (prediksi) { prediksi = null; ringkas(); }
    pesan(kj, masuk.length || info ? 1 : 0, masuk.length ? masuk.length + ' jawaban terisi: ' + masuk.join(', ') : 'Belum ada jawaban yang ditemukan', info, masuk.length ? 'Cek lagi di bawah sebelum mengirim.' : 'Cetak jawaban dengan pola `JAWABAN K1: ...`, simpan notebooknya, lalu pilih lagi.', tolak.length && 'Pilihan ganda harus berupa huruf A sampai D: ' + tolak.join(', '));
  };
  // kirim
  const kb = $('#kirim'), kk = $('#kk');
  kb.onclick = () => {
    const kosong = u.soal.filter(s => !terisi(s));
    if (kosong.length && !kb.dataset.ya) { kk.replaceChildren(); pesan(kk, 0, 'Masih ada yang kosong: ' + kosong.map(s => s.id).join(', '), 'Tekan sekali lagi untuk tetap mengirim. Yang kosong bernilai nol.'); kb.dataset.ya = 1; return; }
    delete kb.dataset.ya;
    denganTombol(kb, 'Memeriksa…', async () => {
      if (!sudah) throw new Error('Muat dataset di langkah 1 dulu. Kuncinya dihitung dari file itu.');
      const kunci = await Py.panggil('kunci_ujian', u.kunci), butir = {};
      for (const s of u.soal) {
        const v = d.jwb[s.id], ada = terisi(s);
        if (s.t === 'pil') butir[s.id] = { ok: v === s.a, p: v === s.a ? s.p : 0, jwb: ada ? 'ABCD'[v] : '', kunci: 'ABCD'[s.a] + '. ' + s.o[s.a], ket: s.e };
        else if (s.t === 'teks') { const ok = ada && normal(v) === normal(kunci[s.id]); butir[s.id] = { ok, p: ok ? s.p : 0, jwb: v || '', kunci: String(kunci[s.id]) }; }
        else if (s.t === 'angka') { const k = kunci[s.id], ok = ada && cocokAngka(v, k, s.tol); const per = !ok && ada && /persen/.test(s.q) && bacaAngka(v).some(x => x && Math.abs(x * 100 - k) <= .01 * Math.abs(k)); butir[s.id] = { ok, p: ok ? s.p : 0, jwb: v ?? '', kunci: angkaId(k, 2), ket: per ? 'Hitunganmu benar, tetapi yang diminta persen, bukan proporsi.' : ada && !ok && !bacaAngka(v).length ? 'Jawaban ini tidak terbaca sebagai angka.' : '' }; }
        else if (s.t === 'prediksi') {
          if (!prediksi) { butir[s.id] = { ok: false, p: 0, jwb: '', ket: 'File prediksi belum dipilih.' }; continue; }
          await Py.berkas('prediksi.csv', new Uint8Array(await prediksi.arrayBuffer())); let r; try { r = await Py.panggil('nilai_prediksi', 'prediksi.csv'); } catch { r = { salah: 'File prediksi tidak bisa dibaca sebagai CSV.' }; }
          const p = r.salah ? 0 : Math.round(Math.max(0, Math.min(1, (r.auc - .6) / .27)) * s.p * 10) / 10;
          butir[s.id] = { ok: p >= s.p * .6, p, jwb: prediksi.name, ket: r.salah || `ROC AUC ${angkaId(r.auc, 4)} pada ${angkaId(r.n)} nasabah uji.` + (r.biner ? ' Isi filemu hanya 0 dan 1. Kirim peluangnya supaya nilainya lebih tinggi.' : '') };
        } else butir[s.id] = { tulis: 1, p: 0, tunggu: ada, ok: ada ? null : false, ket: ada ? '' : 'Kosong.' };
      }
      d.fakta = kunci._fakta; d.hasil = hitung({ butir, ts: Date.now() });
      d.riwayat = [...(d.riwayat || []), { ts: d.hasil.ts, skor: d.hasil.skor, maks: d.hasil.maks }].slice(-10); catat(); kk.replaceChildren();
      gambarHasil(); $('#hasil').scrollIntoView();
      await nilaiTulis();
    }, kk);
  };
  function hitung(h) { h.aspek = {}; h.skor = 0; h.maks = 0; for (const s of u.soal) { const b = h.butir[s.id]; if (!b || b.tunggu) continue; const a = h.aspek[s.as] ??= [0, 0]; a[0] += b.p; a[1] += s.p; h.skor += b.p; h.maks += s.p; } h.skor = Math.round(h.skor * 10) / 10; return h; }
  async function nilaiTulis() {
    const q = u.soal.filter(s => d.hasil.butir[s.id]?.tunggu); if (!q.length || !sampel) return;
    const st = $('#tunggu'); if (st) st.textContent = 'Claude sedang menilai jawaban uraian…';
    try {
      const v = await sampel.json(`${GURU}\nNilai jawaban uraian ujian data science dengan adil dan konsisten. Periksa angka yang disebut siswa terhadap FAKTA. Angka salah atau karangan mengurangi nilai banyak. Jawaban generik tanpa bukti maksimal 40% dari nilai.\nKasus: ${u.cerita}\nAturan: ${u.aturan}\nFAKTA dari dataset: ${d.fakta}\n\n${q.map(s => `SOAL ${s.id} (maks ${s.p}): ${s.q}\nCiri jawaban baik: ${s.r}\n<siswa>${String(d.jwb[s.id]).slice(0, 6000)}</siswa>`).join('\n\n')}${d.nb ? '\n\nNotebook siswa sebagai bukti kerja:\n<siswa>' + d.nb + '</siswa>' : ''}\n\nBalas HANYA JSON: {"nilai":[{"id":"L2","skor":0,"alasan":"maksimal 60 kata: yang sudah tepat dan yang perlu diperbaiki"}]}`, { cache: false });
      for (const s of q) { const r = (v?.nilai || []).find(x => x?.id === s.id); if (!r || !Number.isFinite(+r.skor)) continue; const p = Math.max(0, Math.min(s.p, Math.round(+r.skor * 2) / 2)); d.hasil.butir[s.id] = { tulis: 1, p, ok: p >= s.p * .6, ket: String(r.alasan || '').slice(0, 900) }; }
      hitung(d.hasil); if (d.riwayat?.length) Object.assign(d.riwayat.at(-1), { skor: d.hasil.skor, maks: d.hasil.maks }); catat(); gambarHasil();
    } catch { if ($('#tunggu')) $('#tunggu').textContent = 'Claude belum bisa menilai uraian. Coba lagi dengan tombol di bawah.'; }
  }
  function gambarHasil() {
    const h = d.hasil, w = $('#hasil'); if (!w) return; if (!h) { w.replaceChildren(); return; }
    const tg = u.soal.some(s => h.butir[s.id]?.tunggu);
    const lemah = Object.entries(h.aspek).filter(([, [p, m]]) => m && p / m < .6).map(([k]) => ASPEK[k][0].toLowerCase());
    w.innerHTML = `<section style="display:grid;gap:18px;padding-bottom:26px;border-bottom:1px solid var(--garis)"><h2>Hasil</h2><div class="skor">${angkaId(h.skor, 1)}<span style="font-size:.38em;font-weight:500"> dari ${h.maks}</span></div>
    ${tg ? `<p id="tunggu">${sampel ? 'Jawaban uraian belum dinilai.' : 'Jawaban uraian dinilai oleh Claude, dan Claude belum tersedia di halaman ini. Nilai di atas hanya dari soal yang diperiksa otomatis.'}</p>${sampel ? '<div><button id="nilailagi">Nilai uraian</button></div>' : ''}` : ''}
    ${grafikAspek(h)}<p>${lemah.length ? 'Ulangi minggu ini: ' + lemah.join(', ') + '.' : tg ? '' : 'Semua kemampuan di atas 60%.'}</p>
    <div class="scroll" style="overflow-x:auto"><table><tr><th>Soal</th><th>Hasil</th><th>Penjelasan</th></tr>${u.soal.map(s => { const b = h.butir[s.id] || {}; return `<tr><td><strong>${s.id}</strong></td><td style="white-space:nowrap;color:var(${b.tunggu ? '--redup' : b.ok ? '--tua' : '--merah'})"><strong>${b.tunggu ? 'Menunggu' : (b.tulis || s.t === 'prediksi' ? 'Nilai' : b.ok ? 'Benar' : 'Salah')}</strong><br>${b.tunggu ? '' : angkaId(b.p, 1) + '/'}${s.p}</td><td>${b.kunci != null ? `${b.jwb !== '' ? 'Jawabanmu: ' + esc(b.jwb) : 'Kosong'}. <span ${b.ok ? '' : 'hidden data-kunci'}>Kunci: ${md(b.kunci)}.</span> ` : ''}<span ${b.ok || b.tulis || b.kunci == null || !s.e ? '' : 'hidden data-kunci'}>${md(b.ket || '')}</span></td></tr>`; }).join('')}</table></div>
    <div class="baris"><button id="bkunci">Tampilkan kunci yang salah</button>${d.riwayat?.length > 1 ? `<span class="catatan">Percobaan: ${d.riwayat.map(r => angkaId(r.skor, 1) + '/' + r.maks).join(', ')}</span>` : ''}</div></section>`;
    $('#bkunci').onclick = e => { $$('[data-kunci]', w).forEach(x => x.hidden = false); e.target.hidden = true; };
    const nl = $('#nilailagi'); if (nl) nl.onclick = () => denganTombol(nl, 'Menilai…', nilaiTulis, $('#kk'));
  }
  gambarHasil(); ringkas();
}
rute();
