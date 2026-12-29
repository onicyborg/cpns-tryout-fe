'use client';

import { ServerCrash } from 'lucide-react';
import { createContext, useContext, useEffect } from 'react';
import useSWR, { mutate, SWRConfig } from 'swr';
import { ApiError, get } from '@/lib/api';
import { rememberSession } from '@/lib/session';
import { StatusPage } from './status-page';
import { Button } from './ui/button';
import { Skeleton, SkeletonPanel, SkeletonText } from './ui/skeleton';

export type User = { id: string; name: string; email: string; role: 'USER' | 'ADMIN' };
const UserContext = createContext<User | null>(null);

export function useUser() {
  const user = useContext(UserContext);
  if (!user) throw new Error('useUser hanya bisa dipakai di dalam UserProvider');
  return user;
}

/** Sesi yang berakhir di halaman mana pun membuat Gate mengarahkan ke halaman masuk. */
const onError = (e: unknown, key: string) => {
  if (key !== '/me' && e instanceof ApiError && e.status === 401) void mutate('/me');
};

const shouldRetry = (e: unknown) => !(e instanceof ApiError) || e.status === 0 || e.status >= 500;

/** `menu` menampilkan kerangka dengan menu samping selama sesinya diperiksa. */
export function UserProvider({ menu, children }: { menu?: boolean; children: React.ReactNode }) {
  return (
    <SWRConfig value={{ fetcher: get, shouldRetryOnError: shouldRetry, errorRetryCount: 5, onError }}>
      <Gate menu={menu}>{children}</Gate>
    </SWRConfig>
  );
}

function Gate({ menu, children }: { menu?: boolean; children: React.ReactNode }) {
  const { data: user, error, mutate } = useSWR<User, ApiError>('/me');
  const signedOut = error?.status === 401;
  const name = user?.name;
  useEffect(() => {
    if (name && !signedOut) rememberSession(name);
  }, [name, signedOut]);
  useEffect(() => {
    if (!signedOut) return;
    rememberSession(null);
    const { pathname, search } = window.location;
    window.location.replace(pathname === '/beranda' ? '/masuk' : `/masuk?kembali=${encodeURIComponent(pathname + search)}`);
  }, [signedOut]);

  // Data lama tetap ditampilkan saat koneksi terganggu.
  if (user && !signedOut) return <UserContext value={user}>{children}</UserContext>;
  if (error && !signedOut)
    return (
      <StatusPage icon={ServerCrash} tone="merah" title="Server sedang bermasalah" text="Jawaban yang sudah tersimpan tetap aman. Tunggu sebentar, lalu coba lagi.">
        <Button onClick={() => void mutate()}>Coba lagi</Button>
      </StatusPage>
    );
  if (!menu) return <p role="status" className="grid min-h-dvh place-content-center text-abu">Sedang memuat…</p>;
  return (
    <div role="status" className="lg:flex">
      <span className="sr-only">Sedang memuat…</span>
      <div aria-hidden className="h-[57px] border-b border-garis bg-kartu lg:h-dvh lg:w-64 lg:shrink-0 lg:border-0 lg:bg-malam" />
      <div aria-hidden className="grow px-4 pt-6 lg:px-12 lg:pt-10">
        <div className="mx-auto max-w-[1120px] space-y-5">
          <Skeleton className="h-10 w-56" />
          <SkeletonPanel><SkeletonText lines={4} /></SkeletonPanel>
          <SkeletonPanel><SkeletonText lines={3} /></SkeletonPanel>
        </div>
      </div>
    </div>
  );
}
