'use client';

import { useSyncExternalStore } from 'react';
import { KEY } from './theme-script';

export type Theme = 'light' | 'dark';
export type ThemeChoice = Theme | 'system';

const root = () => document.documentElement;
const readChoice = (): ThemeChoice => (root().dataset.themeChoice as ThemeChoice | undefined) ?? 'system';
const readTheme = (): Theme => (root().dataset.theme === 'dark' ? 'dark' : 'light');

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['data-theme', 'data-theme-choice'] });
  return () => observer.disconnect();
}

/** `undefined` selama halaman masih disiapkan server, karena pilihannya hanya diketahui browser. */
export const useTheme = () => useSyncExternalStore<Theme | undefined>(subscribe, readTheme, () => undefined);
export const useThemeChoice = () => useSyncExternalStore<ThemeChoice | undefined>(subscribe, readChoice, () => undefined);

/** Menyimpan pilihan, lalu membuka tema baru dari titik yang ditekan. */
export function chooseTheme(choice: ThemeChoice, from?: Element) {
  const apply = () => {
    try {
      if (choice === 'system') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, choice);
    } catch {
      // Penyimpanan browser ditolak: temanya tetap berganti, hanya tidak diingat.
    }
    window.dispatchEvent(new CustomEvent(KEY, { detail: choice }));
  };
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
  const box = from?.getBoundingClientRect();
  const x = box ? box.left + box.width / 2 : window.innerWidth / 2;
  const y = box ? box.top + box.height / 2 : 0;
  const { style } = root();
  style.setProperty('--tema-x', `${x}px`);
  style.setProperty('--tema-y', `${y}px`);
  style.setProperty('--tema-r', `${Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))}px`);
  document.startViewTransition(apply);
}
