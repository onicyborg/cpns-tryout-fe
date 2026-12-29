'use client';

import { useState } from 'react';
import { Loaded } from '@/components/loaded';
import { MoreButton } from '@/components/more-button';
import { SearchBox } from '@/components/search-box';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Notice } from '@/components/ui/notice';
import { Panel, Tag } from '@/components/ui/panel';
import { SkeletonPanel, SkeletonRows } from '@/components/ui/skeleton';
import { Cell, Row, Table } from '@/components/ui/table';
import { useUser, type User } from '@/components/user-provider';
import { api } from '@/lib/api';
import { formatDateTime } from '@/lib/format';
import { usePages } from '@/lib/use-pages';
import { useSubmit } from '@/lib/use-submit';

type Item = User & { emailVerifiedAt: string | null; disabledAt: string | null; lastLoginAt: string | null };

function Status({ user }: { user: Item }) {
  if (user.disabledAt) return <Tag tone="merah">Dimatikan</Tag>;
  return user.emailVerifiedAt ? <Tag tone="hijau">Aktif</Tag> : <Tag tone="abu">Belum verifikasi</Tag>;
}

export function UsersView() {
  const me = useUser();
  const [q, setQ] = useState('');
  const [target, setTarget] = useState<Item | null>(null);
  const { swr, items, total, more, loadingMore } = usePages<Item>(`/admin/users?q=${encodeURIComponent(q)}`);
  const disabling = !target?.disabledAt;
  const { onSubmit, pending, message } = useSubmit(async () => {
    await api('PATCH', `/admin/users/${target!.id}`, { disabled: disabling });
    await swr.mutate();
    setTarget(null);
  });
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-4">
        <SearchBox label="Cari nama atau email" onSearch={setQ} />
        {swr.data && <p role="status" className="text-kecil text-abu">Menampilkan {items.length} dari {total} pengguna</p>}
      </div>
      <Loaded swr={swr} skeleton={<SkeletonPanel><SkeletonRows rows={8} /></SkeletonPanel>}>
        {() => items.length ? (
          <Table head={['Nama', 'Email', 'Terakhir masuk', 'Status', '']}>
            {items.map((user) => (
              <Row key={user.id}>
                <Cell className="font-semibold [overflow-wrap:anywhere] max-lg:grow">{user.name}</Cell>
                <Cell className="[overflow-wrap:anywhere] max-lg:order-2 max-lg:w-full max-lg:text-abu">{user.email}</Cell>
                <Cell className="max-lg:order-3 max-lg:grow max-lg:text-kecil max-lg:text-abu">{user.lastLoginAt ? formatDateTime(user.lastLoginAt) : 'Belum pernah'}</Cell>
                <Cell className="max-lg:order-1"><Status user={user} /></Cell>
                <Cell className="max-lg:order-4">
                  {user.id === me.id ? <span className="text-abu">Akunmu</span> : (
                    <button type="button" onClick={() => setTarget(user)} aria-label={`${user.disabledAt ? 'Aktifkan' : 'Matikan'} akun ${user.name}`} className={`min-h-11 rounded-tombol font-semibold hover:underline ${user.disabledAt ? 'text-indigo' : 'text-merah-teks'}`}>{user.disabledAt ? 'Aktifkan' : 'Matikan'}</button>
                  )}
                </Cell>
              </Row>
            ))}
          </Table>
        ) : <Panel>Tidak ada pengguna yang cocok dengan “{q}”.</Panel>}
      </Loaded>
      <MoreButton more={more} loading={loadingMore} />
      <Dialog title={disabling ? `Matikan akun ${target?.name}?` : `Aktifkan akun ${target?.name}?`} open={target !== null} onClose={() => setTarget(null)}>
        <form onSubmit={onSubmit}>
          <p>{disabling ? 'Orang ini langsung keluar dari semua perangkat dan tidak bisa masuk lagi. Riwayatnya tetap tersimpan.' : 'Orang ini bisa masuk lagi, dan riwayatnya masih ada.'}</p>
          {message && <div className="mt-3"><Notice tone="galat">{message}</Notice></div>}
          <div className="mt-6 flex flex-wrap justify-end gap-3 max-sm:flex-col-reverse">
            <Button variant="kedua" onClick={() => setTarget(null)}>Batal</Button>
            <Button type="submit" variant={disabling ? 'bahaya' : 'utama'} loading={pending}>{disabling ? 'Matikan akun' : 'Aktifkan akun'}</Button>
          </div>
        </form>
      </Dialog>
    </>
  );
}
