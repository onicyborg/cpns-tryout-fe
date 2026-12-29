'use client';

import { Moon, Sun } from 'lucide-react';
import { chooseTheme, useTheme } from '@/lib/theme';

const tones = { biasa: 'border-garis bg-lapis text-abu hover:text-tinta', malam: 'border-malam-garis bg-malam-terang text-malam-abu hover:text-putih' };

/** Sakelar terang dan gelap. Kenopnya mengikuti CSS, jadi posisinya sudah benar sebelum React berjalan. */
export function ThemeToggle({ tone = 'biasa', className = '' }: { tone?: keyof typeof tones; className?: string }) {
  const theme = useTheme();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === 'dark'}
      aria-label="Mode gelap"
      title={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
      onClick={(e) => chooseTheme(theme === 'dark' ? 'light' : 'dark', e.currentTarget)}
      className={`grid min-h-11 shrink-0 place-items-center rounded-full ${className}`}
    >
      <span className={`relative flex h-9 w-16 items-center justify-between rounded-full border px-2.5 transition-colors ${tones[tone]}`}>
        <Sun aria-hidden size={16} strokeWidth={2} />
        <Moon aria-hidden size={16} strokeWidth={2} />
        <span aria-hidden className="absolute top-0.5 left-0.5 grid size-7.5 place-items-center rounded-full bg-indigo-kuat text-putih transition-transform duration-300 ease-datang dark:translate-x-7">
          <Sun size={16} strokeWidth={2} className="col-start-1 row-start-1 transition-transform duration-300 dark:scale-0 dark:rotate-90" />
          <Moon size={16} strokeWidth={2} className="col-start-1 row-start-1 scale-0 -rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0" />
        </span>
      </span>
    </button>
  );
}
