'use client';

import { Search } from 'lucide-react';
import { useEffect, useRef } from 'react';

/** Mencari setelah pemakai berhenti mengetik sebentar. */
export function SearchBox({ label, initial, onSearch }: { label: string; initial?: string; onSearch: (q: string) => void }) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // Pencarian yang belum jalan tidak boleh menempel di alamat halaman berikutnya.
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className="relative w-full lg:w-80">
      <Search aria-hidden size={20} strokeWidth={1.75} className="pointer-events-none absolute top-3 left-3 text-abu" />
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        defaultValue={initial}
        maxLength={100}
        onChange={({ target }) => {
          clearTimeout(timer.current);
          timer.current = setTimeout(() => onSearch(target.value.trim()), 300);
        }}
        className="h-11 w-full rounded-tombol border border-batas bg-kartu pr-3 pl-10 transition-colors focus:border-indigo placeholder:text-abu"
      />
    </div>
  );
}
