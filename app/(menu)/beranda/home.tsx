'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import useSWR from 'swr';
import { ScoreRing } from '@/components/charts';
import { Loaded } from '@/components/loaded';
import { CountUp } from '@/components/motion/count-up';
import { ActivePanel, Points, VerdictTag, WeakList } from '@/components/tryout-rows';
import { buttonClass } from '@/components/ui/button';
import { Panel } from '@/components/ui/panel';
import { Skeleton, SkeletonPanel, SkeletonRows } from '@/components/ui/skeleton';
import { useUser } from '@/components/user-provider';
import { daysUntil, explainScores, formatDate, formatDay, MODES } from '@/lib/format';
import type { Home, TryoutRow } from '@/lib/types';

const greeting = (hour: number) => (hour < 4 ? 'malam' : hour < 11 ? 'pagi' : hour < 15 ? 'siang' : hour < 18 ? 'sore' : 'malam');
const columns = 'grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)]';

export function HomeView() {
  const { name } = useUser();
  const swr = useSWR<Home>('/home');
  return (
    <>
      <h1 className="mb-6 text-besar [overflow-wrap:anywhere] max-sm:text-judul">Selamat {greeting(new Date().getHours())}, {name.split(' ')[0]}</h1>
      <Loaded swr={swr} skeleton={<HomeSkeleton />}>{(home) => <Content home={home} />}</Loaded>
    </>
  );
}

const HomeSkeleton = () => (
  <div className={columns}>
    <div className="space-y-5">
      <SkeletonPanel>
        <Skeleton className="mb-3 h-7 w-48" /><Skeleton className="mb-7 h-4 w-3/5" />
        <div className="grid grid-cols-3 gap-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="mx-auto size-24 sm:size-32 rounded-full" />)}</div>
      </SkeletonPanel>
      <SkeletonPanel><Skeleton className="mb-2 h-6 w-32" /><SkeletonRows rows={2} /></SkeletonPanel>
    </div>
    <div className="space-y-5">
      <Skeleton className="h-52 w-full rounded-panel" />
      <SkeletonPanel><Skeleton className="mb-2 h-6 w-40" /><SkeletonRows rows={3} /></SkeletonPanel>
    </div>
  </div>
);

function Content({ home: { active, recent, weakest, examStartsOn, minutes, subtests } }: { home: Home }) {
  const isNew = !active && !recent.length;
  return (
    <div className={columns}>
      <div className="susun space-y-5">
        {active && <ActivePanel active={active} />}
        {isNew && (
          <Panel>
            <h2 className="text-sedang">Mulai dari mana?</h2>
            <p className="mt-2 max-w-[56ch]">Coba satu simulasi penuh dulu supaya tahu titik awalmu. Kalau mau belajar pelan-pelan, buka Materi.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/tryout/mulai/full" className={buttonClass()}>Mulai simulasi pertama</Link>
              <Link href="/materi" className={buttonClass('kedua')}>Buka Materi</Link>
            </div>
            <ul className="mt-7 flex gap-1.5 text-kecil">
              {subtests.map(({ id, questions }) => (
                <li key={id} style={{ flexGrow: questions }} className="basis-0 rounded-tombol bg-lapis p-3"><span className="block text-bagian">{id}</span><span className="text-abu">{questions} soal</span></li>
              ))}
            </ul>
            <p className="mt-3 text-kecil text-abu">{subtests.reduce((sum, s) => sum + s.questions, 0)} soal dalam {minutes} menit, sama seperti SKD.</p>
          </Panel>
        )}
        {recent[0] && <Latest row={recent[0]} busy={Boolean(active)} />}
        {recent.length > 0 && (
          <Panel>
            <div className="mb-1 flex items-center justify-between gap-4">
              <h2 className="text-bagian">Nilai terakhir</h2>
              <Link href="/riwayat" className="flex min-h-11 items-center rounded-tombol px-1 font-semibold text-indigo hover:underline">Lihat semua</Link>
            </div>
            <ul className="divide-y divide-garis">
              {recent.map(({ id, mode, finishedAt, scores }) => (
                <li key={id}>
                  <Link href={`/riwayat/${id}`} className="-mx-3 grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1 rounded-tombol px-3 py-3 transition-colors hover:bg-lapis sm:grid-cols-[1fr_auto_9rem]">
                    <span><span className="block font-semibold">{MODES[mode]}</span><span className="text-kecil text-abu">{formatDay(finishedAt)}</span></span>
                    <Points {...scores} />
                    <span className="text-right max-sm:col-start-2"><VerdictTag scores={scores} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>
      <div className="susun space-y-5">
        <Countdown examStartsOn={examStartsOn} />
        <Panel>
          <h2 className="text-bagian">Pelajari berikutnya</h2>
          {weakest.length ? (
            <>
              <p className="mt-0.5 mb-2 text-kecil text-abu">Kategori dengan hasil paling rendah.</p>
              <WeakList items={weakest} />
            </>
          ) : (
            <p className="mt-2 text-abu">Setelah kamu mengerjakan soal, tiga kategori yang paling perlu dilatih muncul di sini.</p>
          )}
        </Panel>
      </div>
    </div>
  );
}

function Latest({ row: { id, mode, scores }, busy }: { row: TryoutRow; busy: boolean }) {
  return (
    <Panel>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div>
          <h2 className="text-sedang">Posisimu sekarang</h2>
          <p className="mt-1 max-w-[52ch] text-abu">{scores.passed ? 'Semua ambang batas terlewati di tryout terakhirmu.' : explainScores(scores.subtests)}</p>
        </div>
        <Link href={`/riwayat/${id}`} className="group flex min-h-11 items-center gap-2 rounded-tombol font-semibold text-indigo">Buka hasilnya<ArrowRight aria-hidden size={18} strokeWidth={2} className="transition-transform duration-200 group-hover:translate-x-1" /></Link>
      </div>
      <ul className={`mt-6 grid gap-2 sm:gap-4 ${scores.subtests.length > 1 ? 'grid-cols-3' : ''}`}>
        {scores.subtests.map((s) => (
          <li key={s.subtest} className="flex flex-col items-center gap-3 text-center">
            <ScoreRing value={s.points} max={s.max} threshold={s.threshold} passed={s.passed} size="size-24 sm:size-32" />
            <p><span className="block font-bold">{s.subtest}</span><span className="text-kecil text-abu">Ambang {s.threshold}</span></p>
          </li>
        ))}
      </ul>
      {!busy && <Link href={`/tryout/mulai/${mode.toLowerCase()}`} className={buttonClass('utama', 'mt-7 max-sm:w-full')}>{mode === 'FULL' ? 'Coba simulasi lagi' : `Coba ${mode} lagi`}</Link>}
    </Panel>
  );
}

/** Satu bulatan untuk satu hari yang tersisa, seperti lembar jawaban yang belum diisi. */
const MOST_DOTS = 70;
function Countdown({ examStartsOn }: { examStartsOn: string }) {
  const days = daysUntil(examStartsOn);
  if (days < 0) return null;
  return (
    <section className="rounded-panel bg-malam p-6 text-putih max-lg:p-5">
      <p className="text-besar">{days === 0 ? 'Hari ini' : <><CountUp value={days} /> hari lagi</>}</p>
      <p className="mt-1 text-malam-abu">{days === 0 ? 'hari pertama SKD' : `menuju hari pertama SKD, ${formatDate(`${examStartsOn}T00:00`)}`}</p>
      {days > 0 && days <= MOST_DOTS && (
        <div aria-hidden className="mt-5 flex flex-wrap gap-2">
          {Array.from({ length: days }, (_, i) => <span key={i} className={`size-4 animate-muncul rounded-full ${i === days - 1 ? 'bg-malam-indigo' : 'border border-malam-indigo/60'}`} style={{ animationDelay: `${200 + i * 18}ms` }} />)}
        </div>
      )}
    </section>
  );
}
