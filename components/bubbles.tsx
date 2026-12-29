const LETTERS = 'ABCDE';

/** Motif lembar jawaban untuk bidang gelap. Hiasan saja, jadi tidak dibaca pembaca layar. */
export function Bubbles({ count, filled = [], className = '' }: { count: number; filled?: number[]; className?: string }) {
  return (
    <div aria-hidden className={`bulatan flex flex-wrap content-start gap-2.5 select-none ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={`grid size-8 place-items-center rounded-full border text-kecil font-semibold ${filled.includes(i) ? 'border-malam-indigo bg-malam-indigo text-malam' : 'border-malam-garis text-malam-garis'}`}>
          {LETTERS[i % 5]}
        </span>
      ))}
    </div>
  );
}
