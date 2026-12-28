'use client';

import { Mail } from 'lucide-react';
import { BackToLogin, Badge, Heading } from '@/components/account';
import { ResendForm } from '@/components/resend-form';
import { readPendingEmail } from '@/lib/pending-email';
import { useClientValue } from '@/lib/use-client-value';

export function CheckEmail() {
  const email = useClientValue(readPendingEmail);
  if (email === undefined) return null;
  return (
    <>
      <Badge icon={Mail} tone="indigo" />
      <Heading title="Cek emailmu">
        Kami mengirim tautan verifikasi ke <span className="[overflow-wrap:anywhere]">{email ?? 'emailmu'}</span>. Tautannya berlaku 60 menit.
      </Heading>
      <ResendForm email={email ?? undefined} label="Kirim ulang" />
      <BackToLogin />
    </>
  );
}
