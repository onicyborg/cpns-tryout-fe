import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
import { NavProgress } from '@/components/nav-progress';
import { SmoothScroll } from '@/components/smooth-scroll';
import { sessionScript } from '@/lib/session-script';
import { themeScript } from '@/lib/theme-script';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: { default: 'Jitu, latihan SKD CPNS', template: '%s | Jitu' },
  description: 'Cepat, tepat, paham caranya.',
  robots: { index: false, follow: false },
  // Kartu pratinjau saat tautan dibagikan. Gambarnya app/opengraph-image.png, judul dan keterangannya ikut tiap halaman.
  metadataBase: new URL('https://jitu.geats.web.id'),
  openGraph: { type: 'website', siteName: 'Jitu', locale: 'id_ID' },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#161B3D' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Skrip di <head> menambah atribut di <html> sebelum React berjalan.
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: sessionScript }} />
      </head>
      <body><NavProgress /><SmoothScroll />{children}</body>
    </html>
  );
}
