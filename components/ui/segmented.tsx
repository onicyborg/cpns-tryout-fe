type Props<T extends string> = { label: string; value: T; options: readonly (readonly [value: T, label: string])[]; onChange: (value: T) => void; full?: boolean };

/** Pilihan satu dari beberapa tampilan di halaman yang sama. */
export function Segmented<T extends string>({ label, value, options, onChange, full }: Props<T>) {
  return (
    <div role="group" aria-label={label} className={`flex w-fit max-w-full gap-1 rounded-tombol bg-indigo-muda p-1 ${full ? 'max-lg:w-full' : ''}`}>
      {options.map(([key, text]) => (
        <button
          key={key}
          type="button"
          aria-pressed={key === value}
          onClick={() => onChange(key)}
          className={`min-h-11 rounded-tombol px-3 py-1.5 transition-colors ${full ? 'max-lg:flex-1' : ''} ${key === value ? 'bg-putih font-bold text-indigo' : 'font-medium text-abu hover:text-indigo'}`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
