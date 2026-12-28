'use client';

import { ApiError } from '@/lib/api';
import { Button } from './ui/button';
import { Notice } from './ui/notice';
import { panelClass } from './ui/panel';

type Props<T> = { swr: { data: T | undefined; error: unknown; mutate: () => Promise<unknown> }; children: (data: T) => React.ReactNode };

/** Keadaan memuat dan galat yang sama untuk semua halaman. Data lama tetap tampil saat pembaruan gagal. */
export function Loaded<T>({ swr: { data, error, mutate }, children }: Props<T>) {
  if (data !== undefined) return children(data);
  if (!error)
    return (
      <div role="status" className="space-y-5">
        <span className="sr-only">Sedang memuat…</span>
        {[24, 48].map((h) => <div key={h} aria-hidden className="rounded-panel border border-garis bg-putih" style={{ height: h * 4 }} />)}
      </div>
    );
  const missing = error instanceof ApiError && error.status === 404;
  return (
    <div className={`${panelClass} space-y-4`}>
      <Notice tone="galat">{missing ? 'Yang kamu cari tidak ada, atau bukan milik akun ini.' : error instanceof ApiError ? error.message : 'Halaman gagal dimuat.'}</Notice>
      {!missing && <Button variant="kedua" onClick={() => void mutate()}>Coba lagi</Button>}
    </div>
  );
}
