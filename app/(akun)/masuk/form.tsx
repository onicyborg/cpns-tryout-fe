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

/** Hanya alamat di web ini, supaya tautan masuk tidak bisa mengarahkan ke situs lain. */
function returnPath() {
  const value = new URLSearchParams(window.location.search).get('kembali');
  if (!value?.startsWith('/')) return '/beranda';
  try {
    const url = new URL(value, window.location.origin);
    // Alamat lengkap, karena "/..//situs-lain" menyisakan "//situs-lain" kalau hanya diambil jalurnya.
    return url.origin === window.location.origin ? url.href : '/beranda';
  } catch {
    // Misalnya "//", yang tidak bisa dibaca sebagai alamat.
    return '/beranda';
  }
}

export function LoginForm() {
  const router = useRouter();
  const { onSubmit, pending, fields, message } = useSubmit(async ({ email = '', password }) => {
    try {
      await api('POST', '/auth/login', { email, password });
    } catch (e) {
      if (!(e instanceof ApiError) || e.code !== 'EMAIL_NOT_VERIFIED') throw e;
      savePendingEmail(email);
      return router.push('/cek-email');
    }
    // Muat penuh, supaya data akun sebelumnya di perangkat ini tidak tersisa.
    window.location.assign(returnPath());
  });
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Heading title="Masuk" />
      {message && <Notice tone="galat">{message}</Notice>}
      <Field label="Email" name="email" type="email" autoComplete="username" error={fields.email} />
      <Field label="Kata sandi" name="password" type="password" autoComplete="current-password" error={fields.password} />
      <Link href="/lupa-kata-sandi" className={`${linkClass} -mt-2`}>Lupa kata sandi?</Link>
      <Button type="submit" loading={pending} className="w-full">{pending ? 'Sedang masuk…' : 'Masuk'}</Button>
      <p className="text-abu">Belum punya akun? <Link href="/daftar" className={`${linkClass} ml-1`}>Daftar</Link></p>
    </form>
  );
}
