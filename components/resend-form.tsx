'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Notice } from '@/components/ui/notice';
import { api, ApiError } from '@/lib/api';
import { useSubmit } from '@/lib/use-submit';

const WAIT = 60;

/** Kirim ulang tautan verifikasi. Tanpa `email`, pemakai diminta mengisinya. */
export function ResendForm({ email, label }: { email?: string; label: string }) {
  const [until, setUntil] = useState(0);
  const [left, setLeft] = useState(0);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (!until) return;
    const timer = setInterval(() => setLeft(Math.max(0, Math.ceil((until - Date.now()) / 1000))), 250);
    return () => clearInterval(timer);
  }, [until]);

  const wait = () => {
    setUntil(Date.now() + WAIT * 1000);
    setLeft(WAIT);
  };
  const { onSubmit, pending, fields, message } = useSubmit(async (values) => {
    setSent(false);
    try {
      await api('POST', '/auth/resend-verification', { email: email ?? values.email });
    } catch (e) {
      if (e instanceof ApiError && e.code === 'RATE_LIMITED') wait();
      throw e;
    }
    setSent(true);
    wait();
  });
  return (
    <form onSubmit={onSubmit} noValidate className="mt-4 space-y-4">
      {sent && <Notice tone="berhasil">{email ? 'Email sudah dikirim ulang.' : 'Kalau emailmu belum terverifikasi, tautan baru sudah dikirim.'}</Notice>}
      {message && <Notice tone="galat">{message}</Notice>}
      {email ? <p>Tidak ada di kotak masuk? Periksa folder spam.</p> : <Field label="Email" name="email" type="email" autoComplete="email" error={fields.email} />}
      <Button type="submit" variant={email ? 'kedua' : 'utama'} disabled={pending || left > 0} className="w-full">
        {left > 0 ? `Kirim ulang dalam ${left} detik` : pending ? 'Sedang mengirim…' : label}
      </Button>
    </form>
  );
}
