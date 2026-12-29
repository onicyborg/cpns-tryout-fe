'use client';

import { useEffect, useState, type RefObject } from 'react';

/** Menjadi true sekali, saat elemennya pertama kali terlihat. */
export function useInView(ref: RefObject<Element | null>, threshold = 0.3) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (seen) return;
    const observer = new IntersectionObserver(([entry]) => entry!.isIntersecting && setSeen(true), { threshold });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [ref, seen, threshold]);
  return seen;
}
