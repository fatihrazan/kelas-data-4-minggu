#!/bin/sh
# Menyusun isi, membangun situs, lalu menaruh hasilnya di folder tujuan (akar repo).
# Pakai: sh alat/rakit.sh ../
set -e
cd "$(dirname "$0")/.."; T="${1:-..}"
node alat/susun.mjs && npx next build
rm -rf "$T/_next" "$T/sesi" "$T/proyek" "$T/studio" "$T/revisi" "$T/ujian" "$T/buku" "$T/akun" "$T/isi" "$T/materi" "$T/img" "$T/data" "$T/404" "$T/_not-found"
[ -f "$T/konfigurasi.json" ] && cp "$T/konfigurasi.json" out/konfigurasi.json
cp -R out/. "$T/"; touch "$T/.nojekyll"
