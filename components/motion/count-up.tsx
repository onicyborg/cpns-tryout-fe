'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { formatNumber } from '@/lib/format';

const DURATION = 900;

/** Angka yang menghitung dari nilai sebelumnya. HTML server langsung memuat nilai akhirnya. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const started = useRef(false);

  useLayoutEffect(() => {
    // Nilai awal nol dipasang sebelum digambar, hanya kalau angkanya memang akan bergerak.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) ref.current!.textContent = formatNumber(shown.current);
  }, [value]);

  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const run = () => {
      started.current = true;
      const from = shown.current;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        shown.current = Math.round(from + (value - from) * (1 - (1 - t) ** 4));
        el.textContent = formatNumber(shown.current);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry!.isIntersecting) return;
      observer.disconnect();
      run();
    });
    if (started.current) run();
    else observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref} className="tabular-nums">{formatNumber(value)}</span>;
}
