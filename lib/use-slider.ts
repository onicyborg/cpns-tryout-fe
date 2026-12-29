'use client';

import { useLayoutEffect, useRef } from 'react';

/**
 * Penanda pilihan yang meluncur ke pilihan aktif. Wadahnya `relative`, berisi satu `[data-geser]`
 * dan pilihan aktif yang ditandai aria-current atau aria-pressed.
 */
export function useSlider<T extends HTMLElement>(active: string) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const box = ref.current!;
    const mark = box.querySelector<HTMLElement>('[data-geser]')!;
    const place = () => {
      const target = box.querySelector<HTMLElement>('[data-pilihan][aria-current], [data-pilihan][aria-pressed="true"]');
      mark.style.opacity = target ? '1' : '0';
      box.dataset.siap = '';
      if (!target) return;
      mark.style.width = `${target.offsetWidth}px`;
      mark.style.height = `${target.offsetHeight}px`;
      mark.style.transform = `translate(${target.offsetLeft}px, ${target.offsetTop}px)`;
    };
    place();
    // Peralihan baru menyala setelah posisi pertama terpasang.
    const frame = requestAnimationFrame(() => (mark.style.transition = 'transform 0.32s var(--ease-datang), opacity 0.2s'));
    const observer = new ResizeObserver(place);
    observer.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [active]);
  return ref;
}
