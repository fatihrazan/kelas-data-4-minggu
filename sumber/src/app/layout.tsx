import './globals.css'; import type { Metadata, Viewport } from 'next'; import { Kerangka } from '@/komponen/kerangka';
export const metadata: Metadata = { title: { default: 'Kepulauan Data', template: '%s · Kepulauan Data' }, description: 'Belajar analisis data lewat tujuh proyek bisnis selama 16 minggu.', icons: { icon: '/kelas-data-4-minggu/ikon.svg' } };
export const viewport: Viewport = { themeColor: '#08002e', width: 'device-width', initialScale: 1 };
export default function L({ children }: { children: React.ReactNode }) { return <html lang="id"><body><Kerangka>{children}</Kerangka></body></html>; }
