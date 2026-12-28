'use client';

import useSWRInfinite from 'swr/infinite';
import type { Page } from './types';

/** Daftar panjang yang ditambah lewat tombol "Tampilkan lagi". */
export function usePages<T>(path: string) {
  const swr = useSWRInfinite<Page<T>>((index) => `${path}${path.includes('?') ? '&' : '?'}page=${index + 1}`, { revalidateFirstPage: true, keepPreviousData: true });
  const items = swr.data?.flatMap((p) => p.items) ?? [];
  const total = swr.data?.at(-1)?.total ?? 0;
  const loadingMore = swr.size > (swr.data?.length ?? 0) && !swr.error;
  return { swr, items, total, loadingMore, more: items.length < total ? () => void swr.setSize(swr.size + 1) : null };
}
