'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { api } from '@/lib/api';
import { useSubmit } from '@/lib/use-submit';
import { Button, type ButtonVariant } from './ui/button';
import { Notice } from './ui/notice';

export function StartPractice({ code, variant, children }: { code: string; variant?: ButtonVariant; children: string }) {
  const router = useRouter();
  const [moving, move] = useTransition();
  const { onSubmit, pending, message } = useSubmit(async () => {
    const { id } = await api<{ id: string }>('POST', '/practices', { category: code });
    move(() => router.push(`/latihan/${id}`));
  });
  return (
    <form onSubmit={onSubmit} className="max-lg:w-full">
      <Button type="submit" variant={variant} loading={pending || moving} className="max-lg:w-full">{pending || moving ? 'Sedang menyusun soal…' : children}</Button>
      {message && <div className="mt-3"><Notice tone="galat">{message}</Notice></div>}
    </form>
  );
}
