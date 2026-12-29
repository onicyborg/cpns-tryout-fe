'use client';

import { ArrowRight, Check, Pause, Play, X, Zap } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { buttonClass } from '@/components/ui/button';
import { SUBTESTS } from '@/lib/format';
import type { Subtest } from '@/lib/types';
import { useInView } from '@/lib/use-in-view';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { useSlider } from '@/lib/use-slider';

type Test = { questions: number; body: string; choices: string[]; right: number; why: string; quick: string };
const ORDER = ['TWK', 'TIU', 'TKP'] as const;
const TESTS: Record<Subtest, Test> = {
  TWK: {
    questions: 30,
    body: 'Peristiwa apa yang terjadi pada 28 Oktober 1928?',
    choices: ['Dekrit Presiden', 'Sumpah Pemuda', 'Supersemar'],
    right: 1,
    why: 'Kongres Pemuda II menghasilkan ikrar satu tanah air, satu bangsa, dan satu bahasa persatuan.',
    quick: 'Ingat jaraknya: 17 tahun sebelum merdeka.',
  },
  TIU: {
    questions: 35,
    body: 'Berapa angka berikutnya?',
    choices: ['26', '32', '34'],
    right: 2,
    why: 'Selisihnya selalu dikali 2, jadi berikutnya +16.',
    quick: 'Kali 2, lalu kurangi 2. Jadi 18 × 2 − 2 = 34.',
  },
  TKP: {
    questions: 45,
    body: 'Rekanmu kesulitan memakai aplikasi baru, padahal laporan tim dikumpulkan besok. Kamu …',
    choices: ['Menunggu ia meminta tolong', 'Mengajarinya sambil bekerja', 'Mengerjakan bagiannya', 'Membagi ulang tugas dulu', 'Melaporkannya ke atasan'],
    right: 1,
    why: 'Semua pilihan bernilai. Yang tertinggi menolong sekarang dan membuat rekanmu bisa sendiri.',
    quick: 'Cari yang menyelesaikan tugas sekaligus membantu orangnya.',
  },
};
const POINTS = [2, 5, 3, 4, 1];
const EVENTS = [{ year: '1908', name: 'Budi Utomo berdiri' }, { year: '1928', name: 'Sumpah Pemuda' }, { year: '1945', name: 'Proklamasi' }];
const TERMS = ['3', '4', '6', '10', '18', '34'];
const GAPS = ['+1', '+2', '+4', '+8', '+16'];

/** Kotak di panggung setinggi 224px. `x` dan `y` adalah titik tengahnya; `cqw` mengikuti lebar panggung. */
type Box = { x: string; y: string; w: string; h: string; r: number; color: string };
const LETTER = 'min(27cqw, 156px)';
const TILE = 'min(14.8cqw, 124px)';

function boxes(test: Subtest, naming: boolean, solved: boolean): Box[] {
  const six = [0, 1, 2, 3, 4, 5];
  // Dua bentuk bertumpuk menjadi satu huruf, lalu berpisah saat soalnya terbuka.
  if (naming) return six.map((i) => ({ x: `50% + ${Math.floor(i / 2) - 1} * (${LETTER} + 16px)`, y: '112px', w: LETTER, h: LETTER, r: 28, color: 'bg-putih' }));
  if (test === 'TWK')
    return six.map((i) => {
      const n = Math.floor(i / 2);
      const x = `${[15.75, 50, 84.25][n]}%`;
      const target = n === 1;
      return i % 2
        ? { x, y: '12px', w: '20px', h: '20px', r: 10, color: target && solved ? 'bg-malam-hijau' : 'bg-malam-indigo' }
        : { x, y: '134px', w: '31.5cqw', h: '172px', r: 22, color: !target ? 'bg-putih' : solved ? 'bg-hijau-kuat' : 'bg-malam-terang' };
    });
  if (test === 'TIU') return six.map((i) => ({ x: `${((i + 0.5) / 6) * 100}%`, y: '146px', w: TILE, h: TILE, r: 18, color: i < 5 ? 'bg-putih' : solved ? 'bg-hijau-kuat' : 'bg-malam-terang' }));
  return six.map((i) => {
    const row = Math.min(i, 4);
    const share = solved ? POINTS[row]! * 20 : 100;
    return { x: `${share / 2}%`, y: `${20 + row * 46}px`, w: `${share}%`, h: '40px', r: 10, color: !solved ? 'bg-malam-terang' : POINTS[row] === 5 ? 'bg-hijau-kuat' : 'bg-malam-garis' };
  });
}
const clip = ({ x, y, w, h, r }: Box): CSSProperties => ({
  clipPath: `inset(calc(${y} - ${h} / 2) calc(100% - (${x}) - ${w} / 2) calc(100% - ${y} - ${h} / 2) calc(${x} - ${w} / 2) round ${r}px)`,
});
const at = ({ x, y, w, h, r }: Box): CSSProperties => ({ left: `calc(${x} - ${w} / 2)`, top: `calc(${y} - ${h} / 2)`, width: w, height: h, borderRadius: r });

const MORPH = 700;
const NAME = 1500;
const THINK = 4200;
const READ = 5200;

/**
 * Panggung pembuka: enam bentuk yang sama menjadi huruf nama tes, lalu berubah menjadi contoh soalnya.
 * Berjalan satu putaran sendiri, dan berhenti begitu pengunjung mencoba sendiri.
 */
export function Stage() {
  const root = useRef<HTMLElement>(null);
  const seen = useInView(root, 0.35);
  const reduced = useReducedMotion();
  const [test, setTest] = useState<Subtest>('TWK');
  const [naming, setNaming] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [auto, setAuto] = useState(true);
  const [held, setHeld] = useState(false);
  const tabs = useSlider<HTMLDivElement>(test);

  const { body, choices, right, why, quick, questions } = TESTS[test];
  const rated = test === 'TKP';
  const solved = picked !== null && (rated || picked === right);
  const playing = auto && !reduced;
  const ended = test === 'TKP' && solved;
  const following = ORDER[ORDER.indexOf(test) + 1];

  function show(next: Subtest) {
    setTest(next);
    setPicked(null);
    setNaming(!reduced);
  }

  // Nama tes selalu berganti menjadi soal, juga saat pengunjung memilih tesnya sendiri.
  useEffect(() => {
    if (!naming) return;
    const timer = setTimeout(() => setNaming(false), NAME);
    return () => clearTimeout(timer);
  }, [naming, test]);

  useEffect(() => {
    if (!playing || !seen || held || naming) return;
    const timer = setTimeout(() => {
      if (!solved) setPicked(right);
      else if (following) {
        setTest(following);
        setPicked(null);
        setNaming(true);
      } else setAuto(false);
    }, solved ? READ : THINK);
    return () => clearTimeout(timer);
  }, [playing, seen, held, naming, solved, right, following]);

  const pick = (i: number) => {
    setAuto(false);
    setPicked(i);
  };
  const shapes = boxes(test, naming, solved);
  const hold = { onPointerEnter: (e: React.PointerEvent) => e.pointerType === 'mouse' && setHeld(true), onPointerLeave: () => setHeld(false), onFocus: () => setAuto(false) };

  return (
    <section ref={root} aria-label="Contoh soal tiap tes" className="overflow-hidden rounded-[28px] bg-malam p-4 text-putih sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <div ref={tabs} role="group" aria-label="Pilih tes" className="group/geser relative flex gap-1 rounded-[14px] bg-malam-terang p-1">
          <span data-geser aria-hidden className="absolute top-0 left-0 rounded-tombol bg-indigo-kuat opacity-0" />
          {ORDER.map((id) => (
            <button key={id} type="button" data-pilihan aria-pressed={id === test} onClick={() => { setAuto(false); show(id); }} className={`relative min-h-11 rounded-tombol px-4 font-bold transition-colors sm:px-5 ${id === test ? 'bg-indigo-kuat group-data-siap/geser:bg-transparent' : 'text-malam-abu hover:text-putih'}`}>
              {id}<span className="font-medium max-lg:sr-only"> {SUBTESTS[id].replace('Tes ', '')}</span>
            </button>
          ))}
        </div>
        {!reduced && (
          <button type="button" onClick={() => { if (playing) setAuto(false); else { if (ended) show('TWK'); setAuto(true); } }} className={buttonClass('malam', 'max-sm:size-11 max-sm:px-0')}>
            {playing ? <Pause aria-hidden size={18} strokeWidth={2} /> : <Play aria-hidden size={18} strokeWidth={2} />}
            <span className="max-sm:sr-only">{playing ? 'Jeda' : 'Putar'}</span>
          </button>
        )}
      </div>

      <div {...hold}>
        <div className="mt-5 flex min-h-21 items-center sm:min-h-14 lg:min-h-9">
          {naming ? <p key="nama" className="animate-muncul text-soal text-malam-abu">{SUBTESTS[test]}, {questions} soal</p> : <p key={test} className="animate-muncul text-soal">{body}</p>}
        </div>

        <div className="@container relative mt-4 h-56">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            {shapes.map((box, i) => (
              <div key={i} className={`absolute inset-0 transition-[clip-path,background-color] ease-[cubic-bezier(0.6,0,0.1,1)] ${box.color}`} style={{ ...clip(box), transitionDuration: `${MORPH}ms`, transitionDelay: `${i * 20}ms` }} />
            ))}
          </div>
          {naming ? (
            <div key={`nama-${test}`} aria-hidden>
              {[...test].map((letter, i) => <Fill key={i} box={shapes[i * 2]!} late className="text-[clamp(44px,17cqw,104px)] leading-none font-extrabold text-malam">{letter}</Fill>)}
            </div>
          ) : test === 'TWK' ? (
            <Timeline key="twk" shapes={shapes} solved={solved} />
          ) : test === 'TIU' ? (
            <Series key="tiu" shapes={shapes} solved={solved} hint={picked !== null} />
          ) : (
            <div key="tkp" role="group" aria-label="Pilih sikapmu">
              {choices.map((text, i) => (
                <button key={text} type="button" aria-pressed={picked === i} onClick={() => pick(i)} style={{ top: 46 * i, animationDelay: `${520 + i * 40}ms` }} className={`absolute inset-x-0 flex h-10 animate-tampak items-center justify-between gap-2 rounded-tombol px-3 text-left font-medium outline-offset-0 max-sm:text-[14px] sm:px-4 ${picked === i ? 'shadow-[inset_0_0_0_2px_var(--color-putih)]' : 'hover:shadow-[inset_0_0_0_2px_var(--color-malam-indigo)]'}`}>
                  {text}
                  {solved && <span className="shrink-0 animate-muncul font-bold tabular-nums [animation-delay:350ms]">{POINTS[i]}<span className="max-sm:sr-only"> poin</span></span>}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex min-h-58 flex-col gap-5 sm:min-h-44 lg:min-h-25 lg:flex-row lg:items-center lg:gap-8">
          {!rated && (
            <div role="group" aria-label="Pilih jawaban" className="flex shrink-0 gap-2.5 max-sm:w-full">
              {choices.map((choice, i) => {
                const chosen = !naming && picked === i;
                const wrong = chosen && !solved;
                return (
                  <button key={choice} type="button" disabled={naming || solved} aria-pressed={chosen} onClick={() => pick(i)} className={`flex min-h-14 items-center justify-center gap-1.5 rounded-tombol border-2 px-3 font-bold transition-[background-color,border-color,opacity,scale] active:scale-95 max-sm:flex-1 max-sm:min-w-0 max-sm:basis-0 max-sm:px-1 max-sm:text-[14px] max-sm:leading-5 sm:px-4 ${test === 'TIU' ? 'min-w-20 text-sedang!' : ''} ${chosen && solved ? 'border-hijau-kuat bg-hijau-kuat' : wrong ? 'animate-goyang border-malam-merah text-malam-merah' : 'border-malam-garis bg-malam-terang enabled:hover:border-malam-indigo disabled:opacity-60'}`}>
                    {chosen && solved && <Check aria-hidden size={20} strokeWidth={2.5} className={`shrink-0 ${test === 'TWK' ? 'max-sm:hidden' : ''}`} />}
                    {wrong && <X aria-hidden size={20} strokeWidth={2.5} className="shrink-0" />}
                    {choice}
                  </button>
                );
              })}
            </div>
          )}
          {/* Selama berjalan sendiri, pembaca layar tidak diganggu. */}
          <div role="status" aria-live={playing ? 'off' : 'polite'} className="grow">
            {!naming && picked === null && <p className="text-malam-abu">{rated ? 'Tekan salah satu. Nilai tiap pilihannya muncul setelah itu.' : 'Tebak dulu. Caranya muncul setelah itu.'}</p>}
            {!naming && picked !== null && !solved && <p key={picked} className="animate-muncul">{test === 'TIU' ? 'Belum tepat. Lihat selisih di atas ubinnya, lalu coba lagi.' : 'Belum tepat. Perhatikan urutan tahunnya, lalu coba lagi.'}</p>}
            {solved && (
              <div className="space-y-2">
                <p className="animate-muncul">{rated ? `Pilihan ini bernilai ${POINTS[picked]} poin. ` : 'Tepat. '}{why}</p>
                <p className="flex w-fit animate-muncul items-start gap-2 rounded-tombol bg-kuning px-3 py-1.5 font-semibold text-malam [animation-delay:500ms]"><Zap aria-hidden size={18} strokeWidth={2} className="mt-1 shrink-0" /><span><span className="sr-only">Cara cepat: </span>{quick}</span></p>
              </div>
            )}
          </div>
          {solved && !playing && following && <button type="button" onClick={() => show(following)} className={buttonClass('malam', 'animate-muncul shrink-0')}>Contoh {following}<ArrowRight aria-hidden size={18} strokeWidth={2} /></button>}
        </div>
      </div>
    </section>
  );
}

/** Isi sebuah bentuk. Muncul setelah bentuknya hampir selesai berubah. */
const Fill = ({ box, late, className = '', children }: { box: Box; late?: boolean; className?: string; children: ReactNode }) => (
  <div className={`absolute grid animate-tampak place-content-center text-center ${className}`} style={{ ...at(box), animationDelay: late ? '480ms' : '620ms' }}>{children}</div>
);

function Timeline({ shapes, solved }: { shapes: Box[]; solved: boolean }) {
  return (
    <>
      {['15.75%', '50%'].map((from, i) => (
        <div key={from} aria-hidden className="absolute top-[11px] h-0.5 w-[calc(34.25%-28px)] animate-tampak bg-malam-garis [animation-delay:620ms]" style={{ left: `calc(${from} + 14px)` }}>
          <div className={`h-full origin-left bg-malam-hijau transition-transform duration-500 ease-datang ${solved ? '' : 'scale-x-0'}`} style={{ transitionDelay: `${i * 350}ms` }} />
        </div>
      ))}
      {EVENTS.map(({ year, name }, i) => {
        const target = i === 1;
        return (
          <Fill key={year} box={shapes[i * 2]!} className={`gap-1 px-1 ${target ? (solved ? '' : 'border-2 border-dashed border-malam-indigo text-malam-indigo') : 'text-malam'}`}>
            <p className="text-[clamp(26px,6cqw,56px)] leading-none font-extrabold tabular-nums">{year}</p>
            <p className="font-semibold text-balance max-sm:text-kecil sm:text-bagian">{target && !solved ? '?' : <span className={target ? 'block animate-balik' : ''}>{name}</span>}</p>
          </Fill>
        );
      })}
    </>
  );
}

function Series({ shapes, solved, hint }: { shapes: Box[]; solved: boolean; hint: boolean }) {
  return (
    <>
      <div aria-hidden style={{ bottom: `calc(78px + ${TILE} / 2)` }} className="absolute inset-x-0 h-14 animate-tampak [animation-delay:620ms]">
        {GAPS.map((gap, i) => {
          const last = i === GAPS.length - 1;
          const shown = last ? solved : hint;
          const delay = i * 140;
          return (
            <div key={gap} className={`absolute inset-y-0 ${last ? 'text-malam-hijau' : 'text-malam-indigo'}`} style={{ left: `${((i + 0.5) / 6) * 100}%`, width: `${100 / 6}%` }}>
              <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-x-[8%] bottom-1.5 h-6 w-[84%]">
                <path d="M2 50C10 -12 90 -12 98 50" fill="none" strokeWidth="2" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" className="stroke-malam-garis" />
                <path d="M2 50C10 -12 90 -12 98 50" fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1" strokeDashoffset={shown ? 0 : 1} className={`transition-[stroke-dashoffset,opacity] duration-600 ease-datang ${shown ? '' : 'opacity-0'}`} style={{ transitionDelay: `${delay}ms` }} />
              </svg>
              <span className={`absolute inset-x-0 top-0 text-center font-bold tabular-nums transition-[opacity,translate] duration-400 ease-datang ${shown ? '' : 'translate-y-2 opacity-0'}`} style={{ transitionDelay: `${delay + 200}ms` }}>{gap}</span>
            </div>
          );
        })}
      </div>
      {TERMS.map((term, i) => {
        const target = i === TERMS.length - 1;
        return (
          <Fill key={term} box={shapes[i]!} className={`text-[clamp(20px,5.2cqw,56px)] leading-none font-extrabold tabular-nums ${!target ? 'text-malam' : solved ? '' : 'border-2 border-dashed border-malam-indigo text-malam-indigo'}`}>
            {target && !solved ? '?' : <span className={target ? 'block animate-balik' : ''}>{term}</span>}
          </Fill>
        );
      })}
    </>
  );
}
