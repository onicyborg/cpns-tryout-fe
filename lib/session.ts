'use client';

import { useSyncExternalStore } from 'react';
import { ApiError, get } from './api';
import { KEY } from './session-script';

const root = () => document.documentElement;

/** Mengingat nama pemakai di perangkat ini, atau `null` kalau tidak ada yang masuk. Hanya untuk tampilan, bukan izin. */
export function rememberSession(name: string | null) {
  try {
    localStorage.setItem(KEY, name ?? '');
  } catch {
    // Penyimpanan browser ditolak: halaman depan memeriksa ulang di kunjungan berikutnya.
  }
  if (name) root().dataset.masuk = name;
  else delete root().dataset.masuk;
}

/** Memastikan catatan tadi masih benar. Pengunjung yang sudah pasti belum masuk tidak perlu bertanya ke server. */
export async function checkSession(): Promise<boolean> {
  try {
    if (localStorage.getItem(KEY) === '') return false;
  } catch {
    // Tidak ada catatan, jadi tanyakan ke server.
  }
  try {
    rememberSession((await get<{ name: string }>('/me')).name);
    return true;
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) rememberSession(null);
    return false;
  }
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributeFilter: ['data-masuk'] });
  return () => observer.disconnect();
}
export const useSessionName = () => useSyncExternalStore(subscribe, () => root().dataset.masuk, () => undefined);
