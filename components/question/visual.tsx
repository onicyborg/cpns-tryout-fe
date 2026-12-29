'use client';

import { useEffect, useRef } from 'react';
import type { CellImage, Visual } from '@/lib/types';

type Props = { visual: Visual; step: number };

const reveal = (visible: boolean) => `transition-[opacity,translate] duration-400 ease-datang ${visible ? 'opacity-100' : 'translate-y-2 opacity-0'}`;
/** Bagian yang sedang dibahas berwarna indigo. */
const tone = (at: number, step: number) => (at === step ? 'text-indigo' : 'text-tinta');
const box = 'grid place-items-center rounded-tombol border-2 font-bold tabular-nums';
const boxTone = (at: number, step: number) => (at === step ? 'border-indigo bg-indigo-muda text-indigo' : 'border-batas/60 bg-kartu');

/** Gambar pendamping langkah. Isinya sudah dijelaskan oleh daftar langkah, jadi disembunyikan dari pembaca layar. */
export function VisualView({ visual, step }: Props) {
  const root = useRef<HTMLDivElement>(null);
  // Gambar yang lebih lebar dari layar ikut bergeser, supaya bagian yang sedang dibahas selalu terlihat.
  useEffect(() => {
    const box = root.current!;
    if (box.scrollWidth <= box.clientWidth) return;
    const active = [...box.querySelectorAll(`[data-at="${step}"]`)].map((el) => el.getBoundingClientRect().right);
    const right = active.length ? Math.max(...active) - box.getBoundingClientRect().left + box.scrollLeft : 0;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (step === 0 || active.length) box.scrollTo({ left: right - box.clientWidth + 24, behavior });
  }, [step]);
  return (
    <div ref={root} aria-hidden className="overflow-x-auto rounded-tombol bg-lapis px-2 py-4 sm:px-4 lg:p-6">
      <Content visual={visual} step={step} />
    </div>
  );
}

function Content({ visual, step }: Props) {
  switch (visual.type) {
    case 'sequence':
      return <Sequence visual={visual} step={step} />;
    case 'lines':
      return (
        <ul className="mx-auto w-fit max-w-full space-y-2">
          {visual.lines.map((line, i) => (
            <li key={i} className={`${reveal(line.at <= step)} ${tone(line.at, step)}`}>
              <span className="text-soal font-bold tabular-nums">{line.text}</span>
              {line.note && <span className="ml-3 text-kecil text-abu">{line.note}</span>}
            </li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <table className="mx-auto border-separate border-spacing-1 text-center">
          <thead><tr>{visual.head.map((h, i) => <th key={i} className="px-1.5 py-1 sm:px-3 text-kecil font-semibold text-abu">{h}</th>)}</tr></thead>
          <tbody>
            {visual.rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={`rounded-tombol border-2 ${row.length > 3 ? 'sm:min-w-14' : 'min-w-14'} ${cell.image ? 'p-1' : row.length > 3 ? 'px-1 py-2 sm:px-3' : 'px-1.5 py-2 sm:px-3'} ${row.length > 2 ? 'max-sm:text-kecil' : ''} font-bold transition-colors duration-300 ${cell.mark && cell.mark <= step ? 'border-hijau bg-hijau-muda text-hijau' : cell.at <= step ? boxTone(cell.at, step) : 'border-garis bg-kartu'}`}>
                    {cell.image ? <Crop {...cell.image} visible={cell.at <= step} small={row.length > 3} /> : <span className={`inline-block ${reveal(cell.at <= step)}`}>{cell.text}</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case 'chain':
      return (
        <ol className="mx-auto flex w-fit max-w-full flex-col items-stretch gap-1">
          {visual.nodes.map((node, i) => (
            <li key={i} className={reveal(node.at <= step)}>
              {i > 0 && <svg viewBox="0 0 16 20" className="mx-auto h-5 w-4 text-batas"><path d="M8 0v17M3 12l5 6 5-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>}
              <span className={`block rounded-tombol border-2 px-4 py-2 text-center font-semibold ${boxTone(node.at, step)}`}>{node.text}</span>
            </li>
          ))}
        </ol>
      );
    case 'sets':
      return <Sets sets={visual.sets} step={step} />;
    case 'figures':
      return (
        <div className="mx-auto grid w-fit gap-2" style={{ gridTemplateColumns: `repeat(${visual.columns}, 1fr)` }}>
          {visual.cells.map((cell, i) => {
            const visible = cell.at <= step;
            const answer = cell.answer && visible;
            return (
              <div key={i} className={`grid size-16 place-items-center rounded-tombol border-2 max-sm:size-12 ${answer ? 'border-hijau bg-hijau-muda text-hijau' : cell.answer ? 'border-dashed border-batas bg-kartu' : boxTone(cell.at, step)}`}>
                {visible ? <Figure {...cell} /> : cell.answer && <span className="font-bold text-abu">?</span>}
              </div>
            );
          })}
        </div>
      );
  }
}

function Sequence({ visual: { terms, answer, answerAt, rows }, step }: { visual: Extract<Visual, { type: 'sequence' }>; step: number }) {
  const all = terms.includes('?') ? terms : [...terms, '?'];
  const answers = [answer].flat();
  const filled = all.map((term, i) => (term === '?' ? answers[all.slice(0, i).filter((t) => t === '?').length] : term) ?? '?');
  const done = step >= answerAt;
  const long = all.length > 8;
  // Setengah kotak selebar isinya yang terpanjang, supaya angka besar tidak bertumpuk di layar kecil.
  const half = Math.max(long ? 13 : 14, ...filled.map((t) => t.length * 5 + 4), ...rows.flatMap((r) => r.labels.map((l) => (l.text.length * 7 + 4) / (r.span * 2))));
  return (
    <div className={`mx-auto grid w-fit gap-x-0.5 ${long ? 'sm:gap-x-1' : 'sm:gap-x-3'}`} style={{ gridTemplateColumns: `repeat(${all.length * 2}, minmax(${half}px, ${Math.max(28, half)}px))` }}>
      {all.map((term, i) => (
        <span
          key={i}
          data-at={term === '?' ? answerAt : undefined}
          style={{ gridColumn: `${i * 2 + 1} / span 2`, gridRow: 1 }}
          className={`${box} h-12 transition-colors duration-300 ${term !== '?' ? 'border-batas/60 bg-kartu' : done ? 'border-hijau bg-hijau-muda text-hijau' : 'border-dashed border-batas bg-kartu'}`}
        >
          {term === '?' && done ? <span className="block animate-balik">{filled[i]}</span> : term}
        </span>
      ))}
      {rows.map((row, r) =>
        row.labels.map((label, i) => (
          <span
            key={`${r}-${i}`}
            data-at={label.at}
            style={{ gridColumn: `${(row.from + i * (row.every ?? row.span)) * 2 + 2} / span ${row.span * 2}`, gridRow: r + 2 }}
            className={`mt-1 text-center text-kecil font-bold ${reveal(label.at <= step)} ${label.at === step ? 'text-indigo' : 'text-abu'}`}
          >
            <span className="block h-2 rounded-b-sm border-x-2 border-b-2 border-current opacity-60" />
            {label.text}
          </span>
        )),
      )}
    </div>
  );
}

/** Satu panel yang dipotong dari gambar soal. Sebelum gilirannya, tempatnya berisi tanda tanya. */
function Crop({ hash, size: [width, height], box, visible, small }: CellImage & { visible: boolean; small: boolean }) {
  const [x, y, w, h] = box;
  return (
    <span className={`relative mx-auto grid place-items-center sm:size-16 ${small ? 'size-12' : 'size-14'}`}>
      <span className={`absolute ${reveal(!visible)}`}>?</span>
      <svg viewBox={box.join(' ')} className={`size-full rounded-sm bg-putih ${reveal(visible)}`}>
        {/* svg dalam memotong tepat di kotaknya, supaya panel sebelah tidak ikut terlihat kalau panelnya tidak persegi */}
        <svg x={x} y={y} width={w} height={h} viewBox={box.join(' ')}><image href={`/api/v1/images/${hash}`} width={width} height={height} /></svg>
      </svg>
    </span>
  );
}

function Sets({ sets, step }: { sets: { text: string; at: number }[]; step: number }) {
  return sets.reduceRight<React.ReactNode>(
    (inner, set) => (
      <div className={`mx-auto w-fit max-w-full rounded-[28px] border-2 px-2.5 pt-2 pb-3 text-center wrap-break-word sm:px-5 sm:pb-4 transition-colors duration-300 ${set.at <= step ? `${tone(set.at, step)} ${set.at === step ? 'border-indigo bg-indigo-muda' : 'border-batas bg-kartu'}` : 'border-transparent text-transparent'}`}>
        <span className="block font-semibold not-last:mb-2">{set.text}</span>
        {inner}
      </div>
    ),
    null,
  );
}

const SHAPES = {
  arrow: 'M12 3l7 8h-4v10H9V11H5z',
  triangle: 'M12 4l9 16H3z',
  square: 'M4 4h16v16H4z',
  circle: 'M12 3a9 9 0 100 18 9 9 0 000-18z',
};
function Figure({ shape, turn, count, filled }: Extract<Visual, { type: 'figures' }>['cells'][number]) {
  if (shape === 'dots') return <span className="flex max-w-10 flex-wrap justify-center gap-1">{Array.from({ length: count }, (_, i) => <span key={i} className="size-2.5 rounded-full bg-current" />)}</span>;
  return (
    <svg viewBox="0 0 24 24" className="size-9" style={{ transform: `rotate(${turn}deg)` }}>
      <path d={SHAPES[shape]} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    </svg>
  );
}
