'use client';

import { CircleCheck, Clock, Mail } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { BackToLogin, Badge, Heading } from '@/components/account';
import { ResendForm } from '@/components/resend-form';
import { Button, buttonClass } from '@/components/ui/button';
import { Notice } from '@/components/ui/notice';
import { api } from '@/lib/api';
import { useClientValue } from '@/lib/use-client-value';
import { useSubmit } from '@/lib/use-submit';

const readToken = () => window.location.hash.slice(1);

export function VerifyEmail() {
  const token = useClientValue(readToken);
  const [done, setDone] = useState(false);
  // Butuh satu klik, supaya pemindai tautan di layanan email tidak memakainya lebih dulu.
  const { onSubmit, pending, error, message } = useSubmit(async () => {
    await api('POST', '/auth/verify-email', { token });
    setDone(true);
  });
  if (token === undefined) return null;
  if (done)
    return (
      <>
        <Badge icon={CircleCheck} tone="hijau" />
        <Heading title="Emailmu sudah terverifikasi">Akunmu siap dipakai.</Heading>
        <Link href="/masuk" className={buttonClass('utama', 'mt-4 w-full')}>Masuk</Link>
      </>
    );
  if (!token || error?.code === 'TOKEN_EXPIRED')
    return (
      <>
        <Badge icon={Clock} tone="merah" />
        <Heading title="Tautan ini sudah tidak berlaku">Tautan hanya berlaku 60 menit dan sekali pakai. Minta tautan baru di sini.</Heading>
        <ResendForm label="Kirim tautan baru" />
        <BackToLogin />
      </>
    );
  return (
    <form onSubmit={onSubmit}>
      <Badge icon={Mail} tone="indigo" />
      <Heading title="Verifikasi emailmu">Tekan tombol ini untuk mengaktifkan akunmu.</Heading>
      <div className="mt-4 space-y-4">
        {message && <Notice tone="galat">{message}</Notice>}
        <Button type="submit" disabled={pending} className="w-full">{pending ? 'Sedang memverifikasi…' : 'Verifikasi email'}</Button>
      </div>
    </form>
  );
}
