'use client';

import { useEffect, useRef } from 'react';

/** Isi datang dari bawah saat digulir ke sana. Isinya sudah ada di HTML server, dan yang sudah terlihat tidak digerakkan. */
export function Reveal({ className, delay = 0, children }: { className?: string; delay?: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.muncul = 'tunggu';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry!.isIntersecting) return;
      el.dataset.muncul = 'ya';
      observer.disconnect();
    }, { rootMargin: '0px 0px -10% 0px' });
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.muncul;
    };
  }, []);
  return <div ref={ref} className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</div>;
}
