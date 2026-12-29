import { RichText } from '@/components/rich-text';
import { Panel, Tag } from '@/components/ui/panel';
import type { Letter, Review } from '@/lib/types';
import { Fold } from './fold';
import { QuestionBody, ReviewOptions } from './question';
import { QuickTip } from './quick-tip';
import { StepsPlayer } from './steps-player';

function Verdict({ review, answer }: { review: Review; answer: Letter | null }) {
  if (!answer) return <Tag tone="abu">Tidak dijawab</Tag>;
  if (review.weights) return <Tag tone="indigo">Jawabanmu {review.weights[answer]} dari 5 poin</Tag>;
  return answer === review.answerKey ? <Tag tone="hijau">Jawabanmu benar</Tag> : <Tag tone="merah">Jawabanmu salah</Tag>;
}

type Props = { review: Review; answer: Letter | null; label: string; tag?: React.ReactNode; below?: React.ReactNode };

/** Urutan PRD F8.1: soal, jawaban, langkah, cara cepat, jebakan, materi, sumber. */
export function ReviewView({ review, answer, label, tag, below }: Props) {
  const { category, material, weights, explanation, steps, quickTip, trap, source, revised, code } = review;
  return (
    <div className="susun grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] lg:grid-rows-[auto_1fr]">
      <div className="space-y-4">
        <Panel>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-kecil text-abu">{label}</p>
            {tag ?? <Verdict review={review} answer={answer} />}
          </div>
          <div className="space-y-4">
            <QuestionBody {...review} />
            <ReviewOptions {...review} answer={answer} />
          </div>
        </Panel>
        <p className="text-kecil text-abu">
          Sumber soal {code}: {source.url ? <a href={source.url} target="_blank" rel="noreferrer" className="font-semibold text-indigo hover:underline">{source.name}</a> : source.name}.
          {weights && ' Nilai tiap pilihan adalah perkiraan penyusun, bukan kunci resmi.'}
          {revised && ' Soal ini sudah diperbaiki setelah kamu kerjakan. Yang tampil adalah versi saat itu.'}
        </p>
      </div>
      <div className="space-y-4 lg:row-span-2">
        <Panel>
          <h2 className="mb-4 text-sedang">{weights ? 'Mengapa nilainya begitu' : 'Langkah penyelesaian'}</h2>
          {steps && <StepsPlayer key={code} {...steps} />}
          {explanation && <div className={steps ? 'mt-5 border-t border-garis pt-5' : ''}><RichText className="space-y-3">{explanation}</RichText></div>}
          {!steps && !explanation && <p className="text-abu">Pembahasan soal ini masih disusun. Sementara itu, pakai cara cepat dan penjelasan materi di bawah.</p>}
        </Panel>
        {(quickTip || material) && (
          <QuickTip>
            {quickTip ? <RichText>{quickTip}</RichText> : <Tips tips={material!.tips} />}
          </QuickTip>
        )}
        {trap && <Panel><h2 className="mb-2 text-sedang">Jebakan</h2><RichText>{trap}</RichText></Panel>}
        {material && <Fold title={`Penjelasan materi: ${category.name}`}><RichText className="space-y-3">{material.explanation}</RichText></Fold>}
      </div>
      {/* Di HP tombolnya ada setelah pembahasan, di laptop tepat di bawah soal. */}
      {below && <div>{below}</div>}
    </div>
  );
}

const Tips = ({ tips }: { tips: { when: string; do: string }[] }) => (
  <ul className="space-y-2">
    {tips.map((tip) => <li key={tip.when}><strong>{tip.when}:</strong> {tip.do}</li>)}
  </ul>
);
