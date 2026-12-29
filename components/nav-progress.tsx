'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/** Garis tipis di atas layar selama halaman berikutnya belum siap. Tidak terlihat kalau pindahnya cepat. */
export function NavProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    delete bar.current!.dataset.jalan;
  }, [pathname]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest('a') : null;
      if (!link || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || link.target || link.origin !== window.location.origin || link.pathname === window.location.pathname) return;
      bar.current!.dataset.jalan = '';
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return <div ref={bar} aria-hidden className="jalan" />;
}
