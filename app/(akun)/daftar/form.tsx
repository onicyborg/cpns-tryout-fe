'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heading, linkClass } from '@/components/account';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Notice } from '@/components/ui/notice';
import { api, ApiError } from '@/lib/api';
import { savePendingEmail } from '@/lib/pending-email';
import { useSubmit } from '@/lib/use-submit';

export function RegisterForm() {
  const router = useRouter();
  const { onSubmit, pending, fields, message } = useSubmit(async (values) => {
    try {
      await api('POST', '/auth/register', values);
    } catch (e) {
      if (e instanceof ApiError && e.code === 'INVITE_INVALID') throw new ApiError(e.status, e.code, e.message, { inviteCode: e.message });
      throw e;
    }
    savePendingEmail(values.email ?? '');
    router.push('/cek-email');
  });
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Heading title="Buat akun">Kamu perlu kode undangan dari orang yang membagikan Jitu.</Heading>
      {message && <Notice tone="galat">{message}</Notice>}
      <Field label="Nama" name="name" autoComplete="name" error={fields.name} />
      <Field label="Email" name="email" type="email" autoComplete="username" hint="Tautan verifikasi dikirim ke email ini." error={fields.email} />
      <Field label="Kata sandi" name="password" type="password" autoComplete="new-password" hint="Minimal 8 karakter." error={fields.password} />
      <Field label="Kode undangan" name="inviteCode" autoComplete="off" autoCapitalize="characters" error={fields.inviteCode} />
      <Button type="submit" disabled={pending} className="w-full">{pending ? 'Sedang membuat akun…' : 'Buat akun'}</Button>
      <p className="text-abu">Sudah punya akun? <Link href="/masuk" className={`${linkClass} ml-1`}>Masuk</Link></p>
    </form>
  );
}
