import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
import { themeScript } from '@/lib/theme-script';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: { default: 'Jitu, latihan SKD CPNS', template: '%s | Jitu' },
  description: 'Cepat, tepat, paham caranya.',
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#161B3D' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Skrip tema menambah atribut di <html> sebelum React berjalan.
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
