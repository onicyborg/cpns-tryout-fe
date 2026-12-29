'use client';

import { ArrowDown, CircleCheck, CircleX } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import useSWR from 'swr';
import { Breadcrumb } from '@/components/breadcrumb';
import { ThresholdBar } from '@/components/charts';
import { Loaded } from '@/components/loaded';
import { CountUp } from '@/components/motion/count-up';
import { WeakList } from '@/components/tryout-rows';
import { buttonClass } from '@/components/ui/button';
import { Panel, Tag } from '@/components/ui/panel';
import { Skeleton, SkeletonPanel, SkeletonRows } from '@/components/ui/skeleton';
import { Segmented } from '@/components/ui/segmented';
import type { ApiError } from '@/lib/api';
import { explainScores, formatDateTime, formatDay, minutesBetween, SUBTESTS } from '@/lib/format';
import { useUrlState } from '@/lib/use-url-state';
import { needsReview, type Result, type SubtestScore } from '@/lib/types';

export function ResultView({ id }: { id: string }) {
  const router = useRouter();
  const swr = useSWR<Result, ApiError>(`/tryouts/${id}/result`);
  const active = swr.error?.code === 'ATTEMPT_ACTIVE';
  useEffect(() => {
    if (active) router.replace(`/ujian/${id}`);
  }, [active, id, router]);
  return <Loaded swr={swr} skeleton={<ResultSkeleton />}>{(result) => <Content result={result} />}</Loaded>;
}

function Content({ result }: { result: Result }) {
  const { id, mode, scores, startedAt, finishedAt, finishReason, weakest, questions } = result;
  const review = questions.filter(needsReview);
  const [every, setEvery] = useUrlState('semua', ['1']);
  const all = every || !review.length ? 'semua' : 'perlu';
  const shown = all === 'semua' ? questions : review;
  const Icon = scores.passed ? CircleCheck : CircleX;
  const minutes = minutesBetween(startedAt, finishedAt);
  return (
    <>
      <Breadcrumb trail={[['/riwayat', 'Riwayat']]} current={`Hasil ${formatDay(finishedAt)}`} />
      <h1 className="text-judul">Hasil {mode === 'FULL' ? 'simulasi penuh' : `tryout ${mode}`}</h1>
      <p className="mt-1 mb-6 text-abu">{formatDateTime(finishedAt)}, {finishReason === 'TIME_UP' ? `waktu habis setelah ${minutes} menit` : `selesai dalam ${minutes} menit`}</p>
      <div className="susun space-y-5">
        <section className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-panel bg-malam p-6 text-putih lg:p-9">
          <div className="max-w-[52ch]">
            <h2 className={`flex items-center gap-2.5 text-sedang ${scores.passed ? 'text-malam-hijau' : 'text-malam-merah'}`}>
              <Icon aria-hidden size={26} strokeWidth={2} className="shrink-0" />{scores.passed ? 'Memenuhi ambang batas' : 'Belum memenuhi ambang batas'}
            </h2>
            <p className="mt-2 text-malam-abu">{explainScores(scores.subtests)}</p>
            <a href="#pembahasan" className={buttonClass('putih', 'mt-5')}>Lihat pembahasan<ArrowDown aria-hidden size={18} strokeWidth={2} /></a>
          </div>
          <p><span className="text-layar"><CountUp value={scores.points} /></span> <span className="text-malam-abu">dari {scores.max}</span></p>
        </section>
        <Panel className="lg:p-8">
          <h2 className="mb-5 text-sedang">Nilai tiap subtes</h2>
          <ul className="space-y-7">{scores.subtests.map((s) => <Bar key={s.subtest} {...s} />)}</ul>
        </Panel>
        {weakest.length > 0 && <Panel><h2 className="mb-1 text-sedang">Paling perlu dilatih</h2><WeakList items={weakest} /></Panel>}
        <Panel id="pembahasan" className="scroll-mt-20 lg:scroll-mt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sedang">Pembahasan</h2>
            <Segmented label="Soal yang tampil" value={all} onChange={(value) => setEvery(value === 'semua' ? '1' : '')} options={[['perlu', `Perlu dibahas (${review.length})`], ['semua', `Semua soal (${questions.length})`]]} />
          </div>
          {shown.length ? <p className="text-abu">Tekan nomor untuk membuka pembahasannya.</p> : <p>Semua jawabanmu bernilai penuh. Buka “Semua soal” kalau tetap ingin membaca pembahasannya.</p>}
          {scores.subtests.map(({ subtest }) => {
            const own = shown.filter((q) => q.subtest === subtest);
            return own.length > 0 && (
              <section key={subtest} className="mt-4">
                <h3 className="mb-2 text-kecil font-semibold text-abu">{subtest}, {own.length} soal{subtest === 'TKP' && all === 'perlu' && ' di bawah 5 poin'}</h3>
                <ul className="grid grid-cols-[repeat(auto-fill,minmax(52px,1fr))] gap-2">
                  {own.map(({ position, answer, points }) => {
                    const [style, note] = !answer
                      ? ['border-batas bg-kartu', 'kosong']
                      : subtest === 'TKP' ? [points === 5 ? 'border-hijau-muda bg-hijau-muda text-hijau' : 'border-lapis bg-lapis', `${points} poin`]
                      : points ? ['border-hijau-muda bg-hijau-muda text-hijau', 'benar'] : ['border-merah-muda bg-merah-muda text-merah-teks', 'salah'];
                    return (
                      <li key={position}>
                        <Link href={`/riwayat/${id}/soal/${position}${all === 'semua' ? '?semua=1' : ''}`} prefetch={false} className={`grid h-12 place-content-center rounded-tombol border text-center text-kecil leading-4 transition-[translate,border-color] duration-150 hover:-translate-y-0.5 hover:border-indigo ${style}`}>
                          <span className="font-bold">{position}</span><span>{note}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </Panel>
      </div>
    </>
  );
}

const Bar = ({ subtest, points, max, threshold, passed }: SubtestScore) => (
  <li>
    <div className="mb-3 flex items-center justify-between gap-4">
      <div><p className="font-bold">{subtest}</p><p className="text-kecil text-abu">{SUBTESTS[subtest]}</p></div>
      <p className="flex items-center gap-3"><span className="whitespace-nowrap"><strong className="text-sedang"><CountUp value={points} /></strong> <span className="text-kecil text-abu">dari {max}</span></span><Tag tone={passed ? 'hijau' : 'merah'}>{passed ? 'Lewat' : `Kurang ${threshold - points}`}</Tag></p>
    </div>
    <ThresholdBar value={points} max={max} threshold={threshold} passed={passed} />
  </li>
);

const ResultSkeleton = () => (
  <div className="space-y-5">
    <Skeleton className="h-9 w-64" />
    <Skeleton className="h-44 w-full rounded-panel" />
    <SkeletonPanel><Skeleton className="mb-3 h-6 w-44" /><SkeletonRows rows={3} /></SkeletonPanel>
    <SkeletonPanel><div className="grid grid-cols-[repeat(auto-fill,minmax(52px,1fr))] gap-2">{Array.from({ length: 30 }, (_, i) => <Skeleton key={i} className="h-12" />)}</div></SkeletonPanel>
  </div>
);
