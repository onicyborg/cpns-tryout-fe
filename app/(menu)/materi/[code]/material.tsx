'use client';

import { ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import useSWR from 'swr';
import { Breadcrumb } from '@/components/breadcrumb';
import { Loaded } from '@/components/loaded';
import { StartPractice } from '@/components/start-practice';
import { SectionNav } from '@/components/section-nav';
import { Fold } from '@/components/question/fold';
import { ReviewOptions } from '@/components/question/question';
import { QuickTip } from '@/components/question/quick-tip';
import { StepsPlayer } from '@/components/question/steps-player';
import { RichText } from '@/components/rich-text';
import { liftClass, Panel } from '@/components/ui/panel';
import { Skeleton, SkeletonPanel, SkeletonText } from '@/components/ui/skeleton';
import { CATEGORY_ICONS } from '@/lib/category-icons';
import { SUBTESTS } from '@/lib/format';
import type { Category, Example, Material, Subtest, Topic } from '@/lib/types';

type Data = Category & { content: Material | null; activePractice: string | null };

export function MaterialView({ code }: { code: string }) {
  const { data: categories } = useSWR<Category[]>('/categories');
  const swr = useSWR<Data>(`/categories/${encodeURIComponent(code)}`);
  const side = useRef<HTMLElement>(null);
  const next = categories?.[categories.findIndex((c) => c.code === code) + 1];
  // Daftarnya lebih panjang dari layar, jadi kategori yang terbuka dibawa ke tengah.
  useEffect(() => {
    const nav = side.current!;
    const current = nav.querySelector<HTMLElement>('[aria-current]');
    if (current) nav.scrollTop = current.offsetTop - nav.clientHeight / 2;
  }, [categories, code]);
  return (
    <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-[230px_minmax(0,1fr)]">
      <nav ref={side} aria-label="Kategori materi" className="sticky top-8 max-h-[calc(100dvh-64px)] overflow-y-auto max-xl:hidden">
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
        <Loaded swr={swr} skeleton={<MaterialSkeleton />}>{(data) => <Content key={data.code} next={next} {...data} />}</Loaded>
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

const SECTIONS = [['cara-cepat', 'Cara cepat'], ['contoh', 'Contoh'], ['penjelasan', 'Penjelasan'], ['jebakan', 'Jebakan'], ['latihan', 'Latihan']] as const;
const SECTION_IDS = SECTIONS.map(([id]) => id);

function Content({ code, name, subtest, content, activePractice, next }: Data & { next?: Category }) {
  const Icon = CATEGORY_ICONS[code] ?? BookOpen;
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
      {content && (
        <div className="sticky top-[57px] z-[5] -mx-4 mt-3 bg-latar py-2 lg:top-0">
          <SectionNav ids={SECTION_IDS} sections={SECTIONS} label="Bagian materi" look="kotak" className="overflow-x-auto px-4 [scrollbar-width:none]" />
        </div>
      )}
      <div className="susun mt-3 space-y-5 *:scroll-mt-32 lg:*:scroll-mt-20">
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
            <div id="penjelasan" className="space-y-5">
              <Fold title="Gambaran umum"><RichText className="space-y-3">{content.explanation}</RichText></Fold>
              {[...new Set(content.topics?.map((t) => t.group))].map((group) => <TopicGroup key={group} group={group} topics={content.topics!.filter((t) => t.group === group)} />)}
            </div>
            <div id="jebakan"><Fold title="Jebakan umum"><ul className="list-disc space-y-2 pl-5">{content.traps.map((t) => <li key={t}><RichText>{t}</RichText></li>)}</ul></Fold></div>
          </>
        ) : (
          <Panel><h2 className="text-bagian">Materi ini masih disusun</h2><p className="mt-2">Latihannya sudah bisa dikerjakan, dan pembahasan tiap soal tetap muncul setelah kamu menjawab.</p></Panel>
        )}
        <section id="latihan" className="flex flex-wrap items-center justify-between gap-5 rounded-panel bg-malam p-6 text-putih lg:p-8">
          <div><h2 className="text-sedang">Coba langsung</h2><p className="mt-1 max-w-[52ch] text-malam-abu">10 soal {subtest} {name}, tanpa batas waktu. Pembahasan muncul setelah tiap jawaban.</p></div>
          <StartPractice code={code} variant="putih">{activePractice ? 'Lanjutkan latihan' : 'Mulai latihan'}</StartPractice>
        </section>
        {next && (
          <Link href={`/materi/${next.code}`} className={`group flex min-h-20 items-center justify-between gap-4 rounded-panel border border-garis bg-kartu px-6 py-4 max-lg:px-4 ${liftClass}`}>
            <span><span className="block text-kecil text-abu">Materi berikutnya, {next.subtest}</span><span className="font-bold">{next.name}</span></span>
            <ArrowRight aria-hidden size={20} strokeWidth={2} className="shrink-0 text-indigo transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </>
  );
}

const TopicGroup = ({ group, topics }: { group: string; topics: Topic[] }) => (
  <Panel>
    <h2 className="mb-2 text-sedang">{group}</h2>
    <ul className="divide-y divide-garis">
      {topics.map(({ id, title, body, tip }) => (
        <li key={id}>
          <details className="group">
            <summary className="flex min-h-12 list-none items-center justify-between gap-4 rounded-tombol py-2 font-semibold transition-colors group-open:text-indigo hover:text-indigo [&::-webkit-details-marker]:hidden">
              {title}
              <ChevronDown aria-hidden size={20} strokeWidth={2} className="shrink-0 text-abu transition-[rotate] duration-200 group-open:rotate-180" />
            </summary>
            <div className="max-w-[75ch] space-y-3 pt-1 pb-5">
              <RichText className="space-y-3">{body}</RichText>
              <div className="rounded-tombol bg-kuning-muda px-4 py-3"><RichText>{`**Cara cepat:** ${tip}`}</RichText></div>
            </div>
          </details>
        </li>
      ))}
    </ul>
  </Panel>
);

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
