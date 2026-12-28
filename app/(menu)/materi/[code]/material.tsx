'use client';

import Link from 'next/link';
import useSWR from 'swr';
import { Breadcrumb } from '@/components/breadcrumb';
import { Loaded } from '@/components/loaded';
import { StartPractice } from '@/components/start-practice';
import { Fold } from '@/components/question/fold';
import { ReviewOptions } from '@/components/question/question';
import { QuickTip } from '@/components/question/quick-tip';
import { StepsPlayer } from '@/components/question/steps-player';
import { RichText } from '@/components/rich-text';
import { Panel } from '@/components/ui/panel';
import type { Category, Example, Material, Subtest } from '@/lib/types';

type Data = Category & { content: Material | null; activePractice: string | null };

export function MaterialView({ code }: { code: string }) {
  const { data: categories } = useSWR<Category[]>('/categories');
  const swr = useSWR<Data>(`/categories/${encodeURIComponent(code)}`);
  return (
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[220px_minmax(0,1fr)]">
      <nav aria-label="Kategori materi" className="sticky top-8 max-h-[calc(100dvh-64px)] overflow-y-auto max-xl:hidden">
        <Link href="/materi" className="inline-block rounded-tombol py-1 text-bagian hover:text-indigo">Materi</Link>
        {(['TWK', 'TIU', 'TKP'] satisfies Subtest[]).map((subtest) => (
          <div key={subtest} className="mt-3">
            <p className="mb-1 text-kecil font-semibold text-abu">{subtest}</p>
            <ul>
              {categories?.filter((c) => c.subtest === subtest).map((c) => (
                <li key={c.code}><Link href={`/materi/${c.code}`} aria-current={c.code === code ? 'page' : undefined} className={`block rounded-tombol px-3 py-1.5 ${c.code === code ? 'bg-indigo-muda font-semibold text-indigo' : 'hover:text-indigo'}`}>{c.name}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="min-w-0">
        <div className="xl:hidden"><Breadcrumb trail={[['/materi', 'Materi']]} current={swr.data?.name ?? ''} /></div>
        <Loaded swr={swr}>{(data) => <Content key={data.code} {...data} />}</Loaded>
      </div>
    </div>
  );
}

function Content({ code, name, subtest, content, activePractice }: Data) {
  return (
    <>
      <h1 className="text-judul">{name}</h1>
      {content && <p className="mt-1 text-abu">{content.summary}</p>}
      <div className="mt-5 space-y-5">
        {content ? (
          <>
            <QuickTip>
              <ul className="grid gap-3 md:grid-cols-2">
                {content.tips.map((tip) => (
                  <li key={tip.when} className="rounded-tombol bg-putih p-4">
                    <h3 className="font-bold">{tip.when}</h3>
                    <RichText>{tip.do}</RichText>
                    {tip.example && <div className="mt-1 text-abu"><RichText>{`Contoh: ${tip.example}`}</RichText></div>}
                  </li>
                ))}
              </ul>
            </QuickTip>
            {content.examples.map((example, i) => <ExamplePanel key={i} example={example} title={content.examples.length > 1 ? `Contoh ${i + 1}` : 'Contoh'} />)}
            <Fold title="Penjelasan lengkap"><RichText className="space-y-3">{content.explanation}</RichText></Fold>
            <Fold title="Jebakan umum"><ul className="list-disc space-y-2 pl-5">{content.traps.map((t) => <li key={t}><RichText>{t}</RichText></li>)}</ul></Fold>
          </>
        ) : (
          <Panel><h2 className="text-bagian">Materi ini masih disusun</h2><p className="mt-2">Latihannya sudah bisa dikerjakan, dan pembahasan tiap soal tetap muncul setelah kamu menjawab.</p></Panel>
        )}
        <Panel className="flex flex-wrap items-center justify-between gap-4">
          <div><h2 className="text-bagian">Coba langsung</h2><p className="text-abu">10 soal {subtest} {name}, tanpa batas waktu. Pembahasan muncul setelah tiap jawaban.</p></div>
          <StartPractice code={code}>{activePractice ? 'Lanjutkan latihan' : 'Mulai latihan'}</StartPractice>
        </Panel>
      </div>
    </>
  );
}

const ExamplePanel = ({ example: { body, options, answer, weights, explanation, solution }, title }: { example: Example; title: string }) => (
  <Panel>
    <h2 className="mb-3 text-bagian">{title}</h2>
    <div className="space-y-4">
      <div className="text-soal"><RichText>{body}</RichText></div>
      {options && <ReviewOptions options={options} images={{ body: [], options: {} }} answer={null} answerKey={answer ?? null} weights={weights ?? null} />}
      {solution && <StepsPlayer {...solution} />}
      {explanation && <RichText className="space-y-3">{explanation}</RichText>}
    </div>
  </Panel>
);
