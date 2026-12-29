'use client';

import Link from 'next/link';
import { useState } from 'react';
import useSWR from 'swr';
import { Loaded } from '@/components/loaded';
import { MoreButton } from '@/components/more-button';
import { SearchBox } from '@/components/search-box';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Notice } from '@/components/ui/notice';
import { Panel, Tag } from '@/components/ui/panel';
import { SkeletonPanel, SkeletonRows } from '@/components/ui/skeleton';
import { Cell, Row, Table } from '@/components/ui/table';
import { api } from '@/lib/api';
import { formatNumber } from '@/lib/format';
import type { Category } from '@/lib/types';
import { usePages } from '@/lib/use-pages';
import { useUrlState } from '@/lib/use-url-state';
import { useSubmit } from '@/lib/use-submit';

type Item = { id: string; code: string; category: string; body: string; disabledAt: string | null; openLicense: boolean };
type Settings = { openLicenseOnly: boolean; total: number; openLicense: number };

export function QuestionsView() {
  const { data: categories } = useSWR<Category[]>('/categories');
  const settings = useSWR<Settings>('/admin/settings');
  const [q, setQ] = useUrlState('cari');
  const [category, setCategory] = useUrlState('kategori');
  const [disabled, setDisabled] = useUrlState('dimatikan', ['1']);
  const disabledOnly = disabled === '1';
  const params = new URLSearchParams({ q, ...(category && { category }), ...(disabledOnly && { disabled: 'true' }) });
  const { swr, items, total, more, loadingMore } = usePages<Item>(`/admin/questions?${params}`);
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <SearchBox label="Cari ID atau teks soal" initial={q} onSearch={setQ} />
        <select aria-label="Kategori" value={category} onChange={(e) => setCategory(e.target.value)} className="h-11 rounded-tombol border border-batas bg-kartu px-3 transition-colors focus:border-indigo max-lg:w-full">
          <option value="">Semua kategori</option>
          {categories?.map((c) => <option key={c.code} value={c.code}>{c.subtest}, {c.name}</option>)}
        </select>
        <label className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={disabledOnly} onChange={(e) => setDisabled(e.target.checked ? '1' : '')} className="size-5 accent-indigo" />Hanya yang dimatikan</label>
        {swr.data && <p role="status" className="text-kecil text-abu">{formatNumber(total)} soal</p>}
      </div>
      <div className="space-y-5">
        <Loaded swr={settings}>{(data) => <License data={data} reload={() => settings.mutate()} />}</Loaded>
        <Loaded swr={swr} skeleton={<SkeletonPanel><SkeletonRows rows={8} /></SkeletonPanel>}>
          {() => items.length ? (
            <Table head={['ID', 'Kategori', 'Soal', 'Status', '']}>
              {items.map((item) => (
                <Row key={item.id} link>
                  <Cell className="text-kecil font-semibold whitespace-nowrap">{item.code}</Cell>
                  <Cell className="max-lg:grow max-lg:text-kecil max-lg:text-abu">{item.category}</Cell>
                  <Cell className="[overflow-wrap:anywhere] max-lg:order-2 max-lg:w-full"><span className="line-clamp-2">{item.body}</span></Cell>
                  <Cell className="max-lg:order-3 max-lg:grow"><Tag tone={item.disabledAt ? 'merah' : 'hijau'}>{item.disabledAt ? 'Dimatikan' : 'Dipakai'}</Tag></Cell>
                  <Cell className="max-lg:order-4"><Link href={`/admin/soal/${item.id}`} aria-label={`Lihat soal ${item.code}`} className="inline-flex min-h-11 items-center rounded-tombol font-semibold text-indigo hover:underline">Lihat</Link></Cell>
                </Row>
              ))}
            </Table>
          ) : <Panel>Tidak ada soal yang cocok. Ubah kata pencarian atau kategorinya.</Panel>}
        </Loaded>
      </div>
      <MoreButton more={more} loading={loadingMore} />
    </>
  );
}

function License({ data: { openLicenseOnly, total, openLicense }, reload }: { data: Settings; reload: () => Promise<unknown> }) {
  const [asking, setAsking] = useState(false);
  const { onSubmit, pending, message } = useSubmit(async () => {
    await api('PATCH', '/admin/settings', { openLicenseOnly: !openLicenseOnly });
    await reload();
    setAsking(false);
  });
  const stopped = formatNumber(total - openLicense);
  return (
    <Panel className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 id="lisensi" className="font-bold">Matikan semua soal tanpa izin sebar yang jelas</h2>
        <p className="text-abu">{openLicenseOnly ? `${stopped} soal tidak dipakai di tryout baru. Yang dipakai ${formatNumber(openLicense)}.` : `${stopped} soal akan berhenti dipakai di tryout baru. Tersisa ${formatNumber(openLicense)}.`}</p>
      </div>
      <button type="button" role="switch" aria-checked={openLicenseOnly} aria-labelledby="lisensi" onClick={() => setAsking(true)} className="grid min-h-11 place-items-center rounded-tombol">
        <span className={`block h-7 w-12 rounded-full p-0.5 transition-colors ${openLicenseOnly ? 'bg-indigo-kuat' : 'bg-batas'}`}><span className={`block size-6 rounded-full bg-putih transition-transform ${openLicenseOnly ? 'translate-x-5' : ''}`} /></span>
      </button>
      <Dialog title={openLicenseOnly ? 'Pakai semua soal lagi?' : `Matikan ${stopped} soal?`} open={asking} onClose={() => setAsking(false)}>
        <form onSubmit={onSubmit}>
          <p>{openLicenseOnly ? 'Soal tanpa izin sebar yang jelas akan muncul lagi di tryout dan latihan baru.' : 'Tryout dan latihan baru hanya memakai soal yang izin sebarnya jelas. Hasil lama tidak berubah, dan pilihan ini bisa dibatalkan.'}</p>
          {message && <div className="mt-3"><Notice tone="galat">{message}</Notice></div>}
          <div className="mt-6 flex flex-wrap justify-end gap-3 max-sm:flex-col-reverse"><Button variant="kedua" onClick={() => setAsking(false)}>Batal</Button><Button type="submit" loading={pending}>{openLicenseOnly ? 'Pakai semua soal' : 'Matikan soal'}</Button></div>
        </form>
      </Dialog>
    </Panel>
  );
}
