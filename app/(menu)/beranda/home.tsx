'use client';

import Link from 'next/link';
import useSWR from 'swr';
import { Loaded } from '@/components/loaded';
import { ActivePanel, Points, VerdictTag, WeakList } from '@/components/tryout-rows';
import { buttonClass } from '@/components/ui/button';
import { Panel } from '@/components/ui/panel';
import { useUser } from '@/components/user-provider';
import { daysUntil, formatDate, formatDay, MODES, SUBTESTS } from '@/lib/format';
import type { Home } from '@/lib/types';

export function HomeView() {
  const { name } = useUser();
  const swr = useSWR<Home>('/home');
  return (
    <>
      <h1 className="mb-6 text-judul [overflow-wrap:anywhere]">Halo, {name.split(' ')[0]}</h1>
      <Loaded swr={swr}>{(home) => <Content home={home} />}</Loaded>
    </>
  );
}

function Content({ home: { active, recent, weakest, examStartsOn, minutes, subtests } }: { home: Home }) {
  const days = daysUntil(examStartsOn);
  const isNew = !active && !recent.length;
  return (
    <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)]">
      <div className="space-y-5">
        {active && <ActivePanel active={active} />}
        {isNew && (
          <Panel>
            <h2 className="text-bagian">Mulai dari mana?</h2>
            <p className="mt-3">Coba satu simulasi penuh dulu supaya tahu titik awalmu. Kalau mau belajar pelan-pelan, buka Materi.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/tryout/mulai/full" className={buttonClass()}>Mulai simulasi pertama</Link>
              <Link href="/materi" className={buttonClass('kedua')}>Buka Materi</Link>
            </div>
          </Panel>
        )}
        {recent.length > 0 && (
          <Panel>
            <div className="mb-1 flex items-center justify-between gap-4">
              <h2 className="text-bagian">Nilai terakhir</h2>
              <Link href="/riwayat" className="flex min-h-11 items-center rounded-tombol px-1 font-semibold text-indigo hover:underline">Lihat semua</Link>
            </div>
            <ul className="divide-y divide-garis">
              {recent.map(({ id, mode, finishedAt, scores }) => (
                <li key={id}>
                  <Link href={`/riwayat/${id}`} className="-mx-2 grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1 rounded-tombol px-2 py-3 hover:bg-latar sm:grid-cols-[1fr_auto_9rem]">
                    <span><span className="block font-semibold">{MODES[mode]}</span><span className="text-kecil text-abu">{formatDay(finishedAt)}</span></span>
                    <Points {...scores} />
                    <span className="text-right max-sm:col-start-2"><VerdictTag scores={scores} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
        )}
        {isNew && (
          <Panel>
            <h2 className="mb-1 text-bagian">Isi simulasi penuh</h2>
            <ul className="divide-y divide-garis">
              {subtests.map(({ id, questions }) => (
                <li key={id} className="flex items-center justify-between gap-4 py-3">
                  <span><span className="block font-semibold">{id}</span><span className="text-kecil text-abu">{SUBTESTS[id]}</span></span>
                  {questions} soal
                </li>
              ))}
            </ul>
            <p className="mt-2 text-abu">{subtests.reduce((sum, s) => sum + s.questions, 0)} soal dalam {minutes} menit, sama seperti SKD.</p>
          </Panel>
        )}
      </div>
      <div className="space-y-5">
        {days >= 0 && (
          <Panel>
            <p className="text-angka">{days === 0 ? 'Hari ini' : `${days} hari lagi`}</p>
            <p className="text-kecil text-abu">{days === 0 ? 'hari pertama SKD' : `menuju hari pertama SKD, ${formatDate(`${examStartsOn}T00:00`)}`}</p>
          </Panel>
        )}
        <Panel>
          <h2 className="text-bagian">Pelajari berikutnya</h2>
          {weakest.length ? (
            <>
              <p className="mt-1 mb-2 text-kecil text-abu">Kategori dengan hasil paling rendah.</p>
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
