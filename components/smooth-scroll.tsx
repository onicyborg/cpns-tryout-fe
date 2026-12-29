'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3);
const USER_MOVES = ['touchstart', 'pointerdown', 'keydown'] as const;
const jump = (top: number) => window.scrollTo({ top, behavior: 'instant' });
const limit = () => document.documentElement.scrollHeight - window.innerHeight;

/** Roda tetikus bergerak per lompatan 120. Panel sentuh sudah halus dari sistemnya, jadi dibiarkan. */
const fromMouse = (e: WheelEvent) => e.deltaMode !== 0 || ('wheelDeltaY' in e && e.wheelDeltaY !== 0 && (e.wheelDeltaY as number) % 120 === 0);

function scrollsInside(target: EventTarget | null) {
  for (let el = target as HTMLElement | null; el && el !== document.body; el = el.parentElement)
    if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
  return false;
}

/**
 * Pengganti gulir halus bawaan browser. Tautan ke bagian halaman berangkat dan berhenti pelan di semua halaman.
 * Di landing page, roda tetikus juga diperhalus. Semuanya mati kalau pemakai mengurangi gerak.
 */
export function SmoothScroll() {
  const landing = usePathname() === '/';

  useEffect(() => {
    let frame = 0;
    let goal: number | null = null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => {
      cancelAnimationFrame(frame);
      goal = null;
    };

    function onClick(e: MouseEvent) {
      const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.hash.slice(1);
      const section = id && document.getElementById(id);
      // "Langsung ke isi" harus memindahkan fokus seketika, jadi tetap memakai cara bawaan.
      if (!section || id === 'isi' || reduced.matches || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      stop();
      const from = window.scrollY;
      const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      const to = () => Math.max(0, Math.min(limit(), section.getBoundingClientRect().top + window.scrollY - margin));
      const time = Math.min(1600, 650 + Math.abs(to() - from) * 0.18);
      let start = 0;
      const step = (now: number) => {
        start ||= now;
        const t = Math.min(1, (now - start) / time);
        jump(from + (to() - from) * ease(t));
        if (t < 1) frame = requestAnimationFrame(step);
        // Alamat dan titik awal fokus dipindahkan browser. Posisinya sudah sama, jadi tidak ada lompatan.
        else window.location.hash = id;
      };
      frame = requestAnimationFrame(step);
    }

    function onWheel(e: WheelEvent) {
      if (!landing || reduced.matches || !fromMouse(e) || e.ctrlKey || e.shiftKey || !e.deltaY || e.defaultPrevented || document.querySelector('dialog[open]') || scrollsInside(e.target)) return stop();
      e.preventDefault();
      const by = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      const running = goal !== null;
      goal = Math.max(0, Math.min(limit(), (goal ?? window.scrollY) + by));
      if (running) return;
      cancelAnimationFrame(frame);
      let last = performance.now();
      // Posisi dihitung sendiri, karena browser membulatkan scrollY.
      let position = window.scrollY;
      const step = (now: number) => {
        if (goal === null) return;
        position += (goal - position) * (1 - Math.exp(-Math.max(0, now - last) / 110));
        last = now;
        const done = Math.abs(goal - position) < 0.5;
        jump(done ? goal : position);
        if (done) goal = null;
        else frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }

    document.addEventListener('click', onClick);
    window.addEventListener('wheel', onWheel, { passive: false });
    USER_MOVES.forEach((type) => window.addEventListener(type, stop, { passive: true }));
    return () => {
      stop();
      document.removeEventListener('click', onClick);
      window.removeEventListener('wheel', onWheel);
      USER_MOVES.forEach((type) => window.removeEventListener(type, stop));
    };
  }, [landing]);

  return null;
}
