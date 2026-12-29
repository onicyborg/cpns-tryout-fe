import type { NextConfig } from 'next';

const dev = process.env.NODE_ENV === 'development';
/** Skrip langsung di halaman masih diizinkan karena halaman statis Next.js memakainya. Yang dari situs lain tidak. */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${dev ? ' ws:' : ''}`,
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const config: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  // Lencana development menutupi tombol Selesai ujian dan menu bawah.
  devIndicators: false,
  turbopack: { root: import.meta.dirname },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
        ],
      },
      // Jawaban /api membawa aturannya sendiri dari backend, yang lebih ketat untuk gambar SVG.
      { source: '/((?!api/).*)', headers: [{ key: 'Content-Security-Policy', value: csp }] },
    ];
  },
};
export default config;
