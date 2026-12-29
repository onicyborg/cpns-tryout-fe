'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { Letter } from '@/lib/types';

const SIZE = 40;
type Props = { total: number; answers: Record<number, Letter>; current: number; onPick: (position: number) => void };

export function NumberGrid({ total, answers, current, onPick }: Props) {
  const [group, setGroup] = useState(Math.floor((current - 1) / SIZE));
  const groups = Math.ceil(total / SIZE);
  const first = group * SIZE + 1;
  const last = Math.min(first + SIZE - 1, total);
  const step = (label: string, by: number, Icon: typeof ChevronLeft) => (
    <button
      type="button"
      aria-label={label}
      disabled={group + by < 0 || group + by >= groups}
      onClick={() => setGroup(group + by)}
      className="grid size-11 place-items-center rounded-tombol border border-batas/60 text-indigo hover:bg-indigo-muda disabled:cursor-not-allowed disabled:border-garis disabled:text-batas"
    >
      <Icon aria-hidden size={20} strokeWidth={1.75} />
    </button>
  );
  return (
    <>
      {groups > 1 && (
        <div className="mb-4 flex items-center justify-between">
          {step('Nomor sebelumnya', -1, ChevronLeft)}
          <p className="font-semibold">Nomor {first}–{last}</p>
          {step('Nomor berikutnya', 1, ChevronRight)}
        </div>
      )}
      <ol className="grid grid-cols-5 gap-2 sm:max-lg:grid-cols-10">
        {Array.from({ length: last - first + 1 }, (_, i) => first + i).map((n) => (
          <li key={n}>
            <button
              type="button"
              aria-current={n === current ? 'true' : undefined}
              aria-label={`Nomor ${n}, ${answers[n] ? `dijawab ${answers[n]}` : 'belum dijawab'}`}
              onClick={() => onPick(n)}
              className={`grid h-11 w-full place-content-center rounded-tombol text-kecil leading-[17px] font-semibold text-putih tabular-nums transition-colors ${answers[n] ? 'bg-hijau-kuat' : 'bg-merah-kuat'} ${n === current ? 'outline-3 outline-offset-1 outline-tinta' : ''}`}
            >
              <span>{n}</span>
              {answers[n] && <span>{answers[n]}</span>}
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-4 flex gap-4 text-kecil text-abu">
        <span className="flex items-center gap-2"><span className="size-4 rounded-sm bg-merah-kuat" />Belum dijawab</span>
        <span className="flex items-center gap-2"><span className="size-4 rounded-sm bg-hijau-kuat" />Sudah dijawab</span>
      </p>
    </>
  );
}
