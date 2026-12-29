'use client';

import { Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import type { Solution } from '@/lib/types';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { VisualView } from './visual';

const readingTime = ({ title, detail = '' }: Solution['steps'][number]) => Math.min(7000, 1500 + 50 * (title.length + detail.length));

/** Langkah berjalan sendiri saat terlihat dan berhenti di jawaban. Saat efek gerak dimatikan, semuanya langsung tampil. */
export function StepsPlayer({ visual, steps }: Solution) {
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const started = useRef(false);
  const finished = step >= steps.length;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry!.isIntersecting);
      if (!entry!.isIntersecting || started.current) return;
      started.current = true;
      setPlaying(true);
    }, { threshold: 0.3 });
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible || finished || reduced) return;
    const timer = setTimeout(() => setStep(step + 1), step === 0 ? 400 : readingTime(steps[step - 1]!));
    return () => clearTimeout(timer);
  }, [playing, visible, finished, reduced, step, steps]);

  const current = reduced ? steps.length : step;
  return (
    <div ref={root}>
      <VisualView visual={visual} step={current} />
      {!reduced && (
        <div className="mt-4 flex items-center gap-3 max-sm:flex-wrap">
          {!finished && (
            <Button variant="kedua" onClick={() => setPlaying(!playing)}>
              {playing ? <Pause aria-hidden size={20} strokeWidth={1.75} /> : <Play aria-hidden size={20} strokeWidth={1.75} />}
              {playing ? 'Jeda' : 'Putar'}
            </Button>
          )}
          <Button variant="kedua" onClick={() => { setStep(0); setPlaying(true); }}>
            <RotateCcw aria-hidden size={20} strokeWidth={1.75} />Ulangi
          </Button>
          <div aria-hidden className="flex min-w-20 grow gap-1">
            {steps.map((_, i) => <span key={i} className="h-1.5 grow overflow-hidden rounded-full bg-garis"><span className={`block h-full origin-left rounded-full bg-indigo transition-transform duration-400 ease-datang ${i < current ? '' : 'scale-x-0'}`} /></span>)}
          </div>
          <span className="text-kecil whitespace-nowrap text-abu">{current} dari {steps.length}</span>
        </div>
      )}
      <ol className="mt-4 space-y-3">
        {steps.map(({ title, detail }, i) => (
          <li key={i} className={`flex gap-3 transition-[opacity,translate] duration-400 ease-datang ${i < current ? 'opacity-100' : 'translate-y-2 opacity-0'}`}>
            <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-full text-kecil font-bold transition-colors ${i === current - 1 ? 'bg-indigo-kuat text-putih' : 'bg-indigo-muda text-indigo'}`}>{i + 1}</span>
            <div>
              <p className="font-semibold">{title}</p>
              {detail && <p>{detail}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
