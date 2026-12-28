'use client';

import { Mail } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { BackToLogin, Badge, Heading } from '@/components/account';
import { Button, buttonClass } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Notice } from '@/components/ui/notice';
import { api } from '@/lib/api';
import { useSubmit } from '@/lib/use-submit';

export function ForgotPassword() {
  const [sentTo, setSentTo] = useState('');
  const { onSubmit, pending, fields, message } = useSubmit(async ({ email = '' }) => {
    await api('POST', '/auth/forgot-password', { email });
    setSentTo(email.trim());
  });
  if (sentTo)
    return (
      <>
        <Badge icon={Mail} tone="indigo" />
        <Heading title="Cek emailmu">
          Kalau <span className="[overflow-wrap:anywhere]">{sentTo}</span> terdaftar, tautan untuk membuat kata sandi baru sudah dikirim. Tautannya berlaku 60 menit.
        </Heading>
        <Link href="/masuk" className={buttonClass('kedua', 'mt-4 w-full')}>Kembali ke halaman masuk</Link>
      </>
    );
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Heading title="Lupa kata sandi">Masukkan emailmu. Kami kirim tautan untuk membuat kata sandi baru.</Heading>
      {message && <Notice tone="galat">{message}</Notice>}
      <Field label="Email" name="email" type="email" autoComplete="username" error={fields.email} />
      <Button type="submit" disabled={pending} className="w-full">{pending ? 'Sedang mengirim…' : 'Kirim tautan'}</Button>
      <BackToLogin />
    </form>
  );
}
