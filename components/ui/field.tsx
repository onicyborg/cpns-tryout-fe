'use client';

import { Eye, EyeOff } from 'lucide-react';
import { useId, useState, type ComponentProps } from 'react';

type Props = Omit<ComponentProps<'input'>, 'id'> & { label: string; name: string; hint?: string; error?: string };

export function Field({ label, hint, error, type = 'text', ...props }: Props) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const password = type === 'password';
  const note = error ?? hint;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      <div className="relative">
        <input
          id={id}
          type={password && visible ? 'text' : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? `${id}-note` : undefined}
          className={`h-12 w-full rounded-tombol border bg-kartu px-3.5 transition-[border-color,box-shadow] outline-offset-0 focus:border-indigo focus:outline-2 focus:outline-indigo disabled:bg-lapis disabled:text-abu ${password ? 'pr-12' : ''} ${error ? 'border-merah' : 'border-batas'}`}
          {...props}
        />
        {password && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-pressed={visible}
            aria-label={`Tampilkan ${label.toLowerCase()}`}
            className="absolute top-0.5 right-0.5 grid size-11 place-items-center rounded-tombol text-abu hover:text-tinta"
          >
            {visible ? <EyeOff aria-hidden size={20} strokeWidth={1.75} /> : <Eye aria-hidden size={20} strokeWidth={1.75} />}
          </button>
        )}
      </div>
      {note && <p id={`${id}-note`} className={`animate-muncul mt-1.5 text-kecil ${error ? 'text-merah-teks' : 'text-abu'}`}>{note}</p>}
    </div>
  );
}
