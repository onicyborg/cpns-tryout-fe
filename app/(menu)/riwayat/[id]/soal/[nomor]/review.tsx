'use client';

import Link from 'next/link';
import useSWR from 'swr';
import { Breadcrumb } from '@/components/breadcrumb';
import { Loaded } from '@/components/loaded';
import { ReviewView } from '@/components/question/review';
import { ReviewSkeleton } from '@/components/question/review-skeleton';
import { buttonClass, type ButtonVariant } from '@/components/ui/button';
import { formatDay } from '@/lib/format';
import { needsReview, type Letter, type Result, type Review } from '@/lib/types';

export function TryoutReview({ id, position, all }: { id: string; position: number; all: boolean }) {
  const { data: result } = useSWR<Result>(`/tryouts/${id}/result`);
  const swr = useSWR<Review & { answer: Letter | null }>(`/tryouts/${id}/questions/${position}/review`);
  const list = result?.questions.filter((q) => all || needsReview(q)).map((q) => q.position) ?? [];
  const index = list.indexOf(position);
  const link = (to: number | undefined, label: string, variant: ButtonVariant) =>
    to ? <Link href={`/riwayat/${id}/soal/${to}${all ? '?semua=1' : ''}`} className={buttonClass(variant)}>{label}</Link> : <span className="min-w-28" />;
  const move = index >= 0 && list.length > 1 && (
    <nav aria-label="Pindah soal" className="flex items-center justify-between gap-4 max-[360px]:flex-wrap max-[360px]:gap-2">
      {link(list[index - 1], 'Sebelumnya', 'kedua')}
      <span className="text-center text-kecil whitespace-nowrap text-abu max-[360px]:order-first max-[360px]:w-full">{index + 1} dari {list.length}</span>
      {link(list[index + 1], 'Berikutnya', 'utama')}
    </nav>
  );
  return (
    <>
      <Breadcrumb trail={[['/riwayat', 'Riwayat'], [`/riwayat/${id}${all ? '?semua=1' : ''}`, result ? `Hasil ${formatDay(result.finishedAt)}` : 'Hasil']]} current="Pembahasan" />
      <div className="mb-5 flex items-center justify-between gap-4">
        <h1 className="text-judul">Pembahasan</h1>
        <div className="max-lg:hidden">{move}</div>
      </div>
      <Loaded swr={swr} skeleton={<ReviewSkeleton />}>{(review) => <ReviewView key={position} review={review} answer={review.answer} label={`Soal ${position}, ${review.category.subtest} ${review.category.name}`} />}</Loaded>
      <div className="mt-6 lg:ml-auto lg:w-fit">{move}</div>
    </>
  );
}
