'use client';

import { useEffect, useRef, useState } from 'react';

const USER_MOVES = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const;

/** Bagian halaman yang sedang dibaca. `ids` harus tetap sama antar-render. */
export function useSections(ids: readonly string[]) {
  const [active, setActive] = useState('');
  // Bagian pendek di akhir halaman tidak bisa sampai ke atas, jadi pilihan pemakai dipegang sampai ia menggulir sendiri.
  const chosen = useRef(false);

  useEffect(() => {
    const read = () => {
      if (chosen.current) return;
      const line = window.innerHeight * 0.35;
      const passed = ids.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setActive(passed.at(-1) ?? '');
    };
    const release = () => {
      chosen.current = false;
    };
    const { hash } = window.location;
    if (ids.includes(hash.slice(1))) {
      openFold(hash.slice(1));
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
    const frame = requestAnimationFrame(read);
    window.addEventListener('scroll', read, { passive: true });
    USER_MOVES.forEach((type) => window.addEventListener(type, release, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', read);
      USER_MOVES.forEach((type) => window.removeEventListener(type, release));
    };
  }, [ids]);

  const choose = (id: string) => {
    chosen.current = true;
    openFold(id);
    setActive(id);
  };
  return [active, choose] as const;
}

/** Bagian yang seluruhnya berupa lipatan ikut dibuka, supaya tautannya tidak berakhir di judul tertutup. */
function openFold(id: string) {
  const fold = document.querySelector<HTMLDetailsElement>(`#${id} > details`);
  if (!fold || fold.open) return;
  // Tingginya harus sudah penuh sebelum menggulir, kalau tidak halaman berhenti terlalu awal.
  fold.dataset.langsung = '';
  fold.open = true;
  setTimeout(() => delete fold.dataset.langsung, 300);
}
