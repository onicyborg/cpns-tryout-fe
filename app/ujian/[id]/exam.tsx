'use client';

import { ChevronLeft, Eye, EyeOff, Flag, Grid3x3, WifiOff, X } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import useSWR from 'swr';
import icon from '@/app/icon.png';
import { Loaded } from '@/components/loaded';
import { Options, QuestionBody } from '@/components/question/question';
import { QuestionSkeleton } from '@/components/question/review-skeleton';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Notice } from '@/components/ui/notice';
import { Skeleton } from '@/components/ui/skeleton';
import { ThemeToggle } from '@/components/theme-toggle';
import { useUser } from '@/components/user-provider';
import { api, ApiError, get } from '@/lib/api';
import { remainingUntil } from '@/lib/clock';
import { formatClock, minutesBetween } from '@/lib/format';
import type { Exam, Letter } from '@/lib/types';
import { useAnswers } from '@/lib/use-answers';
import { useMarks } from '@/lib/use-marks';
import { useOnline } from '@/lib/use-online';
import { useRemaining } from '@/lib/use-remaining';
import { NumberGrid } from './number-grid';

const once = { revalidateOnFocus: false, revalidateOnReconnect: false };

export function ExamLoader({ id }: { id: string }) {
  const router = useRouter();
  // Kunci baru di setiap kunjungan: salinan lama tidak memuat jawaban yang tersimpan setelahnya.
  const [visit] = useState(() => Date.now());
  const swr = useSWR<Exam, ApiError>([`/tryouts/${id}`, visit], ([path]: [string, number]) => get<Exam>(path), once);
  const ended = swr.error?.code === 'ATTEMPT_ENDED';
  useEffect(() => {
    if (ended) router.replace(`/riwayat/${id}`);
  }, [ended, id, router]);
  if (ended) return <p role="status" className="grid min-h-dvh place-content-center text-abu">Membuka hasil…</p>;
  if (!swr.data) return <main className="mx-auto max-w-3xl px-4 py-8"><Loaded swr={swr} skeleton={<><Skeleton className="mb-8 h-14 w-full" /><QuestionSkeleton /></>}>{() => null}</Loaded></main>;
  return <ExamScreen exam={swr.data} />;
}

type Asking = { type: 'leave'; to: number } | { type: 'finish'; remaining: number } | { type: 'numbers' } | null;

function ExamScreen({ exam }: { exam: Exam }) {
  const { id, questions, startedAt, endsAt } = exam;
  const router = useRouter();
  const { name } = useUser();
  const online = useOnline();
  const heading = useRef<HTMLHeadingElement>(null);
  const [timeUp, setTimeUp] = useState(false);
  /** Ditolak server padahal waktunya masih banyak: tryout ini sudah diselesaikan di tab atau perangkat lain. */
  const [closed, setClosed] = useState(false);
  const { queue, sent, failing, save, flush, clear } = useAnswers(id, () => {
    setClosed(remainingUntil(endsAt) > 5000);
    setTimeUp(true);
  });
  const { marks, toggle: toggleMark, clear: clearMarks } = useMarks(id);

  const received: Record<number, Letter> = { ...Object.fromEntries(questions.flatMap((q) => (q.answer ? [[q.position, q.answer]] : []))), ...sent };
  const answers = { ...received, ...queue };
  const total = questions.length;
  const answered = Object.keys(answers).length;
  const firstEmpty = (except?: number) => questions.find((q) => !answers[q.position] && q.position !== except)?.position;

  const [position, setPosition] = useState(() => firstEmpty() ?? 1);
  const [choice, setChoice] = useState<Letter | null>(() => answers[position] ?? null);
  const [asking, setAsking] = useState<Asking>(null);
  const [showNumbers, setShowNumbers] = useState(true);
  const [finishing, setFinishing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const question = questions[position - 1]!;
  const unsaved = choice !== null && choice !== answers[position];
  const complete = answered === total;
  const marked = marks.includes(position);

  function go(to: number, next: Letter | null = answers[to] ?? null) {
    setPosition(to);
    setChoice(next);
    setAsking(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Tunggu dialog tertutup, karena dialog mengembalikan fokus ke tombol pembukanya.
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  }
  const open = (to: number) => (unsaved && to !== position ? setAsking({ type: 'leave', to }) : go(to));
  const last = position === total;
  const emptyNext = firstEmpty(position) ?? position;

  function saveAndGo(to: number) {
    if (!choice) return;
    save(position, choice);
    go(to, to === position ? choice : (answers[to] ?? null));
  }

  async function finish() {
    setFinishing(true);
    setMessage(null);
    try {
      if (!(await flush())) throw new ApiError(0, 'OFFLINE', 'Masih ada jawaban yang belum terkirim. Periksa internetmu, lalu coba lagi.');
      await api('POST', `/tryouts/${id}/finish`);
      clearMarks();
      router.replace(`/riwayat/${id}`);
    } catch (e) {
      setMessage(e instanceof ApiError ? e.message : 'Ada yang tidak beres. Coba lagi sebentar.');
      setFinishing(false);
    }
  }

  const askFinish = () => {
    // Di soal terakhir tidak ada tombol simpan, jadi jawabannya disimpan di sini.
    if (last && unsaved) save(position, choice);
    setMessage(null);
    setAsking({ type: 'finish', remaining: remainingUntil(endsAt) });
  };
  const finishButton = <Button disabled={!complete} onClick={askFinish} title={complete ? undefined : 'Aktif setelah semua soal dijawab'}>Selesaikan ujian</Button>;
  const numbers = <NumberGrid key={Math.floor((position - 1) / 40)} total={total} answers={answers} marks={marks} current={position} onPick={open} />;
  const unsent = Object.keys(queue).length;

  return (
    <div className="min-h-dvh max-lg:pb-28">
      <header className="sticky top-0 z-10 border-b border-garis bg-kartu">
        <div aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 bg-garis"><div className="h-full origin-left bg-hijau" style={{ transform: `scaleX(${answered / total})` }} /></div>
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 lg:px-10">
          <div className="flex items-center gap-3 max-lg:hidden">
            <Image src={icon} alt="" width={32} height={32} />
            <div>
              <p className="font-bold">Simulasi SKD</p>
              <p className="text-kecil text-abu">Web latihan, bukan situs BKN</p>
            </div>
          </div>
          <div className="flex items-center gap-x-8 max-lg:w-full max-lg:justify-between">
            <dl className="flex gap-8 max-lg:hidden">
              <Fact label="Peserta"><span className="block max-w-40 truncate">{name}</span></Fact>
              <Fact label="Batas waktu">{minutesBetween(startedAt, endsAt)} menit</Fact>
              <Fact label="Jumlah soal">{total}</Fact>
              <Fact label="Sudah dijawab"><span className="text-hijau">{answered}</span></Fact>
              <Fact label="Belum dijawab"><span className="text-merah-teks">{total - answered}</span></Fact>
            </dl>
            <Countdown endsAt={endsAt} onEnd={() => setTimeUp(true)} />
            <div className="flex items-center gap-3"><span className="max-lg:hidden"><ThemeToggle /></span>{finishButton}</div>
          </div>
          <div className="flex w-full items-center justify-between lg:hidden">
            <p className="text-kecil text-abu">Dijawab {answered} dari {total}</p>
            <ThemeToggle className="ml-auto mr-3" />
            <button type="button" onClick={() => setAsking({ type: 'numbers' })} className="flex min-h-11 items-center gap-2 rounded-tombol px-1 font-semibold text-indigo">
              <Grid3x3 aria-hidden size={20} strokeWidth={1.75} />Nomor soal
            </button>
          </div>
        </div>
      </header>

      <main className={`mx-auto grid max-w-[1440px] items-start gap-7 px-4 py-5 lg:px-10 ${showNumbers ? 'lg:grid-cols-[minmax(0,1fr)_322px]' : 'lg:grid-cols-[minmax(0,1fr)_auto]'}`}>
        <div className="min-w-0">
          {(!online || failing) && (
            <div role="alert" className="mb-4 flex gap-3 rounded-tombol bg-merah-muda px-4 py-3">
              <WifiOff aria-hidden size={20} strokeWidth={1.75} className="mt-[3px] shrink-0 text-merah-teks" />
              <div>
                <p className="font-semibold text-merah-teks">Koneksi terputus. Waktu tetap berjalan.</p>
                <p>Jawaban yang kamu simpan ditahan di perangkat ini, lalu dikirim begitu tersambung. Jangan tutup halaman ini.</p>
              </div>
            </div>
          )}
          <div className="mb-3 flex items-center justify-between gap-x-4">
            <div className="min-w-0">
              <h1 ref={heading} tabIndex={-1} className="text-bagian outline-none">Soal nomor {position}</h1>
              <p className="text-kecil text-abu">{question.subtest}, {question.category}</p>
            </div>
            <Button variant="kedua" aria-pressed={marked} onClick={() => toggleMark(position)} className={`shrink-0 ${marked ? 'border-indigo bg-indigo-muda' : ''}`}>
              <Flag aria-hidden size={18} strokeWidth={1.75} fill={marked ? 'currentColor' : 'none'} />Ragu-ragu
            </Button>
          </div>
          <div className="space-y-5 lg:rounded-panel lg:border lg:border-garis lg:bg-kartu lg:p-8">
            <QuestionBody {...question} />
            <Options {...question} name={`soal-${position}`} value={choice} onChange={setChoice} />
          </div>
          <div className="mt-4 flex gap-3 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-10 max-lg:gap-2 max-lg:border-t max-lg:border-garis max-lg:bg-kartu max-lg:p-4 max-lg:pb-[max(16px,env(safe-area-inset-bottom))]">
            <Button variant="kedua" disabled={position === 1} onClick={() => open(position - 1)} className="lg:mr-auto">
              <ChevronLeft aria-hidden size={20} strokeWidth={1.75} className="-ml-1 max-sm:-mr-1" /><span className={last ? '' : 'max-sm:sr-only'}>Sebelumnya</span>
            </Button>
            {last ? (
              <Button onClick={askFinish} className="max-lg:grow">Selesaikan ujian</Button>
            ) : (
              <>
                <Button variant="kedua" onClick={() => go(position + 1)} className="max-sm:px-3">Lewati</Button>
                <Button disabled={!choice} onClick={() => saveAndGo(position + 1)} className="max-lg:grow max-sm:px-3">Simpan & lanjut</Button>
              </>
            )}
          </div>
          {complete && <p role="status" className="mt-4">Semua soal sudah dijawab. Periksa lagi kalau perlu, lalu tekan “Selesaikan ujian”.</p>}
          <p className="mt-4 text-center text-kecil text-abu lg:hidden">Web latihan, bukan situs BKN</p>
        </div>
        <aside aria-label="Nomor soal" className="max-lg:hidden">
          {showNumbers ? (
            <div className="rounded-panel border border-garis bg-kartu p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-bagian">Nomor soal</h2>
                <Button variant="teks" className="px-2" onClick={() => setShowNumbers(false)}><EyeOff aria-hidden size={20} strokeWidth={1.75} />Sembunyikan</Button>
              </div>
              {numbers}
            </div>
          ) : (
            <Button variant="kedua" onClick={() => setShowNumbers(true)}><Eye aria-hidden size={20} strokeWidth={1.75} />Tampilkan nomor soal</Button>
          )}
        </aside>
      </main>

      <Dialog sheet title="Nomor soal" open={asking?.type === 'numbers' && !timeUp} onClose={() => setAsking(null)}>
        <button type="button" aria-label="Tutup" onClick={() => setAsking(null)} className="absolute top-2 right-2 grid size-11 place-items-center rounded-tombol"><X aria-hidden size={24} strokeWidth={1.75} /></button>
        {numbers}
      </Dialog>
      <Dialog
        title="Jawaban belum disimpan"
        open={asking?.type === 'leave' && !timeUp}
        onClose={() => setAsking(null)}
        actions={
          asking?.type === 'leave' && (
            <>
              <Button variant="kedua" onClick={() => go(asking.to)}>Tinggalkan</Button>
              <Button onClick={() => saveAndGo(asking.to)}>Simpan jawaban</Button>
            </>
          )
        }
      >
        <p>Kamu memilih {choice} di nomor {position}, tetapi belum menyimpannya. Kalau ditinggalkan, pilihan ini tidak dihitung.</p>
      </Dialog>
      <Dialog
        title="Selesaikan ujian?"
        open={asking?.type === 'finish' && complete && !timeUp}
        onClose={finishing ? undefined : () => setAsking(null)}
        actions={
          <>
            <Button variant="kedua" disabled={finishing} onClick={() => setAsking(null)}>Kembali ke soal</Button>
            <Button loading={finishing} onClick={() => void finish()}>{finishing ? 'Sedang menilai…' : 'Ya, selesaikan'}</Button>
          </>
        }
      >
        {asking?.type === 'finish' && (
          <p>
            Semua {total} soal sudah dijawab, dan waktu masih {Math.floor(asking.remaining / 60_000)} menit {Math.floor(asking.remaining / 1000) % 60} detik. Setelah selesai, jawaban tidak bisa diubah.
            {unsaved && ` Pilihan baru di nomor ${position} belum disimpan, jadi yang dihitung tetap ${answers[position]}.`}
          </p>
        )}
        {marks.length > 0 && <p className="mt-2">Masih ada {marks.length} soal yang kamu tandai ragu-ragu: nomor {marks.join(', ')}.</p>}
        {message && <div className="mt-3"><Notice tone="galat">{message}</Notice></div>}
      </Dialog>
      <Dialog
        title="Belum bisa diselesaikan"
        open={asking?.type === 'finish' && !complete && !timeUp}
        onClose={() => setAsking(null)}
        actions={<Button onClick={() => go(emptyNext)}>{emptyNext === position ? 'Kembali ke soal' : `Ke soal nomor ${emptyNext}`}</Button>}
      >
        <p>Masih ada {total - answered} soal yang belum dijawab. Ujian bisa diselesaikan setelah semuanya dijawab, atau berakhir sendiri saat waktu habis.</p>
      </Dialog>
      <Dialog
        title={closed ? 'Tryout sudah selesai' : 'Waktu habis'}
        open={timeUp}
        actions={
          <Button onClick={() => { clear(); clearMarks(); router.replace(`/riwayat/${id}`); }}>Lihat hasil</Button>
        }
      >
        {closed ? <p>Tryout ini sudah diselesaikan di tab atau perangkat lain, jadi jawabannya tidak bisa diubah lagi.</p> : (
          <>
            <p>Jawaban yang sudah kamu simpan terkumpul: {Object.keys(received).length} dari {total} soal. Pilihan yang belum disimpan tidak dihitung.</p>
            {unsent > 0 && <p className="mt-2">{unsent} jawaban belum sempat terkirim karena koneksi terputus, jadi tidak ikut dihitung.</p>}
          </>
        )}
      </Dialog>
    </div>
  );
}

const Fact = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div><dt className="text-kecil text-abu">{label}</dt><dd className="font-bold tabular-nums">{children}</dd></div>
);

function Countdown({ endsAt, onEnd }: { endsAt: string; onEnd: () => void }) {
  const remaining = useRemaining(endsAt);
  const over = remaining === 0;
  const end = useRef(onEnd);
  useEffect(() => {
    end.current = onEnd;
  });
  useEffect(() => {
    if (over) end.current();
  }, [over]);
  // Pembaca layar hanya diberi tahu saat menitnya tepat 10, 5, dan 1.
  const minutes = Math.ceil(remaining / 60_000);
  return (
    <div>
      <p className="text-kecil text-abu">Sisa waktu</p>
      <p role="timer" className={`text-[24px] leading-7 font-bold tabular-nums transition-colors lg:text-angka ${minutes <= 5 ? 'text-merah-teks' : ''}`}>{formatClock(remaining)}</p>
      <p role="status" className="sr-only">{[10, 5, 1].includes(minutes) && `Sisa waktu ${minutes} menit`}</p>
    </div>
  );
}
