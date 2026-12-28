import { ArrowRight, Timer } from 'lucide-react';
import Link from 'next/link';
import { MODES, weakText, verdict } from '@/lib/format';
import type { ActiveTryout, Scores, Weak } from '@/lib/types';
import { useRemaining } from '@/lib/use-remaining';
import { buttonClass } from './ui/button';
import { Tag } from './ui/panel';

export const VerdictTag = ({ scores }: { scores: Scores }) => <Tag tone={scores.passed ? 'hijau' : 'merah'}>{verdict(scores)}</Tag>;

export const Points = ({ points, max }: { points: number; max: number }) => (
  <span className="whitespace-nowrap tabular-nums"><strong className="text-bagian">{points}</strong> <span className="text-kecil text-abu">dari {max}</span></span>
);

export const WeakList = ({ items }: { items: Weak[] }) => (
  <ul className="divide-y divide-garis">
    {items.map((c) => (
      <li key={c.code} className="flex items-center justify-between gap-4 py-2">
        <div>
          <p className="font-semibold">{c.name}</p>
          <p className="text-kecil text-abu">{weakText(c)}</p>
        </div>
        <Link href={`/materi/${c.code}`} aria-label={`Pelajari ${c.name}`} className="flex min-h-11 items-center gap-2 rounded-tombol px-1 font-semibold text-indigo hover:underline">
          Pelajari<ArrowRight aria-hidden size={18} strokeWidth={1.75} />
        </Link>
      </li>
    ))}
  </ul>
);

export function ActivePanel({ active }: { active: ActiveTryout }) {
  const minutes = Math.ceil(useRemaining(active.endsAt, 5000) / 60_000);
  return (
    <section className="rounded-panel bg-indigo-muda p-6 max-lg:p-4">
      <p className="flex items-center gap-2 text-kecil font-semibold text-indigo"><Timer aria-hidden size={18} strokeWidth={1.75} />Tryout masih berjalan</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-bagian">{MODES[active.mode]}</h2>
          <p>{active.answered} dari {active.questions} soal sudah dijawab</p>
        </div>
        <p className="lg:text-right"><span className="block text-angka tabular-nums">{minutes} menit</span><span className="text-kecil text-abu">sisa waktu, tetap berjalan</span></p>
      </div>
      <Link href={`/ujian/${active.id}`} className={buttonClass('utama', 'mt-4 max-lg:w-full')}>Lanjutkan tryout</Link>
    </section>
  );
}
