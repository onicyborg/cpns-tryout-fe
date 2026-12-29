'use client';

import Link from 'next/link';
import { Panel } from '@/components/ui/panel';
import { formatDate, formatDay, verdict } from '@/lib/format';
import type { TryoutRow } from '@/lib/types';

const MOST = 12;

/** Perkembangan nilai satu mode, dari yang terlama ke yang terbaru. Tiap batang membuka hasilnya. */
export function Trend({ rows }: { rows: TryoutRow[] }) {
  const mode = rows[0]!.mode;
  const own = rows.filter((r) => r.mode === mode).slice(0, MOST).reverse();
  if (own.length < 2) return null;
  const top = Math.max(...own.map((r) => r.scores.points), 1);
  const gain = own.at(-1)!.scores.points - own[0]!.scores.points;
  return (
    <Panel className="mb-5 animate-muncul">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="text-bagian">Perkembangan {mode === 'FULL' ? 'simulasi penuh' : `tryout ${mode}`}</h2>
        <p className="text-abu">{gain > 0 ? `Naik ${gain} poin` : gain < 0 ? `Turun ${-gain} poin` : 'Nilainya sama'} sejak {formatDay(own[0]!.finishedAt)}</p>
      </div>
      <ol className="mt-6 flex h-52 items-stretch gap-1.5 border-b border-garis sm:gap-3">
        {own.map(({ id, finishedAt, scores }, i) => (
          <li key={id} className="min-w-0 flex-1">
            <Link href={`/riwayat/${id}`} aria-label={`${formatDate(finishedAt)}: ${scores.points} dari ${scores.max}, ${verdict(scores)}`} className="group flex h-full flex-col justify-end text-center">
              <span className="mb-1.5 text-kecil font-bold tabular-nums sm:text-isi">{scores.points}</span>
              <span className={`block origin-bottom animate-tumbuh rounded-t-tombol transition-opacity group-hover:opacity-80 ${scores.passed ? 'bg-hijau' : 'bg-indigo'}`} style={{ height: `${(scores.points / top) * 82}%`, animationDelay: `${i * 60}ms` }} />
            </Link>
          </li>
        ))}
      </ol>
      <div aria-hidden className="mt-2 flex gap-1.5 text-center text-kecil text-abu sm:gap-3">
        {own.map(({ id, finishedAt }, i) => <span key={id} className={`min-w-0 flex-1 whitespace-nowrap ${own.length > 6 && i % 2 ? 'max-sm:invisible' : ''}`}>{shortDay(finishedAt)}</span>)}
      </div>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-kecil text-abu">
        <span className="flex items-center gap-2"><span aria-hidden className="size-3 rounded-sm bg-hijau" />Semua ambang batas terlewati</span>
        <span className="flex items-center gap-2"><span aria-hidden className="size-3 rounded-sm bg-indigo" />Belum semuanya</span>
      </p>
    </Panel>
  );
}

const shortDay = (iso: string) => new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
