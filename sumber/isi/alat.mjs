// Pembantu penulisan isi. Soal pertama tiap sesi menjadi "coba dulu" sebelum materi.
export const R = String.raw;
export const sh = (q, sel, sol, h, salah = [], v) => ({ t: 'sheet', q, sel, sol, h, salah, v });
export const pv = (q, kunci, h, v) => ({ t: 'pivot', q, kunci, h, v });
export const sql = (q, sol, h, salah = [], v, x = {}) => ({ t: 'sql', q, sol, h, salah, v, ...x });
export const py = (q, s, sol, h, salah = [], v, x = {}) => ({ t: 'py', q, s, sol, h, salah, v, ...x });
export const pil = (q, o, a, e, k) => ({ t: 'pil', q, o, a, e, k });
export const kasus = (q, o, d) => ({ t: 'kasus', q, o, d });
export const tulis = (q, rubrik, c) => ({ t: 'tulis', q, rubrik, c });
export const ketik = (q, a, h, e, salah = []) => ({ t: 'ketik', q, a, h, e, salah });
export const isian = (q, hit, h, x = {}) => ({ t: 'isi', q, hit, h, ...x });
export const S = {
  sumifs: ['Fungsi SUMIFS, Microsoft Support', 'https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b'],
  pivot: ['Membuat PivotTable, Microsoft Support', 'https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576'],
  join: ['Joins Between Tables, dokumentasi PostgreSQL', 'https://www.postgresql.org/docs/current/tutorial-join.html'],
  window: ['Window Functions, dokumentasi PostgreSQL', 'https://www.postgresql.org/docs/current/tutorial-window.html'],
  duckdb: ['DuckDB di browser, dokumentasi DuckDB', 'https://duckdb.org/docs/current/clients/wasm/overview'],
  groupby: ['Group by: split-apply-combine, dokumentasi pandas', 'https://pandas.pydata.org/docs/user_guide/groupby.html'],
  merge: ['Merge, join, concatenate, dokumentasi pandas', 'https://pandas.pydata.org/docs/user_guide/merging.html'],
  numpy: ['NumPy: the absolute basics for beginners', 'https://numpy.org/doc/stable/user/absolute_beginners.html'],
  bs4: ['Dokumentasi Beautiful Soup', 'https://www.crummy.com/software/BeautifulSoup/bs4/doc/'],
  openintro: ['OpenIntro Statistics, buku gratis', 'https://www.openintro.org/book/os/'],
  bintang: ['Star schema, Microsoft Learn', 'https://learn.microsoft.com/en-us/power-bi/guidance/star-schema'],
  calculate: ['Fungsi CALCULATE, Microsoft Learn', 'https://learn.microsoft.com/en-us/dax/calculate-function-dax'],
  dasbor: ['Best practices for dashboards, Tableau Help', 'https://help.tableau.com/current/pro/desktop/en-us/dashboards_best_practices.htm'],
  tabpub: ['Tentang Tableau Public', 'https://public.tableau.com/app/about'],
  pbi: ['Mendapatkan Power BI Desktop, Microsoft Learn', 'https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-get-the-desktop'],
};
