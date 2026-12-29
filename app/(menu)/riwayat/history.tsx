'use client';

import Link from 'next/link';
import { Loaded } from '@/components/loaded';
import { MoreButton } from '@/components/more-button';
import { Trend } from './trend';
import { Points, VerdictTag } from '@/components/tryout-rows';
import { buttonClass } from '@/components/ui/button';
import { Panel } from '@/components/ui/panel';
import { Segmented } from '@/components/ui/segmented';
import { SkeletonPanel, SkeletonRows } from '@/components/ui/skeleton';
import { Cell, Row, Table } from '@/components/ui/table';
import { formatDate, MODES } from '@/lib/format';
import type { Mode, PracticeRow, TryoutRow } from '@/lib/types';
import { usePages } from '@/lib/use-pages';
import { useUrlState } from '@/lib/use-url-state';

const FILTERS = [['', 'Semua'], ['FULL', 'Simulasi'], ['TWK', 'TWK'], ['TIU', 'TIU'], ['TKP', 'TKP']] as const;
const linkClass = 'inline-flex min-h-11 items-center rounded-tombol font-semibold text-indigo hover:underline';

export function HistoryView() {
  const [kind, setKind] = useUrlState('jenis', ['latihan']);
  return (
    <>
      <h1 className="mb-5 text-besar max-sm:text-judul">Riwayat</h1>
      <div className="mb-5"><Segmented full label="Jenis riwayat" value={kind} onChange={setKind} options={[['', 'Tryout'], ['latihan', 'Latihan kategori']]} /></div>
      {kind === '' ? <Tryouts /> : <Practices />}
    </>
  );
}

function Tryouts() {
  const [mode, setMode] = useUrlState<Mode>('mode', ['FULL', 'TWK', 'TIU', 'TKP']);
  const { swr, items, more, loadingMore } = usePages<TryoutRow>(`/history?kind=TRYOUT${mode && `&mode=${mode}`}`);
  return (
    <>
      <div role="group" aria-label="Saring menurut mode" className="mb-5 flex flex-wrap gap-2 max-sm:gap-1.5">
        {FILTERS.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={mode === value} onClick={() => setMode(value)} className={`min-h-11 rounded-tombol border px-4 font-semibold max-sm:grow max-sm:px-2 transition-colors ${mode === value ? 'border-indigo-kuat bg-indigo-kuat text-putih' : 'border-batas/60 bg-kartu hover:border-indigo hover:text-indigo'}`}>{label}</button>
        ))}
      </div>
      <Loaded swr={swr} skeleton={<SkeletonPanel><SkeletonRows rows={5} /></SkeletonPanel>}>
        {() => items.length ? (
          <>
            <Trend rows={items} />
            <Table head={['Tanggal', 'Mode', 'Nilai', 'Status', '']}>
              {items.map(({ id, mode, finishedAt, scores }) => (
                <Row key={id} link>
                  <Cell className="max-lg:order-2 max-lg:w-full max-lg:text-kecil max-lg:text-abu">{formatDate(finishedAt)}</Cell>
                  <Cell className="font-semibold max-lg:order-1 max-lg:grow">{MODES[mode]}</Cell>
                  <Cell className="max-lg:order-1"><Points {...scores} /></Cell>
                  <Cell className="max-lg:order-3 max-lg:grow"><VerdictTag scores={scores} /></Cell>
                  <Cell className="max-lg:order-4"><Link href={`/riwayat/${id}`} aria-label={`Lihat hasil ${MODES[mode]}, ${formatDate(finishedAt)}`} className={linkClass}>Lihat hasil</Link></Cell>
                </Row>
              ))}
            </Table>
            <MoreButton more={more} loading={loadingMore} />
          </>
        ) : (
          <Empty title={mode ? `Belum ada ${MODES[mode]} yang selesai` : 'Belum ada tryout yang selesai'} text="Hasil dan pembahasannya muncul di sini setelah kamu menyelesaikan satu tryout." href="/tryout" action="Pilih tryout" />
        )}
      </Loaded>
    </>
  );
}

function practiceResult({ status, answered, questions, scores, category }: PracticeRow) {
  if (status === 'ACTIVE' || !scores) return `Soal ${Math.min(answered + 1, questions)} dari ${questions}`;
  return category.subtest === 'TKP' ? `${scores.points} dari ${scores.max} poin` : `${scores.correct} dari ${scores.questions} benar`;
}

function Practices() {
  const { swr, items, more, loadingMore } = usePages<PracticeRow>('/history?kind=PRACTICE');
  return (
    <Loaded swr={swr} skeleton={<SkeletonPanel><SkeletonRows rows={5} /></SkeletonPanel>}>
      {() => items.length ? (
        <>
          <Table head={['Tanggal', 'Kategori', 'Subtes', 'Hasil', '']}>
            {items.map((row) => (
              <Row key={row.id} link>
                <Cell className="max-lg:order-2 max-lg:text-kecil max-lg:text-abu">{formatDate(row.startedAt)}</Cell>
                <Cell className="font-semibold max-lg:order-1 max-lg:w-full">{row.category.name}</Cell>
                <Cell className="max-lg:order-2 max-lg:grow max-lg:text-kecil max-lg:text-abu">{row.category.subtest}</Cell>
                <Cell className="tabular-nums max-lg:order-3 max-lg:grow">{practiceResult(row)}</Cell>
                <Cell className="max-lg:order-4"><Link href={`/latihan/${row.id}`} aria-label={`${row.status === 'ACTIVE' ? 'Lanjutkan' : 'Lihat'} latihan ${row.category.name}`} className={linkClass}>{row.status === 'ACTIVE' ? 'Lanjutkan' : 'Lihat'}</Link></Cell>
              </Row>
            ))}
          </Table>
          <MoreButton more={more} loading={loadingMore} />
        </>
      ) : (
        <Empty title="Belum ada latihan" text="Pilih satu kategori di Materi, lalu kerjakan 10 soalnya." href="/materi" action="Buka Materi" />
      )}
    </Loaded>
  );
}

const Empty = ({ title, text, href, action }: { title: string; text: string; href: string; action: string }) => (
  <Panel className="animate-muncul px-6 py-14 text-center"><h2 className="text-sedang">{title}</h2><p className="mx-auto mt-2 mb-6 max-w-[44ch] text-abu">{text}</p><Link href={href} className={buttonClass()}>{action}</Link></Panel>
);
