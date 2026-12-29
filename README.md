# cpns-tryout-fe

Tampilan web Jitu. Next.js 16, Tailwind 4. Memakai PNPM dan Node 24.

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Buka http://localhost:3000. Semua alamat `/api` diteruskan ke backend di `API_URL`, jadi jalankan juga `cpns-tryout-be`.

Sebelum menganggap perubahan selesai: `pnpm lint`, `pnpm typecheck`, `pnpm build`.

Warna, ukuran huruf, dan sudut diatur di `app/globals.css` sesuai brand identity Jitu.

Rilis ke VPS lewat branch `development`. Caranya ada di `deploy/VPS.md` di repo cpns-tryout-be.
