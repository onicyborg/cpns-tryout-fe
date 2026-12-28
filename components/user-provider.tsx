'use client';

import { ServerCrash } from 'lucide-react';
import { createContext, useContext, useEffect } from 'react';
import useSWR, { mutate, SWRConfig } from 'swr';
import { ApiError, get } from '@/lib/api';
import { StatusPage } from './status-page';
import { Button } from './ui/button';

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

export function UserProvider({ children }: { children: React.ReactNode }) {
  return (
    <SWRConfig value={{ fetcher: get, shouldRetryOnError: shouldRetry, errorRetryCount: 5, onError }}>
      <Gate>{children}</Gate>
    </SWRConfig>
  );
}

function Gate({ children }: { children: React.ReactNode }) {
  const { data: user, error, mutate } = useSWR<User, ApiError>('/me');
  const signedOut = error?.status === 401;
  useEffect(() => {
    if (!signedOut) return;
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
  return <p role="status" className="grid min-h-dvh place-content-center text-abu">Sedang memuat…</p>;
}
