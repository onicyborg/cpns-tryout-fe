import type { Visual } from '@/lib/types';

type Props = { visual: Visual; step: number };

const reveal = (visible: boolean) => `transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`;
/** Bagian yang sedang dibahas berwarna indigo. */
const tone = (at: number, step: number) => (at === step ? 'text-indigo' : 'text-tinta');
const box = 'grid place-items-center rounded-tombol border-2 font-bold tabular-nums';
const boxTone = (at: number, step: number) => (at === step ? 'border-indigo bg-indigo-muda text-indigo' : 'border-batas/60 bg-putih');

/** Gambar pendamping langkah. Isinya sudah dijelaskan oleh daftar langkah, jadi disembunyikan dari pembaca layar. */
export function VisualView({ visual, step }: Props) {
  return (
    <div aria-hidden className="overflow-x-auto rounded-tombol bg-latar p-4 lg:p-6">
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
          <thead><tr>{visual.head.map((h, i) => <th key={i} className="px-3 py-1 text-kecil font-semibold text-abu">{h}</th>)}</tr></thead>
          <tbody>
            {visual.rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={`min-w-14 rounded-tombol border-2 px-3 py-2 font-bold transition-colors duration-300 ${cell.mark && cell.mark <= step ? 'border-hijau bg-hijau-muda text-hijau' : cell.at <= step ? boxTone(cell.at, step) : 'border-garis bg-putih'}`}>
                    <span className={reveal(cell.at <= step)}>{cell.text}</span>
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
              <div key={i} className={`grid size-16 place-items-center rounded-tombol border-2 max-sm:size-12 ${answer ? 'border-hijau bg-hijau-muda text-hijau' : cell.answer ? 'border-dashed border-batas bg-putih' : boxTone(cell.at, step)}`}>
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
  const done = step >= answerAt;
  return (
    <div className="mx-auto grid w-fit gap-x-2 sm:gap-x-3" style={{ gridTemplateColumns: `repeat(${all.length * 2}, minmax(${all.length > 8 ? 18 : 22}px, 28px))` }}>
      {all.map((term, i) => (
        <span
          key={i}
          style={{ gridColumn: `${i * 2 + 1} / span 2`, gridRow: 1 }}
          className={`${box} h-12 transition-colors duration-300 ${term !== '?' ? 'border-batas/60 bg-putih' : done ? 'border-hijau bg-hijau-muda text-hijau' : 'border-dashed border-batas bg-putih'}`}
        >
          {term === '?' && done ? answer : term}
        </span>
      ))}
      {rows.map((row, r) =>
        row.labels.map((label, i) => (
          <span
            key={`${r}-${i}`}
            style={{ gridColumn: `${(row.from + i) * 2 + 2} / span ${row.span * 2}`, gridRow: r + 2 }}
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

function Sets({ sets, step }: { sets: { text: string; at: number }[]; step: number }) {
  return sets.reduceRight<React.ReactNode>(
    (inner, set) => (
      <div className={`mx-auto w-fit max-w-full rounded-[28px] border-2 px-5 pt-2 pb-4 text-center transition-colors duration-300 ${set.at <= step ? `${tone(set.at, step)} ${set.at === step ? 'border-indigo bg-indigo-muda' : 'border-batas bg-putih'}` : 'border-transparent text-transparent'}`}>
        <span className="mb-2 block font-semibold">{set.text}</span>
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
