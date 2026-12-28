'use client';

import { useEffect, useState } from 'react';
import { remainingUntil } from './clock';

/** Sisa waktu menurut jam server, jadi jam perangkat yang salah tidak berpengaruh. */
export function useRemaining(endsAt: string, every = 250) {
  const [remaining, setRemaining] = useState(() => remainingUntil(endsAt));
  useEffect(() => {
    const timer = setInterval(() => setRemaining(remainingUntil(endsAt)), every);
    return () => clearInterval(timer);
  }, [endsAt, every]);
  return remaining;
}
