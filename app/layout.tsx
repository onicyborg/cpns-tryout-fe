import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
import type { Metadata, Viewport } from 'next';

export const metadata: Metadata = {
  title: { default: 'Jitu, latihan SKD CPNS', template: '%s | Jitu' },
  description: 'Cepat, tepat, paham caranya.',
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#3B3FBF' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
