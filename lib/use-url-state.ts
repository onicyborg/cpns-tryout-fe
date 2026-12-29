'use client';

import { useSearchParams } from 'next/navigation';

/** Pilihan tampilan yang ikut di alamat, supaya tetap sama setelah tombol Kembali atau muat ulang. Nilai awalnya ''. */
export function useUrlState<T extends string = string>(key: string, allowed?: readonly T[]) {
  const raw = (useSearchParams().get(key) ?? '') as T | '';
  const value = !allowed || allowed.includes(raw as T) ? raw : '';
  const set = (next: T | '') => {
    const params = new URLSearchParams(window.location.search);
    if (next) params.set(key, next);
    else params.delete(key);
    window.history.replaceState(null, '', `${window.location.pathname}${params.size ? `?${params}` : ''}`);
  };
  return [value, set] as const;
}
