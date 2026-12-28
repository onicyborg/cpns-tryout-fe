'use client';

import { useSyncExternalStore } from 'react';

const never = () => () => {};

/** Nilai yang hanya ada di browser. `undefined` selama halaman masih disiapkan server. */
export const useClientValue = <T extends string | null>(read: () => T): T | undefined => useSyncExternalStore<T | undefined>(never, read, () => undefined);
