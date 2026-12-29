'use client';

import { useEffect, useRef, useState } from 'react';
import { CountUp } from '@/components/motion/count-up';
import { Options } from '@/components/question/question';
import { Button } from '@/components/ui/button';
import { formatClock } from '@/lib/format';
import { LETTERS, type Letter } from '@/lib/types';
import { useInView } from '@/lib/use-in-view';

const options = (...texts: string[]) => Object.fromEntries(LETTERS.map((l, i) => [l, texts[i]!])) as Record<Letter, string>;
type Item = { subtest: string; category: string; body: string; options: Record<Letter, string>; points: Partial<Record<Letter, number>> };
const QUESTIONS: Item[] = [
  { subtest: 'TWK', category: 'Empat Konsensus Kebangsaan', body: 'Musyawarah untuk mengambil keputusan bersama adalah pengamalan Pancasila, sila …', options: options('Pertama', 'Kedua', 'Ketiga', 'Keempat', 'Kelima'), points: { D: 5 } },
  { subtest: 'TWK', category: 'Bahasa Indonesia', body: 'Kata yang ditulis dalam bentuk baku adalah …', options: options('apotik', 'apotek', 'nasehat', 'resiko', 'ijin'), points: { B: 5 } },
  { subtest: 'TIU', category: 'Berhitung', body: '25% dari 84 adalah …', options: options('19', '20', '21', '22', '24'), points: { C: 5 } },
  { subtest: 'TIU', category: 'Silogisme', body: 'Semua pegawai mengisi presensi. Rani tidak mengisi presensi. Simpulannya …', options: options('Rani pegawai baru', 'Rani bukan pegawai', 'Rani pegawai yang lupa', 'Sebagian pegawai tidak mengisi presensi', 'Tidak dapat disimpulkan'), points: { B: 5 } },
  { subtest: 'TKP', category: 'Pelayanan Publik', body: 'Antrean di loketmu panjang, dan seorang lansia terlihat kelelahan berdiri. Kamu …', options: options('Meminta beliau bersabar karena yang lain juga menunggu', 'Melaporkan antrean panjang itu kepada atasan', 'Meminta petugas lain mengurus beliau', 'Menanyakan keperluannya, lalu melanjutkan sesuai nomor antrean', 'Mempersilakan beliau duduk, lalu melayaninya lewat jalur prioritas'), points: { A: 1, B: 2, C: 3, D: 4, E: 5 } },
];
const TOTAL = QUESTIONS.length;
const LIMIT = 5 * 60_000;

/** Layar ujian kecil yang benar-benar bisa dikerjakan, dengan aturan yang sama: jawaban dihitung setelah disimpan. */
export function MiniExam() {
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, 0.4);
  const [answers, setAnswers] = useState<Record<number, Letter>>({});
  const [position, setPosition] = useState(1);
  const [choice, setChoice] = useState<Letter | null>(null);
  const [done, setDone] = useState(false);
  const [left, setLeft] = useState(LIMIT);
  const over = left === 0;
  const running = seen && !done && !over;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setLeft((ms) => Math.max(0, ms - 1000)), 1000);
    return () => clearInterval(timer);
  }, [running]);

  const question = QUESTIONS[position - 1]!;
  const answered = Object.keys(answers).length;
  const points = QUESTIONS.reduce((sum, q, i) => sum + (q.points[answers[i + 1]!] ?? 0), 0);
  const open = (to: number, from = answers) => {
    setPosition(to);
    setChoice(from[to] ?? null);
  };
  function save() {
    if (!choice) return;
    const next = { ...answers, [position]: choice };
    setAnswers(next);
    const empty = QUESTIONS.findIndex((_, i) => !next[i + 1]) + 1;
    open(position < TOTAL && !next[position + 1] ? position + 1 : empty || position, next);
  }
  function reset() {
    setAnswers({});
    setLeft(LIMIT);
    setDone(false);
    open(1, {});
  }

  return (
    <div ref={root} className="tegak overflow-hidden rounded-[22px] border border-garis bg-kartu shadow-angkat">
      <div className="flex items-center justify-between gap-4 border-b border-garis px-4 py-3 sm:px-6">
        <p className="font-bold">Contoh simulasi<span className="block text-kecil font-normal text-abu">{answered} dari {TOTAL} dijawab</span></p>
        <div className="flex items-center gap-4 sm:gap-8">
          <p className="text-kecil text-abu">Sisa waktu<span className="block text-sedang text-tinta tabular-nums">{formatClock(left).slice(3)}</span></p>
          <Button disabled={answered < TOTAL || done || over} onClick={() => setDone(true)}>Selesai</Button>
        </div>
      </div>
      {done || over ? (
        <div role="status" className="grid min-h-100 place-content-center justify-items-center gap-3 p-6 text-center">
          <p className="text-layar tabular-nums"><CountUp value={points} /></p>
          <p className="text-abu">dari {TOTAL * 5} poin</p>
          <p className="max-w-[44ch]">{points === TOTAL * 5 ? 'Semua bernilai penuh.' : 'Di dalam Jitu, tiap nomor yang belum bernilai penuh bisa kamu buka pembahasannya.'}</p>
          <Button variant="kedua" onClick={reset}>Ulangi contohnya</Button>
        </div>
      ) : (
        <div className="grid gap-6 p-4 sm:p-6 md:grid-cols-[minmax(0,1fr)_200px]">
          <div className="min-w-0 md:min-h-112">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-bagian">Soal nomor {position}</h3>
              <p className="text-kecil text-abu">{question.subtest}, {question.category}</p>
            </div>
            <p className="mb-4 text-soal">{question.body}</p>
            <Options body="" options={question.options} images={{ body: [], options: {} }} name={`contoh-${position}`} value={choice} onChange={setChoice} />
            <Button disabled={!choice} onClick={save} className="mt-4 max-sm:w-full">Simpan dan lanjutkan</Button>
          </div>
          <div className="max-md:order-first">
            <p className="mb-2 text-kecil font-semibold text-abu">Nomor soal</p>
            <ol className="grid grid-cols-5 gap-2 md:grid-cols-3">
              {QUESTIONS.map((_, i) => {
                const n = i + 1;
                const answer = answers[n];
                return (
                  <li key={n}>
                    <button type="button" aria-current={n === position ? 'true' : undefined} aria-label={`Nomor ${n}, ${answer ? `dijawab ${answer}` : 'belum dijawab'}`} onClick={() => open(n)} className={`grid h-12 w-full place-content-center rounded-tombol text-kecil leading-4 font-bold text-putih transition-colors duration-300 ${answer ? 'bg-hijau-kuat' : 'bg-merah-kuat'} ${n === position ? 'outline-3 outline-offset-1 outline-tinta' : ''}`}>
                      <span>{n}</span>{answer && <span className="animate-balik">{answer}</span>}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
