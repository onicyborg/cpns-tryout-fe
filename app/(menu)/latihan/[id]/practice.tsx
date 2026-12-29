'use client';

import { Check, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import useSWR from 'swr';
import { Breadcrumb } from '@/components/breadcrumb';
import { Loaded } from '@/components/loaded';
import { Options, QuestionBody } from '@/components/question/question';
import { ReviewView } from '@/components/question/review';
import { QuestionSkeleton } from '@/components/question/review-skeleton';
import { StartPractice } from '@/components/start-practice';
import { Button, buttonClass } from '@/components/ui/button';
import { Notice } from '@/components/ui/notice';
import { Panel } from '@/components/ui/panel';
import { Skeleton } from '@/components/ui/skeleton';
import { api, ApiError } from '@/lib/api';
import type { Letter, Practice } from '@/lib/types';
import { useSubmit } from '@/lib/use-submit';

export function PracticeView({ id }: { id: string }) {
  const swr = useSWR<Practice, ApiError>(`/practices/${id}`, { revalidateOnFocus: false });
  return <Loaded swr={swr} skeleton={<div className="mx-auto max-w-[760px]"><Skeleton className="mb-6 h-9 w-72" /><QuestionSkeleton /></div>}>{(practice) => <Content key={id} practice={practice} reload={() => swr.mutate()} />}</Loaded>;
}

function Content({ practice, reload }: { practice: Practice; reload: () => Promise<unknown> }) {
  const { id, category, questions, status, scores } = practice;
  const total = questions.length;
  const firstEmpty = questions.find((q) => !q.answer)?.position;
  /** null berarti ringkasan. */
  const [position, setPosition] = useState<number | null>(firstEmpty ?? null);
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const question = position === null ? undefined : questions[position - 1];
  const reviewing = Boolean(question?.review);
  // Soal, pembahasan, dan ringkasan bergantian di tempat yang sama, jadi selalu dibaca dari atas.
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    top.current?.focus({ preventScroll: true });
  }, [position, reviewing]);
  const go = (to: number | null) => {
    moved.current = true;
    setPosition(to);
  };
  const finished = status === 'FINISHED';
  const next = finished ? null : (firstEmpty ?? null);

  return (
    <div className={question ? '' : 'mx-auto max-w-[760px]'}>
      <Breadcrumb trail={[['/materi', 'Materi'], [`/materi/${category.code}`, category.name]]} current="Latihan" />
      <div ref={top} tabIndex={-1} className="mb-3 flex items-baseline justify-between gap-4 outline-none">
        <h1 className="text-judul">Latihan {category.name}</h1>
        <p className="shrink-0 text-kecil text-abu">{question ? `Soal ${position} dari ${total}` : `${total} soal selesai`}</p>
      </div>
      <div aria-hidden className="mb-5 flex gap-1.5">
        {questions.map((q) => <span key={q.position} className="h-1.5 grow overflow-hidden rounded-full bg-garis"><span className={`block h-full origin-left rounded-full bg-indigo transition-transform duration-500 ease-datang ${q.answer || q.position === position ? '' : 'scale-x-0'}`} /></span>)}
      </div>
      {!question ? (
        <Panel className="animate-muncul lg:p-8">
          <h2 className="text-besar max-sm:text-judul">{category.subtest === 'TKP' ? `${scores?.points} dari ${scores?.max} poin` : `${scores?.correct} dari ${total} benar`}</h2>
          <p className="mt-2 mb-4">{scores?.points === scores?.max ? 'Semua jawabanmu bernilai penuh. Coba kategori lain, atau ulangi dengan soal baru.' : 'Buka lagi soal yang belum bernilai penuh, lalu bandingkan dengan cara cepatnya.'}</p>
          <ul className="grid grid-cols-5 gap-2">
            {questions.map((q) => {
              const full = q.points === 5;
              const tkp = category.subtest === 'TKP';
              return (
                <li key={q.position}>
                  <button type="button" onClick={() => go(q.position)} aria-label={`Soal ${q.position}, ${tkp ? `${q.points} poin` : full ? 'benar' : 'salah'}`} className={`flex min-h-12 w-full items-center justify-center gap-1.5 rounded-tombol border border-transparent font-semibold transition-[translate,border-color] hover:-translate-y-0.5 hover:border-indigo ${full ? 'bg-hijau-muda text-hijau' : tkp ? 'bg-lapis' : 'bg-merah-muda text-merah-teks'}`}>
                    {tkp ? <span className="text-kecil leading-4"><span className="block">{q.position}</span>{q.points} poin</span> : <>{full ? <Check aria-hidden size={18} strokeWidth={2} /> : <X aria-hidden size={18} strokeWidth={2} />}{q.position}</>}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <StartPractice code={category.code}>Latihan lagi</StartPractice>
            <Link href={`/materi/${category.code}`} className={buttonClass('kedua', 'max-lg:w-full')}>Kembali ke {category.name}</Link>
          </div>
        </Panel>
      ) : question.review ? (
        <ReviewView
          key={question.position}
          review={question.review}
          answer={question.answer}
          label={`Soal ${question.position}`}
          below={finished && position! < total ? (
            <div className="grid gap-3 sm:grid-cols-2"><Button onClick={() => go(position! + 1)} className="sm:order-last">Soal berikutnya</Button><Button variant="kedua" onClick={() => go(null)}>Ke ringkasan</Button></div>
          ) : <Button className="w-full" onClick={() => go(next)}>{next ? 'Soal berikutnya' : 'Lihat ringkasan'}</Button>}
        />
      ) : (
        <Answering key={question.position} id={id} question={question} reload={() => { moved.current = true; return reload(); }} />
      )}
    </div>
  );
}

function Answering({ id, question, reload }: { id: string; question: Practice['questions'][number]; reload: () => Promise<unknown> }) {
  const [choice, setChoice] = useState<Letter | null>(null);
  const { onSubmit, pending, message } = useSubmit(async () => {
    try {
      await api('POST', `/practices/${id}/questions/${question.position}/answer`, { answer: choice });
    } catch (e) {
      // Sudah dijawab di tab lain: cukup tampilkan pembahasannya.
      if (!(e instanceof ApiError && e.code === 'ALREADY_ANSWERED')) throw e;
    }
    await reload();
  });
  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-[760px] animate-muncul space-y-4">
      <Panel className="space-y-4">
        <QuestionBody {...question} />
        <Options {...question} name="jawaban" value={choice} onChange={setChoice} disabled={pending} />
      </Panel>
      {message && <Notice tone="galat">{message}</Notice>}
      <Button type="submit" disabled={!choice} loading={pending} className="max-lg:w-full">{pending ? 'Memeriksa…' : 'Periksa jawaban'}</Button>
    </form>
  );
}
