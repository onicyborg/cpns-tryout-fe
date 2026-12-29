'use client';

import { ChevronLeft, ChevronRight, Flag } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import type { Letter } from '@/lib/types';

const SIZE = 40;
type Props = { total: number; answers: Record<number, Letter>; marks: number[]; current: number; onPick: (position: number) => void };

const Mark = ({ className = '' }: { className?: string }) => (
  <span className={`grid size-[18px] place-items-center rounded-full bg-tinta text-kartu ${className}`}><Flag aria-hidden size={10} strokeWidth={2.5} fill="currentColor" /></span>
);

export function NumberGrid({ total, answers, marks, current, onPick }: Props) {
  const [group, setGroup] = useState(Math.floor((current - 1) / SIZE));
  const groups = Math.ceil(total / SIZE);
  const first = group * SIZE + 1;
  const nextMark = marks.find((n) => n > current) ?? marks.find((n) => n !== current);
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
              aria-label={`Nomor ${n}, ${answers[n] ? `dijawab ${answers[n]}` : 'belum dijawab'}${marks.includes(n) ? ', ragu-ragu' : ''}`}
              onClick={() => onPick(n)}
              className={`relative grid h-11 w-full place-content-center rounded-tombol text-kecil leading-[17px] font-semibold text-putih tabular-nums transition-colors ${answers[n] ? 'bg-hijau-kuat' : 'bg-merah-kuat'} ${n === current ? 'outline-3 outline-offset-1 outline-tinta' : ''}`}
            >
              <span>{n}</span>
              {answers[n] && <span>{answers[n]}</span>}
              {marks.includes(n) && <Mark className="absolute -top-1 -right-1" />}
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-kecil text-abu">
        <span className="flex items-center gap-2"><span className="size-4 rounded-sm bg-merah-kuat" />Belum dijawab</span>
        <span className="flex items-center gap-2"><span className="size-4 rounded-sm bg-hijau-kuat" />Sudah dijawab</span>
        <span className="flex items-center gap-2"><Mark />Ragu-ragu{marks.length > 0 && `: ${marks.length} soal`}</span>
      </p>
      {nextMark && <Button variant="kedua" className="mt-4 w-full" onClick={() => onPick(nextMark)}>Ke soal ragu nomor {nextMark}</Button>}
    </>
  );
}
