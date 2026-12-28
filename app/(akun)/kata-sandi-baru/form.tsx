'use client';

import { CircleCheck, Clock } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { BackToLogin, Badge, Heading } from '@/components/account';
import { Button, buttonClass } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Notice } from '@/components/ui/notice';
import { api, ApiError } from '@/lib/api';
import { useClientValue } from '@/lib/use-client-value';
import { useSubmit } from '@/lib/use-submit';

const readToken = () => window.location.hash.slice(1);

export function ResetPassword() {
  const token = useClientValue(readToken);
  const [done, setDone] = useState(false);
  const { onSubmit, pending, error, fields, message } = useSubmit(async ({ password, repeat }) => {
    if (password !== repeat) throw new ApiError(400, 'VALIDATION', '', { repeat: 'Belum sama dengan kata sandi di atas.' });
    await api('POST', '/auth/reset-password', { token, password });
    setDone(true);
  });
  if (token === undefined) return null;
  if (done)
    return (
      <>
        <Badge icon={CircleCheck} tone="hijau" />
        <Heading title="Kata sandi sudah diganti">Semua perangkat dikeluarkan. Masuk lagi dengan kata sandi baru.</Heading>
        <Link href="/masuk" className={buttonClass('utama', 'mt-4 w-full')}>Masuk</Link>
      </>
    );
  if (!token || error?.code === 'TOKEN_EXPIRED')
    return (
      <>
        <Badge icon={Clock} tone="merah" />
        <Heading title="Tautan ini sudah tidak berlaku">Tautan hanya berlaku 60 menit dan sekali pakai.</Heading>
        <Link href="/lupa-kata-sandi" className={buttonClass('utama', 'mt-4 w-full')}>Minta tautan baru</Link>
        <BackToLogin />
      </>
    );
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Heading title="Buat kata sandi baru" />
      {message && <Notice tone="galat">{message}</Notice>}
      <Field label="Kata sandi baru" name="password" type="password" autoComplete="new-password" hint="Minimal 8 karakter." error={fields.password} />
      <Field label="Ulangi kata sandi baru" name="repeat" type="password" autoComplete="new-password" error={fields.repeat} />
      <Button type="submit" disabled={pending} className="w-full">{pending ? 'Sedang menyimpan…' : 'Simpan kata sandi'}</Button>
    </form>
  );
}
