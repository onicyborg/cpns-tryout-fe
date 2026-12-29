'use client';

import { Copy } from 'lucide-react';
import { useState } from 'react';
import useSWR from 'swr';
import { Loaded } from '@/components/loaded';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Field } from '@/components/ui/field';
import { Notice } from '@/components/ui/notice';
import { Panel, Tag } from '@/components/ui/panel';
import { api } from '@/lib/api';
import { useSubmit } from '@/lib/use-submit';

type Invite = { code: string; maxUses: number; usedCount: number };
type Data = { invite: Invite | null };

export function InviteView() {
  const swr = useSWR<Data>('/admin/invite-code');
  const [creating, setCreating] = useState(false);
  const done = (data: Data) => {
    setCreating(false);
    void swr.mutate(data, { revalidate: false });
  };
  return (
    <div className="max-w-[600px]">
      <Loaded swr={swr}>
        {({ invite }) => (
          <Panel>
            {invite ? <Active key={invite.code} invite={invite} onDone={done} /> : <><h2 className="text-bagian">Belum ada kode aktif</h2><p className="mt-2 mb-4">Tanpa kode, tidak ada yang bisa mendaftar.</p></>}
            <Button variant={invite ? 'kedua' : 'utama'} className="mt-3" onClick={() => setCreating(true)}>Buat kode baru</Button>
            {invite && <p className="mt-4 text-kecil text-abu">Kode lama langsung berhenti berlaku setelah kode baru dibuat. Akun yang sudah terdaftar tidak terpengaruh.</p>}
          </Panel>
        )}
      </Loaded>
      <Dialog title="Buat kode baru" open={creating} onClose={() => setCreating(false)}><Create onDone={done} onCancel={() => setCreating(false)} /></Dialog>
    </div>
  );
}

function Active({ invite: { code, maxUses, usedCount }, onDone }: { invite: Invite; onDone: (data: Data) => void }) {
  const [copied, setCopied] = useState<boolean | null>(null);
  const [saved, setSaved] = useState(false);
  const { onSubmit, pending, fields, message } = useSubmit(async (values) => {
    setSaved(false);
    onDone(await api<Data>('PUT', '/admin/invite-code', { code, maxUses: values.maxUses }));
    setSaved(true);
  });
  const full = usedCount >= maxUses;
  return (
    <>
      <div className="flex items-center justify-between"><h2 className="text-bagian">Kode aktif</h2>{full ? <Tag tone="merah">Kuota habis</Tag> : <Tag tone="hijau">Aktif</Tag>}</div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <p className="text-besar max-sm:text-judul [overflow-wrap:anywhere]">{code}</p>
        <Button variant="kedua" onClick={() => navigator.clipboard.writeText(code).then(() => setCopied(true), () => setCopied(false))}><Copy aria-hidden size={18} strokeWidth={1.75} />{copied ? 'Tersalin' : 'Salin'}</Button>
      </div>
      <p role="status" className="text-kecil text-abu">{copied === false && 'Browser menolak menyalin. Salin kodenya secara manual.'}</p>
      <p className="mt-2 mb-2">{usedCount} dari {maxUses} terpakai</p>
      <div aria-hidden className="mb-5 h-2 overflow-hidden rounded-full bg-garis"><div className={`h-full origin-left animate-lebar rounded-full ${full ? 'bg-merah' : 'bg-indigo'}`} style={{ width: `${Math.min(100, (usedCount / maxUses) * 100)}%` }} /></div>
      <form onSubmit={onSubmit} className="space-y-3">
        <Field label="Batas pemakaian" name="maxUses" inputMode="numeric" defaultValue={maxUses} error={fields.maxUses} hint="Angkanya tidak boleh lebih kecil dari yang sudah terpakai." />
        {message && <Notice tone="galat">{message}</Notice>}
        {saved && <Notice tone="berhasil">Batas pemakaian sudah disimpan.</Notice>}
        <Button type="submit" loading={pending}>Simpan batas</Button>
      </form>
    </>
  );
}

function Create({ onDone, onCancel }: { onDone: (data: Data) => void; onCancel: () => void }) {
  const { onSubmit, pending, fields, message } = useSubmit(async (values) => onDone(await api<Data>('PUT', '/admin/invite-code', values)));
  return (
    <form onSubmit={onSubmit} className="space-y-4 pt-2">
      <Field label="Kode" name="code" autoComplete="off" autoCapitalize="characters" maxLength={30} error={fields.code} hint="4 sampai 30 huruf, angka, atau tanda hubung." />
      <Field label="Batas pemakaian" name="maxUses" inputMode="numeric" defaultValue={25} error={fields.maxUses} />
      {message && <Notice tone="galat">{message}</Notice>}
      <div className="flex flex-wrap justify-end gap-3 max-sm:flex-col-reverse"><Button variant="kedua" onClick={onCancel}>Batal</Button><Button type="submit" loading={pending}>Buat dan aktifkan</Button></div>
    </form>
  );
}
