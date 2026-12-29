'use client';

import { RotateCcw, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useInView } from '@/lib/use-in-view';
import { useReducedMotion } from '@/lib/use-reduced-motion';

const PROBLEMS = [
  { label: 'Persen', question: '12,5% dari 640 adalah …', slow: ['12,5% = 12,5 ÷ 100', '12,5 × 640 = 8.000', '8.000 ÷ 100', 'Jadi 80'], quick: ['12,5% sama dengan ⅛', '640 ÷ 8 = 80'] },
  { label: 'Rata-rata', question: 'Rata-rata 4 nilai adalah 75. Ditambah satu nilai 90, rata-ratanya menjadi …', slow: ['Jumlah lama 4 × 75 = 300', 'Jumlah baru 300 + 90 = 390', 'Banyak nilai 4 + 1 = 5', '390 ÷ 5 = 78'], quick: ['90 lebih 15 dari 75', '15 dibagi ke 5 nilai = 3, jadi 78'] },
  { label: 'Silogisme', question: 'Semua A adalah B. Sebagian C adalah A. Simpulannya …', slow: ['Gambar lingkaran A di dalam B', 'Gambar C yang memotong A', 'Cari bagian C yang pasti ada di B', 'Jadi, sebagian C adalah B'], quick: ['Coret A yang muncul dua kali', 'Sisanya: sebagian C adalah B'] },
];
const BEAT = 950;

/** Dua cara mengerjakan soal yang sama, langkah demi langkah dengan tempo yang sama. */
export function Race() {
  const root = useRef<HTMLDivElement>(null);
  const seen = useInView(root, 0.4);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [beat, setBeat] = useState(0);
  const { question, slow, quick } = PROBLEMS[index]!;
  const shown = reduced ? slow.length : beat;

  useEffect(() => {
    if (!seen || reduced || beat >= slow.length) return;
    const timer = setTimeout(() => setBeat(beat + 1), beat ? BEAT : 500);
    return () => clearTimeout(timer);
  }, [seen, reduced, beat, slow.length]);

  const column = (steps: string[], fast: boolean) => {
    const finished = shown >= steps.length;
    return (
      <div className={`rounded-panel border-2 p-5 transition-colors duration-300 lg:p-7 ${fast ? 'border-kuning bg-kuning-muda' : 'border-garis bg-kartu'}`}>
        <h3 className="flex min-h-9 items-center gap-2.5 text-sedang">
          {fast && <span className="grid size-9 place-items-center rounded-tombol bg-kuning text-malam"><Zap aria-hidden size={20} strokeWidth={2} /></span>}
          {fast ? 'Cara cepat' : 'Cara biasa'}
        </h3>
        <ol className="mt-5 space-y-3">
          {steps.map((step, i) => (
            <li key={step} className={`text-bagian transition-[opacity,translate] duration-400 ease-datang ${i < shown ? '' : 'translate-x-4 opacity-0'} ${i === steps.length - 1 ? '' : 'font-medium text-abu'}`}>{step}</li>
          ))}
        </ol>
        <p className={`mt-5 text-kecil font-semibold transition-opacity duration-300 ${finished ? '' : 'opacity-0'}`}>Selesai dalam {steps.length} langkah</p>
      </div>
    );
  };

  return (
    <div ref={root}>
      <div className="flex flex-wrap items-center gap-2.5">
        {PROBLEMS.map((p, i) => (
          <button key={p.label} type="button" aria-pressed={i === index} onClick={() => { setIndex(i); setBeat(0); }} className={`min-h-11 rounded-tombol border px-4 font-semibold transition-colors ${i === index ? 'border-indigo-kuat bg-indigo-kuat text-putih' : 'border-batas/60 bg-kartu hover:border-indigo hover:text-indigo'}`}>{p.label}</button>
        ))}
        {!reduced && <Button variant="teks" onClick={() => setBeat(0)}><RotateCcw aria-hidden size={18} strokeWidth={2} />Ulangi</Button>}
      </div>
      <p className="mt-6 text-sedang text-balance sm:min-h-15 lg:min-h-0">{question}</p>
      <div key={index} className="mt-5 grid gap-4 md:grid-cols-2 lg:gap-6">{column(slow, false)}{column(quick, true)}</div>
    </div>
  );
}
