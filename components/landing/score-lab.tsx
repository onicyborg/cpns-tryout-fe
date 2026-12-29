'use client';

import { CircleCheck, CircleX } from 'lucide-react';
import { useId, useState } from 'react';
import { ThresholdBar } from '@/components/charts';
import { explainScores } from '@/lib/format';
import type { Subtest, SubtestScore } from '@/lib/types';

const RULES = { TWK: { max: 150, threshold: 65 }, TIU: { max: 175, threshold: 80 }, TKP: { max: 225, threshold: 166 } };

/** Penggeser nilai dengan perhitungan yang sama seperti halaman hasil. */
export function ScoreLab() {
  const [points, setPoints] = useState({ TWK: 85, TIU: 70, TKP: 172 });
  const subtests = (['TWK', 'TIU', 'TKP'] as const).map((subtest): SubtestScore => ({ subtest, points: points[subtest], ...RULES[subtest], passed: points[subtest] >= RULES[subtest].threshold }));
  const total = subtests.reduce((sum, s) => sum + s.points, 0);
  const passed = subtests.every((s) => s.passed);
  const Icon = passed ? CircleCheck : CircleX;
  return (
    <div className="rounded-[22px] border border-garis bg-kartu p-5 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b border-garis pb-6">
        <div>
          <p className={`flex items-center gap-2 text-bagian ${passed ? 'text-hijau' : 'text-merah-teks'}`}><Icon aria-hidden size={22} strokeWidth={2} />{passed ? 'Memenuhi ambang batas' : 'Belum memenuhi ambang batas'}</p>
          <p role="status" className="mt-1 min-h-13 max-w-[44ch] sm:min-h-0">{explainScores(subtests)}</p>
        </div>
        <p className="text-abu"><span className="text-besar text-tinta tabular-nums">{total}</span> dari 550</p>
      </div>
      <div className="mt-6 space-y-7">
        {subtests.map((s) => <Row key={s.subtest} score={s} onChange={(value) => setPoints({ ...points, [s.subtest]: value })} />)}
      </div>
    </div>
  );
}

function Row({ score, onChange }: { score: SubtestScore; onChange: (value: number) => void }) {
  const id = useId();
  const { subtest, points, max, threshold, passed } = score;
  const step = subtest === 'TKP' ? 1 : 5;
  const text: Record<Subtest, string> = { TWK: `${points / 5} dari 30 soal benar`, TIU: `${points / 5} dari 35 soal benar`, TKP: `${points} poin dari 45 soal` };
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-bold">{subtest} <span className="ml-1 font-normal text-abu">{text[subtest]}</span></label>
        <span className="text-sedang tabular-nums">{points}</span>
      </div>
      <div className="relative mt-4">
        <input id={id} type="range" min={0} max={max} step={step} value={points} onChange={(e) => onChange(Math.max(subtest === 'TKP' ? 45 : 0, Number(e.target.value)))} aria-valuetext={`${points} poin`} className="geseran absolute inset-x-0 -top-4 z-1 h-11 w-full" />
        <ThresholdBar value={points} max={max} threshold={threshold} passed={passed} live />
      </div>
    </div>
  );
}
