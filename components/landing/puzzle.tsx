'use client';

import { Check, RotateCw, X, Zap } from 'lucide-react';
import { useState } from 'react';
import { buttonClass } from '@/components/ui/button';

type Puzzle = { terms: number[]; answer: number; choices: number[]; gaps: string[]; pattern: string; quick: string };
const PUZZLES: Puzzle[] = [
  { terms: [3, 4, 6, 10, 18], answer: 34, choices: [26, 32, 34], gaps: ['+1', '+2', '+4', '+8', '+16'], pattern: 'Selisihnya selalu dikali 2, jadi berikutnya +16.', quick: 'Kali 2, lalu kurangi 2. Jadi 18 × 2 − 2 = 34.' },
  { terms: [2, 6, 12, 20, 30], answer: 42, choices: [40, 42, 44], gaps: ['+4', '+6', '+8', '+10', '+12'], pattern: 'Selisihnya bertambah 2 terus, jadi berikutnya +12.', quick: 'Ini 1 × 2, 2 × 3, 3 × 4, dan seterusnya. Yang keenam 6 × 7 = 42.' },
  { terms: [5, 8, 7, 10, 9], answer: 12, choices: [8, 11, 12], gaps: ['+3', '−1', '+3', '−1', '+3'], pattern: 'Naik 3, turun 1, lalu berulang. Berikutnya +3.', quick: 'Baca lompat satu: 8, 10, lalu 12.' },
];

/** Teka-teki deret di pembuka. Busur selisihnya tergambar setelah pengunjung menebak. */
export function Puzzle() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const puzzle = PUZZLES[index]!;
  const solved = picked === puzzle.answer;
  const hint = picked !== null;
  const next = () => {
    setIndex((index + 1) % PUZZLES.length);
    setPicked(null);
  };
  return (
    <section aria-label="Coba satu soal deret" className="overflow-hidden rounded-[28px] bg-malam p-5 text-putih sm:p-8 lg:p-10">
      <div key={index} className="relative -mx-1 grid grid-cols-6 pt-14 sm:-mx-2 sm:pt-20 lg:-mx-3">
        {puzzle.gaps.map((gap, i) => {
          const last = i === puzzle.gaps.length - 1;
          const shown = last ? solved : hint;
          const delay = last ? 0 : i * 140;
          return (
            <div key={i} aria-hidden className="absolute top-0 h-14 sm:h-20" style={{ left: `${((i + 0.5) / 6) * 100}%`, width: `${100 / 6}%` }}>
              <svg viewBox="0 0 100 50" preserveAspectRatio="none" className={`absolute inset-x-[8%] bottom-1.5 h-6 w-[84%] sm:h-9 ${last ? 'text-malam-hijau' : 'text-malam-indigo'}`}>
                <path d="M2 50C10 -12 90 -12 98 50" fill="none" strokeWidth="2" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" className="stroke-malam-garis" />
                <path d="M2 50C10 -12 90 -12 98 50" fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" strokeDashoffset={shown ? 0 : 1} className={`transition-[stroke-dashoffset,opacity] duration-600 ease-datang ${shown ? '' : 'opacity-0'}`} style={{ transitionDelay: `${delay}ms` }} />
              </svg>
              <span className={`absolute inset-x-0 top-0 text-center font-bold tabular-nums transition-[opacity,translate] duration-400 ease-datang sm:text-sedang ${last ? 'text-malam-hijau' : 'text-malam-indigo'} ${shown ? '' : 'translate-y-2 opacity-0'}`} style={{ transitionDelay: `${delay + 200}ms` }}>{gap}</span>
            </div>
          );
        })}
        {[...puzzle.terms, null].map((term, i) => (
          <div key={i} className="px-1 sm:px-2 lg:px-3">
            <div
              style={{ animationDelay: `${120 + i * 70}ms` }}
              className={`grid aspect-square animate-balik place-items-center rounded-[14px] text-sedang font-extrabold transition-colors duration-300 sm:rounded-[22px] sm:text-[44px] lg:text-[64px] ${term !== null ? 'bg-putih text-malam' : solved ? 'bg-hijau-kuat' : 'border-2 border-dashed border-malam-indigo text-malam-indigo'}`}
            >
              {term ?? (solved ? <span className="animate-balik">{puzzle.answer}</span> : '?')}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 flex min-h-36 flex-col gap-5 sm:mt-9 lg:min-h-24 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div role="group" aria-label="Pilih angka berikutnya" className="flex shrink-0 gap-2.5">
          {puzzle.choices.map((choice) => {
            const chosen = picked === choice;
            const right = chosen && solved;
            const wrong = chosen && !solved;
            return (
              <button
                key={choice}
                type="button"
                disabled={solved}
                aria-pressed={chosen}
                onClick={() => setPicked(choice)}
                className={`flex h-14 min-w-20 items-center justify-center gap-1.5 rounded-tombol border-2 px-4 text-sedang tabular-nums transition-[background-color,border-color,scale] active:scale-95 max-sm:grow ${right ? 'border-hijau-kuat bg-hijau-kuat' : wrong ? 'animate-goyang border-malam-merah text-malam-merah' : 'border-malam-garis bg-malam-terang enabled:hover:border-malam-indigo disabled:opacity-60'}`}
              >
                {right && <Check aria-hidden size={20} strokeWidth={2.5} />}
                {wrong && <X aria-hidden size={20} strokeWidth={2.5} />}
                {choice}
              </button>
            );
          })}
        </div>
        <div role="status" className="grow">
          {!hint && <p className="text-malam-abu lg:text-bagian lg:font-medium">Berapa angka berikutnya? Tebak dulu, polanya muncul setelah itu.</p>}
          {hint && !solved && <p key={picked} className="animate-muncul lg:text-bagian lg:font-medium">Belum tepat. Lihat selisih di atas ubinnya, lalu coba lagi.</p>}
          {solved && (
            <div className="space-y-2.5">
              <p className="animate-muncul lg:text-bagian lg:font-medium">Tepat. {puzzle.pattern}</p>
              <p className="flex w-fit animate-muncul items-start gap-2 rounded-tombol bg-kuning px-3 py-2 font-semibold text-malam" style={{ animationDelay: '500ms' }}><Zap aria-hidden size={20} strokeWidth={2} className="mt-0.5 shrink-0" /><span><span className="sr-only">Cara cepat: </span>{puzzle.quick}</span></p>
            </div>
          )}
        </div>
        {solved && <button type="button" onClick={next} className={buttonClass('malam', 'animate-muncul shrink-0')}><RotateCw aria-hidden size={18} strokeWidth={2} />Soal lain</button>}
      </div>
    </section>
  );
}
