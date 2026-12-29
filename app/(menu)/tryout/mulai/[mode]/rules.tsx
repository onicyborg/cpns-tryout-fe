'use client';

import { Check, Clock, Lock, SkipForward, Timer, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import useSWR from 'swr';
import { Breadcrumb } from '@/components/breadcrumb';
import { Loaded } from '@/components/loaded';
import { Button, buttonClass } from '@/components/ui/button';
import { Notice } from '@/components/ui/notice';
import { Panel } from '@/components/ui/panel';
import { Skeleton, SkeletonPanel, SkeletonRows } from '@/components/ui/skeleton';
import { api } from '@/lib/api';
import { MODES } from '@/lib/format';
import type { Mode, TryoutOptions } from '@/lib/types';
import { useSubmit } from '@/lib/use-submit';

export function Rules({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [moving, move] = useTransition();
  const swr = useSWR<TryoutOptions>('/tryouts/options');
  const { onSubmit, pending, message } = useSubmit(async () => {
    const { id } = await api<{ id: string }>('POST', '/tryouts', { mode });
    move(() => router.replace(`/ujian/${id}`));
  });
  return (
    <div className="mx-auto max-w-[680px]">
      <Breadcrumb trail={[['/tryout', 'Tryout']]} current="Sebelum mulai" />
      <Loaded swr={swr} skeleton={<SkeletonPanel><Skeleton className="mb-7 h-9 w-52" /><SkeletonRows rows={5} /></SkeletonPanel>}>
        {({ active, minutes, subtests }) => {
          const own = subtests.filter((s) => mode === 'FULL' || s.id === mode);
          const questions = own.reduce((sum, s) => sum + s.questions, 0);
          const time = mode === 'FULL' ? minutes : own[0]!.minutes;
          return (
            <Panel className="animate-muncul lg:p-8">
              <h1 className="text-judul">{MODES[mode]}</h1>
              <p className="mt-1 mb-5 text-abu">Baca sebentar sebelum mulai.</p>
              <ul className="susun space-y-5">
                <Rule icon={Clock} title={`${questions} soal, ${time} menit`}>Waktu mulai berjalan begitu kamu menekan Mulai.</Rule>
                <Rule icon={Timer} title="Waktu tidak berhenti">Waktu tetap berjalan walaupun halaman ditutup atau internet terputus.</Rule>
                <Rule icon={Check} title="Simpan setiap jawaban">Jawaban baru dihitung setelah kamu menekan “Simpan & lanjut”. Di soal terakhir, jawabannya tersimpan saat kamu menekan “Selesaikan ujian”.</Rule>
                <Rule icon={SkipForward} title="Boleh melewati soal">Tekan “Lewati”, lalu kembali lewat nomor soal. Tandai “Ragu-ragu” kalau mau memeriksanya lagi.</Rule>
                <Rule icon={Lock} title="Tombol Selesai">Ujian baru bisa diselesaikan setelah semua soal dijawab. Kalau waktu habis, ujian berakhir sendiri.</Rule>
              </ul>
              <p className="mt-5 text-kecil text-abu">Jumlah soal per kategori adalah perkiraan. Aturan resmi hanya menetapkan jumlah per subtes.</p>
              {active ? (
                <div className="mt-5 space-y-3">
                  <p>{MODES[active.mode]} masih berjalan. Selesaikan yang itu dulu.</p>
                  <Link href={`/ujian/${active.id}`} className={buttonClass()}>Lanjutkan tryout</Link>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-5 space-y-3">
                  {message && <Notice tone="galat">{message}</Notice>}
                  <div className="flex flex-wrap gap-3">
                    <Button type="submit" loading={pending || moving}>{pending || moving ? 'Sedang menyusun soal…' : 'Mulai sekarang'}</Button>
                    <Link href="/tryout" className={buttonClass('kedua')}>Batal</Link>
                  </div>
                </form>
              )}
            </Panel>
          );
        }}
      </Loaded>
    </div>
  );
}

const Rule = ({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) => (
  <li className="flex gap-4">
    <span className="grid size-12 shrink-0 place-items-center rounded-tombol bg-indigo-muda text-indigo"><Icon aria-hidden size={22} strokeWidth={1.75} /></span>
    <div><h2 className="font-semibold">{title}</h2><p>{children}</p></div>
  </li>
);
