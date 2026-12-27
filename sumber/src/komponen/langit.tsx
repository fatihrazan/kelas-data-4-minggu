const BINTANG = Array.from({ length: 46 }, (_, i) => { const a = (i * 97.13 + 13) % 100, b = (i * 61.7 + 29) % 100; return [a, b, i % 7 === 0 ? 2.6 : i % 3 === 0 ? 1.7 : 1.1]; });
export function Awan({ className, id }: { className?: string; id: string }) {
  return <svg viewBox="0 0 260 96" className={className} aria-hidden><defs><linearGradient id={id} x1="0" x2=".25" y1="0" y2="1"><stop offset="0" stopColor="#fff4e2" /><stop offset=".55" stopColor="#f3dcd6" /><stop offset="1" stopColor="#a99be0" /></linearGradient></defs>
    <path fill={`url(#${id})`} d="M26 84c-16 0-24-9-22-19 2-9 12-14 22-12 1-13 14-21 28-18 7-17 28-26 48-20 13 4 21 12 25 21 14-8 34-4 41 9 15-6 32 1 36 13 14-3 28 2 31 11 3 9-7 15-21 15z" /></svg>;
}
export function Bintang() { return <div aria-hidden className="absolute inset-0 overflow-hidden">{BINTANG.map(([x, y, r], i) => <i key={i} className="absolute rounded-full bg-[#ffe9b0]" style={{ left: x + '%', top: y + '%', width: r * 1.6, height: r * 1.6, opacity: .35 + (i % 5) * .13 }} />)}</div>; }
