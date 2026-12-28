import { Check, X } from 'lucide-react';
import { RichText } from '@/components/rich-text';
import { LETTERS, type Letter, type QuestionContent } from '@/lib/types';

const src = (hash: string) => `/api/v1/images/${hash}`;

// Gambar soal berupa SVG dan WebP dari API yang butuh cookie, jadi tidak lewat pengoptimal Next.
/* eslint-disable @next/next/no-img-element */
export function QuestionBody({ body, images }: Pick<QuestionContent, 'body' | 'images'>) {
  return (
    <div className="space-y-4 text-soal">
      <RichText>{body}</RichText>
      {images.body.map(({ hash }) => <img key={hash} src={src(hash)} alt="Gambar soal" className="h-52 w-full rounded-tombol bg-putih object-contain object-left max-sm:h-40" />)}
    </div>
  );
}

const hasPictures = (images: QuestionContent['images']) => Object.keys(images.options).length > 0;
const layout = (pictures: boolean) => (pictures ? 'grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5' : 'grid gap-2.5');
const Picture = ({ hash, letter }: { hash: string; letter: Letter }) => <img src={src(hash)} alt={`Gambar pilihan ${letter}`} className="mx-auto h-24 w-full object-contain" />;
/* eslint-enable @next/next/no-img-element */

const letterClass = 'grid size-7 shrink-0 place-items-center rounded-tombol font-bold';

type OptionsProps = QuestionContent & { name: string; value: Letter | null; onChange: (letter: Letter) => void; disabled?: boolean };
export function Options({ options, images, name, value, onChange, disabled }: OptionsProps) {
  const pictures = hasPictures(images);
  return (
    <fieldset disabled={disabled} className={layout(pictures)}>
      <legend className="sr-only">Pilihan jawaban</legend>
      {LETTERS.map((letter) => {
        const picture = images.options[letter];
        return (
          <label
            key={letter}
            className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-tombol border-2 px-3 py-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-indigo ${picture ? 'flex-col-reverse' : ''} ${
              value === letter ? 'border-indigo bg-indigo-muda' : 'border-batas/60 bg-putih hover:border-indigo'
            }`}
          >
            <input type="radio" name={name} value={letter} checked={value === letter} onChange={() => onChange(letter)} className="sr-only" />
            <span className={`${letterClass} ${value === letter ? 'bg-indigo text-putih' : 'bg-latar'}`}>{letter}</span>
            {picture ? <Picture hash={picture.hash} letter={letter} /> : <RichText>{options[letter]}</RichText>}
          </label>
        );
      })}
    </fieldset>
  );
}

type Mark = { box: string; badge: string; note?: React.ReactNode };
const PLAIN: Mark = { box: 'border-garis bg-putih', badge: 'bg-latar text-abu' };
const GREEN = { box: 'border-hijau bg-hijau-muda', badge: 'bg-hijau text-putih' };

function markFor(letter: Letter, answer: Letter | null, key: Letter | null, weights: Record<Letter, number> | null): Mark {
  const chosen = letter === answer;
  if (weights) {
    if (weights[letter] === 5) return { ...GREEN, note: <span className="text-hijau">{chosen ? 'Jawabanmu, nilai tertinggi' : 'Nilai tertinggi'}</span> };
    return chosen ? { box: 'border-indigo bg-indigo-muda', badge: 'bg-indigo text-putih', note: <span className="text-indigo">Jawabanmu</span> } : PLAIN;
  }
  if (letter === key) return { ...GREEN, note: <span className="flex items-center gap-1 text-hijau"><Check aria-hidden size={16} strokeWidth={2.5} />{chosen ? 'Jawabanmu benar' : 'Kunci jawaban'}</span> };
  if (chosen) return { box: 'border-merah bg-merah-muda', badge: 'bg-merah text-putih', note: <span className="flex items-center gap-1 text-merah-teks"><X aria-hidden size={16} strokeWidth={2.5} />Jawabanmu</span> };
  return PLAIN;
}

type ReviewOptionsProps = Omit<QuestionContent, 'body'> & { answer: Letter | null; answerKey: Letter | null; weights: Record<Letter, number> | null };
export function ReviewOptions({ options, images, answer, answerKey, weights }: ReviewOptionsProps) {
  const pictures = hasPictures(images);
  return (
    <ul className={pictures ? 'grid grid-cols-2 gap-3' : 'grid gap-2.5'}>
      {LETTERS.map((letter) => {
        const mark = markFor(letter, answer, answerKey, weights);
        const picture = images.options[letter];
        return (
          <li key={letter} className={`flex min-h-12 items-center gap-3 rounded-tombol border-2 px-3 py-2 ${mark.box}`}>
            <span className={`${letterClass} ${mark.badge}`}>{letter}</span>
            <div className="min-w-0 grow">
              {picture ? <Picture hash={picture.hash} letter={letter} /> : <RichText>{options[letter]}</RichText>}
              {mark.note && <p className="text-kecil font-semibold">{mark.note}</p>}
            </div>
            {weights && <span className="shrink-0 font-bold whitespace-nowrap tabular-nums">{weights[letter]} poin</span>}
          </li>
        );
      })}
    </ul>
  );
}
