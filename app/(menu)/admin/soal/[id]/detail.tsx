'use client';

import { useState } from 'react';
import useSWR from 'swr';
import { Breadcrumb } from '@/components/breadcrumb';
import { Loaded } from '@/components/loaded';
import { ReviewView } from '@/components/question/review';
import { ReviewSkeleton } from '@/components/question/review-skeleton';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Field } from '@/components/ui/field';
import { Notice } from '@/components/ui/notice';
import { Tag } from '@/components/ui/panel';
import { api } from '@/lib/api';
import type { Review } from '@/lib/types';
import { useSubmit } from '@/lib/use-submit';

type Detail = Review & { id: string; disabledAt: string | null; disabledReason: string | null };

export function QuestionDetail({ id }: { id: string }) {
  const swr = useSWR<Detail>(`/admin/questions/${id}`);
  const [asking, setAsking] = useState(false);
  const toggle = useSubmit(async ({ reason }) => {
    await api('PATCH', `/admin/questions/${id}`, reason === undefined ? { disabled: false } : { disabled: true, reason });
    await swr.mutate();
    setAsking(false);
  });
  return (
    <>
      <Breadcrumb trail={[['/admin/soal', 'Soal']]} current={swr.data?.code ?? ''} />
      <Loaded swr={swr} skeleton={<ReviewSkeleton />}>
        {(question) => (
          <ReviewView
            review={question}
            answer={null}
            label={`${question.code}, ${question.category.subtest} ${question.category.name}`}
            tag={<Tag tone={question.disabledAt ? 'merah' : 'hijau'}>{question.disabledAt ? 'Dimatikan' : 'Dipakai'}</Tag>}
            below={
              <div className="space-y-3">
                <p className="text-kecil text-abu">Isi soal tidak bisa diubah di sini. Perbaiki di bank soal, lalu impor ulang.</p>
                {question.disabledAt ? (
                  <form onSubmit={toggle.onSubmit} className="space-y-3">
                    <p>Alasan dimatikan: {question.disabledReason}</p>
                    {toggle.message && <Notice tone="galat">{toggle.message}</Notice>}
                    <Button type="submit" disabled={toggle.pending}>Pakai lagi soal ini</Button>
                  </form>
                ) : <Button variant="bahaya" onClick={() => setAsking(true)}>Matikan soal ini</Button>}
              </div>
            }
          />
        )}
      </Loaded>
      <Dialog title="Matikan soal ini?" open={asking} onClose={() => setAsking(false)}>
        <form onSubmit={toggle.onSubmit} className="space-y-4">
          <p>Soal tidak keluar lagi di tryout dan latihan baru. Hasil lama tidak berubah.</p>
          <Field label="Alasan" name="reason" maxLength={300} autoComplete="off" error={toggle.fields.reason} hint="Misalnya: kunci diragukan." />
          {toggle.message && <Notice tone="galat">{toggle.message}</Notice>}
          <div className="flex flex-wrap justify-end gap-3 max-sm:flex-col-reverse"><Button variant="kedua" onClick={() => setAsking(false)}>Batal</Button><Button type="submit" variant="bahaya" disabled={toggle.pending}>Matikan soal</Button></div>
        </form>
      </Dialog>
    </>
  );
}
