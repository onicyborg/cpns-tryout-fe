'use client';

import { CircleCheck, CircleX } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import useSWR from 'swr';
import { Breadcrumb } from '@/components/breadcrumb';
import { Loaded } from '@/components/loaded';
import { WeakList } from '@/components/tryout-rows';
import { Panel, Tag } from '@/components/ui/panel';
import { Segmented } from '@/components/ui/segmented';
import type { ApiError } from '@/lib/api';
import { formatDateTime, formatDay, minutesBetween, SUBTESTS } from '@/lib/format';
import { needsReview, type Result, type Scores, type SubtestScore } from '@/lib/types';

export function ResultView({ id }: { id: string }) {
  const router = useRouter();
  const swr = useSWR<Result, ApiError>(`/tryouts/${id}/result`);
  const active = swr.error?.code === 'ATTEMPT_ACTIVE';
  useEffect(() => {
    if (active) router.replace(`/ujian/${id}`);
  }, [active, id, router]);
  return <Loaded swr={swr}>{(result) => <Content result={result} />}</Loaded>;
}

const list = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} dan ${names.at(-1)}` : names[0]);

function explain({ subtests }: Scores) {
  const passed = subtests.filter((s) => s.passed).map((s) => s.subtest);
  const short = subtests.filter((s) => !s.passed).map(({ subtest, threshold, points }) => {
    const gap = threshold - points;
    return `${subtest} kurang ${gap} poin${subtest === 'TKP' ? '' : `, setara ${Math.ceil(gap / 5)} soal benar`}.`;
  });
  return [passed.length ? `${list(passed)} sudah lewat.` : '', ...short].join(' ').trim();
}

function Content({ result }: { result: Result }) {
  const { id, mode, scores, startedAt, finishedAt, finishReason, weakest, questions } = result;
  const review = questions.filter(needsReview);
  const [all, setAll] = useState<'perlu' | 'semua'>(review.length ? 'perlu' : 'semua');
  const shown = all === 'semua' ? questions : review;
  const Icon = scores.passed ? CircleCheck : CircleX;
  const minutes = minutesBetween(startedAt, finishedAt);
  return (
    <>
      <Breadcrumb trail={[['/riwayat', 'Riwayat']]} current={`Hasil ${formatDay(finishedAt)}`} />
      <h1 className="text-judul">Hasil {mode === 'FULL' ? 'simulasi penuh' : `tryout ${mode}`}</h1>
      <p className="mt-1 mb-6 text-abu">{formatDateTime(finishedAt)}, {finishReason === 'TIME_UP' ? `waktu habis setelah ${minutes} menit` : `selesai dalam ${minutes} menit`}</p>
      <div className="space-y-5">
        <Panel className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className={`flex items-center gap-2 text-bagian ${scores.passed ? 'text-hijau' : 'text-merah-teks'}`}>
              <Icon aria-hidden size={22} strokeWidth={1.75} />{scores.passed ? 'Memenuhi ambang batas' : 'Belum memenuhi ambang batas'}
            </h2>
            <p className="mt-1">{explain(scores)}</p>
          </div>
          <p className="sm:text-right"><span className="text-[44px] leading-[52px] font-bold tabular-nums">{scores.points}</span> <span className="text-abu">dari {scores.max}</span><span className="block text-kecil text-abu">nilai total</span></p>
        </Panel>
        <Panel>
          <h2 className="mb-2 text-bagian">Nilai tiap subtes</h2>
          <ul className="divide-y divide-garis">{scores.subtests.map((s) => <Bar key={s.subtest} {...s} />)}</ul>
        </Panel>
        {weakest.length > 0 && <Panel><h2 className="mb-1 text-bagian">Paling perlu dilatih</h2><WeakList items={weakest} /></Panel>}
        <Panel>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-bagian">Pembahasan</h2>
            <Segmented label="Soal yang tampil" value={all} onChange={setAll} options={[['perlu', `Perlu dibahas (${review.length})`], ['semua', `Semua soal (${questions.length})`]]} />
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
                      ? ['border-batas bg-putih', 'kosong']
                      : subtest === 'TKP' ? [points === 5 ? 'border-hijau-muda bg-hijau-muda text-hijau' : 'border-latar bg-latar', `${points} poin`]
                      : points ? ['border-hijau-muda bg-hijau-muda text-hijau', 'benar'] : ['border-merah-muda bg-merah-muda text-merah-teks', 'salah'];
                    return (
                      <li key={position}>
                        <Link href={`/riwayat/${id}/soal/${position}${all === 'semua' ? '?semua=1' : ''}`} prefetch={false} className={`grid h-12 place-content-center rounded-tombol border text-center text-kecil leading-4 hover:border-indigo ${style}`}>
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
  <li className="py-4">
    <div className="mb-3 flex items-center justify-between gap-4">
      <div><p className="font-bold">{subtest}</p><p className="text-kecil text-abu">{SUBTESTS[subtest]}</p></div>
      <p className="flex items-center gap-3"><span className="whitespace-nowrap tabular-nums"><strong className="text-bagian">{points}</strong> <span className="text-kecil text-abu">dari {max}</span></span><Tag tone={passed ? 'hijau' : 'merah'}>{passed ? 'Lewat' : `Kurang ${threshold - points}`}</Tag></p>
    </div>
    <div aria-hidden className="relative h-2 rounded-full bg-garis">
      <div className={`h-full rounded-full ${passed ? 'bg-hijau' : 'bg-merah'}`} style={{ width: `${(points / max) * 100}%` }} />
      <span className="absolute -top-1 h-4 w-0.5 bg-tinta" style={{ left: `${(threshold / max) * 100}%` }} />
    </div>
    <p className="mt-2 text-kecil text-abu">Ambang batas {threshold}</p>
  </li>
);
