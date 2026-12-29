'use client';

import { useRef } from 'react';
import { useInView } from '@/lib/use-in-view';
import { CountUp } from './motion/count-up';

type Meter = { value: number; max: number; threshold: number; passed: boolean };

/** Batang nilai yang memanjang sampai nilainya. Garis tegak menandai ambang batas. `live` untuk nilai yang sedang digeser. */
export function ThresholdBar({ value, max, threshold, passed, live }: Meter & { live?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  const at = (threshold / max) * 100;
  return (
    <div ref={ref}>
      <div aria-hidden className="relative h-3 rounded-full bg-lapis">
        <div className="h-full overflow-hidden rounded-full">
          <div className={`h-full rounded-full transition-[translate,background-color] ${live ? 'duration-100' : 'duration-900'} ease-datang ${passed ? 'bg-hijau' : 'bg-merah'}`} style={{ translate: `${(seen || live ? (value / max) * 100 : 0) - 100}% 0` }} />
        </div>
        <span className="absolute -inset-y-1 w-0.5 rounded-full bg-tinta" style={{ left: `${at}%` }} />
      </div>
      <p className="mt-2 text-kecil text-abu"><span className="block w-fit -translate-x-1/2 whitespace-nowrap" style={{ marginLeft: `clamp(56px, ${at}%, calc(100% - 56px))` }}>Ambang batas {threshold}</span></p>
    </div>
  );
}

const R = 52;
const LENGTH = 2 * Math.PI * R;

/** Cincin nilai satu subtes dengan takik di ambang batasnya. */
export function ScoreRing({ value, max, threshold, passed, size = 'size-32' }: Meter & { size?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  return (
    <div ref={ref} className={`relative grid shrink-0 place-items-center ${size}`}>
      <svg aria-hidden viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90">
        <circle cx="60" cy="60" r={R} fill="none" strokeWidth="9" className="stroke-lapis" />
        <circle
          cx="60" cy="60" r={R} fill="none" strokeWidth="9" strokeLinecap="round"
          strokeDasharray={LENGTH} strokeDashoffset={LENGTH * (1 - (seen ? value / max : 0))}
          className={`transition-[stroke-dashoffset] duration-1000 ease-datang ${passed ? 'stroke-hijau' : 'stroke-merah'} ${value ? '' : 'opacity-0'}`}
        />
        <line x1={60 + R - 8} x2={60 + R + 8} y1="60" y2="60" strokeWidth="2.5" className="stroke-tinta" transform={`rotate(${(threshold / max) * 360} 60 60)`} />
      </svg>
      <span className="text-center"><span className="block text-angka"><CountUp value={value} /></span><span className="block text-kecil text-abu">dari {max}</span></span>
    </div>
  );
}
