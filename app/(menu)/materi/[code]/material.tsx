'use client';

import { BookOpen } from 'lucide-react';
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
import { Skeleton, SkeletonPanel, SkeletonText } from '@/components/ui/skeleton';
import { CATEGORY_ICONS } from '@/lib/category-icons';
import { SUBTESTS } from '@/lib/format';
import type { Category, Example, Material, Subtest } from '@/lib/types';

type Data = Category & { content: Material | null; activePractice: string | null };

export function MaterialView({ code }: { code: string }) {
  const { data: categories } = useSWR<Category[]>('/categories');
  const swr = useSWR<Data>(`/categories/${encodeURIComponent(code)}`);
  return (
    <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-[230px_minmax(0,1fr)]">
      <nav aria-label="Kategori materi" className="sticky top-8 max-h-[calc(100dvh-64px)] overflow-y-auto max-xl:hidden">
        <Link href="/materi" className="inline-block rounded-tombol py-1 text-bagian hover:text-indigo">Materi</Link>
        {(['TWK', 'TIU', 'TKP'] satisfies Subtest[]).map((subtest) => (
          <div key={subtest} className="mt-4">
            <p className="mb-1 px-3 text-kecil font-bold">{subtest}</p>
            <ul>
              {categories?.filter((c) => c.subtest === subtest).map((c) => (
                <li key={c.code}><Link href={`/materi/${c.code}`} aria-current={c.code === code ? 'page' : undefined} className={`block rounded-tombol px-3 py-1.5 transition-colors ${c.code === code ? 'bg-indigo-muda font-semibold text-indigo' : 'text-abu hover:bg-lapis hover:text-tinta'}`}>{c.name}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="min-w-0">
        <div className="xl:hidden"><Breadcrumb trail={[['/materi', 'Materi']]} current={swr.data?.name ?? ''} /></div>
        <Loaded swr={swr} skeleton={<MaterialSkeleton />}>{(data) => <Content key={data.code} {...data} />}</Loaded>
      </div>
    </div>
  );
}

const MaterialSkeleton = () => (
  <div className="space-y-5">
    <div className="flex items-center gap-4"><Skeleton className="size-14 shrink-0" /><div className="grow space-y-3"><Skeleton className="h-8 w-1/2" /><Skeleton className="h-4 w-4/5" /></div></div>
    <SkeletonPanel><Skeleton className="mb-5 h-7 w-40" /><div className="grid gap-3 md:grid-cols-2">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-28 w-full" />)}</div></SkeletonPanel>
    <SkeletonPanel><Skeleton className="mb-5 h-6 w-28" /><SkeletonText lines={5} /></SkeletonPanel>
  </div>
);

function Content({ code, name, subtest, content, activePractice }: Data) {
  const Icon = CATEGORY_ICONS[code] ?? BookOpen;
  const sections = content ? [['cara-cepat', 'Cara cepat'], ['contoh', 'Contoh'], ['penjelasan', 'Penjelasan'], ['jebakan', 'Jebakan'], ['latihan', 'Latihan']] : [];
  return (
    <>
      <div className="flex animate-muncul items-start gap-4 sm:gap-5">
        <span className="grid size-14 shrink-0 place-items-center rounded-[14px] bg-indigo-kuat text-putih"><Icon aria-hidden size={28} strokeWidth={1.75} /></span>
        <div>
          <p className="text-kecil font-semibold text-abu">{SUBTESTS[subtest]}</p>
          <h1 className="text-judul">{name}</h1>
        </div>
      </div>
      {content && <p className="mt-4 max-w-[70ch] text-abu">{content.summary}</p>}
      {sections.length > 0 && (
        <nav aria-label="Bagian materi" className="-mx-4 mt-5 overflow-x-auto px-4 [scrollbar-width:none]">
          <ul className="flex gap-2">
            {sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center rounded-tombol border border-garis bg-kartu px-4 font-semibold whitespace-nowrap transition-colors hover:border-indigo hover:text-indigo">{label}</a></li>)}
          </ul>
        </nav>
      )}
      <div className="susun mt-5 space-y-5 *:scroll-mt-20">
        {content ? (
          <>
            <div id="cara-cepat">
              <QuickTip>
                <ul className="grid gap-3 md:grid-cols-2">
                  {content.tips.map((tip) => (
                    <li key={tip.when} className="rounded-tombol bg-kartu p-4 transition-shadow hover:shadow-angkat">
                      <h3 className="mb-1 font-bold">{tip.when}</h3>
                      <RichText>{tip.do}</RichText>
                      {tip.example && <div className="mt-2 border-t border-garis pt-2 text-abu"><RichText>{`Contoh: ${tip.example}`}</RichText></div>}
                    </li>
                  ))}
                </ul>
              </QuickTip>
            </div>
            <div id="contoh" className="space-y-5">
              {content.examples.map((example, i) => <ExamplePanel key={i} example={example} title={content.examples.length > 1 ? `Contoh ${i + 1}` : 'Contoh'} />)}
            </div>
            <div id="penjelasan"><Fold title="Penjelasan lengkap"><RichText className="space-y-3">{content.explanation}</RichText></Fold></div>
            <div id="jebakan"><Fold title="Jebakan umum"><ul className="list-disc space-y-2 pl-5">{content.traps.map((t) => <li key={t}><RichText>{t}</RichText></li>)}</ul></Fold></div>
          </>
        ) : (
          <Panel><h2 className="text-bagian">Materi ini masih disusun</h2><p className="mt-2">Latihannya sudah bisa dikerjakan, dan pembahasan tiap soal tetap muncul setelah kamu menjawab.</p></Panel>
        )}
        <section id="latihan" className="flex flex-wrap items-center justify-between gap-5 rounded-panel bg-malam p-6 text-putih lg:p-8">
          <div><h2 className="text-sedang">Coba langsung</h2><p className="mt-1 max-w-[52ch] text-malam-abu">10 soal {subtest} {name}, tanpa batas waktu. Pembahasan muncul setelah tiap jawaban.</p></div>
          <StartPractice code={code} variant="putih">{activePractice ? 'Lanjutkan latihan' : 'Mulai latihan'}</StartPractice>
        </section>
      </div>
    </>
  );
}

const ExamplePanel = ({ example: { body, options, answer, weights, explanation, solution }, title }: { example: Example; title: string }) => (
  <Panel>
    <h2 className="mb-3 text-sedang">{title}</h2>
    <div className="space-y-4">
      <div className="text-soal"><RichText>{body}</RichText></div>
      {options && <ReviewOptions options={options} images={{ body: [], options: {} }} answer={null} answerKey={answer ?? null} weights={weights ?? null} />}
      {solution && <StepsPlayer {...solution} />}
      {explanation && <RichText className="space-y-3">{explanation}</RichText>}
    </div>
  </Panel>
);
