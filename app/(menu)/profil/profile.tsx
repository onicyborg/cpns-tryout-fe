'use client';

import { Settings } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useSWRConfig } from 'swr';
import { Button, buttonClass } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Notice } from '@/components/ui/notice';
import { Avatar } from '@/components/navigation';
import { panelClass } from '@/components/ui/panel';
import { Segmented } from '@/components/ui/segmented';
import { useUser, type User } from '@/components/user-provider';
import { api } from '@/lib/api';
import { clearQueues } from '@/lib/exam-queue';
import { rememberSession } from '@/lib/session';
import { chooseTheme, useThemeChoice } from '@/lib/theme';
import { useSubmit } from '@/lib/use-submit';

const card = panelClass;
const CHOICES = [['light', 'Terang'], ['dark', 'Gelap'], ['system', 'Ikut perangkat']] as const;

export function Profile() {
  const { name, email, role } = useUser();
  const choice = useThemeChoice() ?? 'system';
  return (
    <div className="susun mx-auto max-w-[680px] space-y-5">
      <header className="mb-7 flex items-center gap-5">
        <Avatar name={name} className="size-18 text-judul" />
        <div className="min-w-0"><h1 className="text-judul">Profil</h1><p className="truncate text-abu">{email}</p></div>
      </header>
      <section className={`${card} flex flex-wrap items-center justify-between gap-4`}>
        <div><h2 className="text-bagian">Tampilan</h2><p className="text-kecil text-abu">Pilihan ini hanya berlaku di perangkat ini.</p></div>
        <Segmented label="Tampilan" value={choice} onChange={chooseTheme} options={CHOICES} />
      </section>
      <NameForm />
      <PasswordForm />
      {role === 'ADMIN' && (
        <section className={`${card} flex items-center justify-between gap-4 lg:hidden`}>
          <h2 className="text-bagian">Admin</h2>
          <Link href="/admin" className={buttonClass('kedua')}><Settings aria-hidden size={20} strokeWidth={1.75} />Buka Admin</Link>
        </section>
      )}
      <Logout />
    </div>
  );
}

function NameForm() {
  const { name, email } = useUser();
  const { mutate } = useSWRConfig();
  const [saved, setSaved] = useState(false);
  const { onSubmit, pending, fields, message } = useSubmit(async (values) => {
    setSaved(false);
    await mutate('/me', await api<User>('PATCH', '/me', { name: values.name }), { revalidate: false });
    setSaved(true);
  });
  return (
    <form onSubmit={onSubmit} noValidate className={`${card} space-y-4`}>
      <h2 className="text-bagian">Data diri</h2>
      {saved && <Notice tone="berhasil">Namamu sudah disimpan.</Notice>}
      {message && <Notice tone="galat">{message}</Notice>}
      <Field key={name} label="Nama" name="name" autoComplete="name" defaultValue={name} error={fields.name} />
      <Field label="Email" name="email" type="email" value={email} disabled hint="Email tidak bisa diganti." />
      <Button type="submit" loading={pending}>{pending ? 'Sedang menyimpan…' : 'Simpan nama'}</Button>
    </form>
  );
}

function PasswordForm() {
  const form = useRef<HTMLFormElement>(null);
  const [saved, setSaved] = useState(false);
  const { onSubmit, pending, fields, message } = useSubmit(async (values) => {
    setSaved(false);
    await api('POST', '/me/password', values);
    form.current?.reset();
    setSaved(true);
  });
  return (
    <form ref={form} onSubmit={onSubmit} noValidate className={`${card} space-y-4`}>
      <h2 className="text-bagian">Ganti kata sandi</h2>
      {saved && <Notice tone="berhasil">Kata sandi sudah diganti. Perangkat lain dikeluarkan.</Notice>}
      {message && <Notice tone="galat">{message}</Notice>}
      <Field label="Kata sandi sekarang" name="currentPassword" type="password" autoComplete="current-password" error={fields.currentPassword} />
      <Field label="Kata sandi baru" name="newPassword" type="password" autoComplete="new-password" hint="Minimal 8 karakter. Perangkat lain akan dikeluarkan." error={fields.newPassword} />
      <Button type="submit" variant="kedua" loading={pending}>{pending ? 'Sedang mengganti…' : 'Ganti kata sandi'}</Button>
    </form>
  );
}

function Logout() {
  const { onSubmit, pending, message } = useSubmit(async () => {
    await api('POST', '/auth/logout');
    clearQueues();
    rememberSession(null);
    // Muat penuh, supaya semua data akun ini hilang dari halaman.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign('/masuk');
  });
  return (
    <form onSubmit={onSubmit} className={card}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-bagian">Keluar dari akun</h2>
          <p className="mt-1 text-kecil text-abu">Tryout yang masih berjalan tetap tersimpan, dan waktunya tetap berjalan.</p>
        </div>
        <Button type="submit" variant="kedua" loading={pending}>Keluar</Button>
      </div>
      {message && <div className="mt-4"><Notice tone="galat">{message}</Notice></div>}
    </form>
  );
}
