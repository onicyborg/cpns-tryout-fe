'use client';

import { ServerCrash } from 'lucide-react';
import { StatusPage } from '@/components/status-page';
import { Button } from '@/components/ui/button';

export default function ErrorPage() {
  return (
    <StatusPage icon={ServerCrash} tone="merah" title="Server sedang bermasalah" text="Jawaban yang sudah tersimpan tetap aman. Tunggu sebentar, lalu coba lagi.">
      <Button onClick={() => window.location.reload()}>Coba lagi</Button>
    </StatusPage>
  );
}
