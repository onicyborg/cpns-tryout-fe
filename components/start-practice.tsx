'use client';

import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useSubmit } from '@/lib/use-submit';
import { Button } from './ui/button';
import { Notice } from './ui/notice';

export function StartPractice({ code, children }: { code: string; children: string }) {
  const router = useRouter();
  const { onSubmit, pending, message } = useSubmit(async () => {
    const { id } = await api<{ id: string }>('POST', '/practices', { category: code });
    router.push(`/latihan/${id}`);
  });
  return (
    <form onSubmit={onSubmit} className="max-lg:w-full">
      <Button type="submit" disabled={pending} className="max-lg:w-full">{pending ? 'Sedang menyusun soal…' : children}</Button>
      {message && <div className="mt-3"><Notice tone="galat">{message}</Notice></div>}
    </form>
  );
}
