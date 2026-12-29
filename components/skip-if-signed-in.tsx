'use client';

import { useEffect } from 'react';
import { checkSession } from '@/lib/session';

/** Pemakai yang sudah masuk tidak perlu mengisi formulir Masuk atau Daftar lagi. */
export function SkipIfSignedIn() {
  useEffect(() => {
    void checkSession().then((signedIn) => signedIn && window.location.replace('/beranda'));
  }, []);
  return null;
}
