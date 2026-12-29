'use client';

import { useSlider } from '@/lib/use-slider';

type Props<T extends string> = { label: string; value: T; options: readonly (readonly [value: T, label: string])[]; onChange: (value: T) => void; full?: boolean };

/** Pilihan satu dari beberapa tampilan di halaman yang sama. */
export function Segmented<T extends string>({ label, value, options, onChange, full }: Props<T>) {
  const ref = useSlider<HTMLDivElement>(value);
  return (
    <div ref={ref} role="group" aria-label={label} className={`group/geser relative flex w-fit max-w-full gap-1 rounded-[14px] border border-garis bg-lapis p-1 ${full ? 'max-lg:w-full' : ''}`}>
      <span data-geser aria-hidden className="absolute top-0 left-0 rounded-tombol bg-indigo-kuat opacity-0" />
      {options.map(([key, text]) => (
        <button
          key={key}
          type="button"
          data-pilihan
          aria-pressed={key === value}
          onClick={() => onChange(key)}
          className={`relative min-h-11 rounded-tombol px-4 py-1.5 font-semibold transition-colors max-sm:px-3 ${full ? 'max-lg:flex-1' : ''} ${key === value ? 'bg-indigo-kuat text-putih group-data-siap/geser:bg-transparent' : 'text-abu hover:text-tinta'}`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
