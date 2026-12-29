'use client';

import { RotateCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ApiError } from '@/lib/api';
import { Button } from './ui/button';
import { Notice } from './ui/notice';
import { panelClass } from './ui/panel';
import { SkeletonPanel, SkeletonText } from './ui/skeleton';

type Props<T> = { swr: { data: T | undefined; error: unknown; mutate: () => Promise<unknown> }; skeleton?: React.ReactNode; children: (data: T) => React.ReactNode };

/** Kerangka yang sudah terlanjur tampil bertahan sebentar, supaya tidak hanya berkedip di koneksi cepat. */
const HOLD = 350;

/** Keadaan memuat dan galat yang sama untuk semua halaman. Data lama tetap tampil saat pembaruan gagal. */
export function Loaded<T>({ swr: { data, error, mutate }, skeleton, children }: Props<T>) {
  const [holding, setHolding] = useState(data === undefined);
  useEffect(() => {
    if (!holding) return;
    const timer = setTimeout(() => setHolding(false), HOLD);
    return () => clearTimeout(timer);
  }, [holding]);

  if (data !== undefined && !holding) return children(data);
  if (!error || holding)
    return (
      <div role="status">
        <span className="sr-only">Sedang memuat…</span>
        <div aria-hidden>{skeleton ?? <SkeletonPanel><SkeletonText lines={4} /></SkeletonPanel>}</div>
      </div>
    );
  const missing = error instanceof ApiError && error.status === 404;
  return (
    <div className={`${panelClass} animate-muncul space-y-4`}>
      <Notice tone="galat">{missing ? 'Yang kamu cari tidak ada, atau bukan milik akun ini.' : error instanceof ApiError ? error.message : 'Halaman gagal dimuat.'}</Notice>
      {!missing && <Button variant="kedua" onClick={() => void mutate()}><RotateCw aria-hidden size={18} strokeWidth={1.75} />Coba lagi</Button>}
    </div>
  );
}
