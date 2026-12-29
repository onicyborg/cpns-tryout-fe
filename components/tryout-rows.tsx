import { ArrowRight, Timer } from 'lucide-react';
import Link from 'next/link';
import { MODES, verdict, weakText } from '@/lib/format';
import type { ActiveTryout, Scores, Weak } from '@/lib/types';
import { useRemaining } from '@/lib/use-remaining';
import { buttonClass } from './ui/button';
import { Tag } from './ui/panel';

export const VerdictTag = ({ scores }: { scores: Scores }) => <Tag tone={scores.passed ? 'hijau' : 'merah'}>{verdict(scores)}</Tag>;

export const Points = ({ points, max }: { points: number; max: number }) => (
  <span className="whitespace-nowrap tabular-nums"><strong className="text-bagian">{points}</strong> <span className="text-kecil text-abu">dari {max}</span></span>
);

/** Seluruh baris bisa ditekan. Batangnya menunjukkan bagian poin yang sudah didapat. */
export const WeakList = ({ items }: { items: Weak[] }) => (
  <ul className="space-y-1">
    {items.map((c) => (
      <li key={c.code}>
        <Link href={`/materi/${c.code}`} aria-label={`Pelajari ${c.name}, ${weakText(c)}`} className="group -mx-3 flex items-center gap-4 rounded-tombol px-3 py-3 transition-colors hover:bg-lapis">
          <span className="min-w-0 grow">
            <span className="flex items-baseline justify-between gap-3"><span className="font-semibold">{c.name}</span><span className="shrink-0 text-kecil text-abu">{weakText(c)}</span></span>
            <span aria-hidden className="mt-2 block h-1.5 overflow-hidden rounded-full bg-garis"><span className="block h-full origin-left animate-lebar rounded-full bg-indigo" style={{ width: `${(c.points / (c.questions * 5)) * 100}%` }} /></span>
          </span>
          <ArrowRight aria-hidden size={18} strokeWidth={2} className="shrink-0 text-indigo transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </li>
    ))}
  </ul>
);

export function ActivePanel({ active }: { active: ActiveTryout }) {
  const minutes = Math.ceil(useRemaining(active.endsAt, 5000) / 60_000);
  return (
    <section className="rounded-panel border-2 border-indigo bg-indigo-muda p-6 max-lg:p-4">
      <p className="flex items-center gap-2 text-kecil font-semibold text-indigo"><Timer aria-hidden size={18} strokeWidth={2} />Tryout masih berjalan</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-sedang">{MODES[active.mode]}</h2>
          <p>{active.answered} dari {active.questions} soal sudah dijawab</p>
        </div>
        <p className="lg:text-right"><span className="block text-angka tabular-nums">{minutes} menit</span><span className="text-kecil text-abu">sisa waktu, tetap berjalan</span></p>
      </div>
      <div aria-hidden className="mt-4 h-2 overflow-hidden rounded-full bg-kartu"><div className="h-full rounded-full bg-indigo" style={{ width: `${(active.answered / active.questions) * 100}%` }} /></div>
      <Link href={`/ujian/${active.id}`} className={buttonClass('utama', 'mt-5 max-lg:w-full')}>Lanjutkan tryout</Link>
    </section>
  );
}
