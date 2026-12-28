'use client';

import { useState } from 'react';
import { Options } from '@/components/question/question';
import { StepsPlayer } from '@/components/question/steps-player';
import { QuickTip } from '@/components/question/quick-tip';
import { Button } from '@/components/ui/button';
import { Panel } from '@/components/ui/panel';
import type { Letter, Solution } from '@/lib/types';

const question = {
  body: 'Tentukan bilangan berikutnya: 3, 4, 6, 10, 18, …',
  options: { A: '26', B: '30', C: '32', D: '34', E: '36' },
  images: { body: [], options: {} },
};
const KEY: Letter = 'D';
const solution: Solution = {
  visual: {
    type: 'sequence',
    terms: ['3', '4', '6', '10', '18'],
    answer: '34',
    answerAt: 3,
    rows: [{ from: 0, span: 1, labels: [{ text: '+1', at: 1 }, { text: '+2', at: 1 }, { text: '+4', at: 1 }, { text: '+8', at: 1 }, { text: '+16', at: 2 }] }],
  },
  steps: [
    { title: 'Cari selisih tiap angka.', detail: 'Selisihnya 1, 2, 4, lalu 8.' },
    { title: 'Lihat pola selisihnya.', detail: 'Selalu dikali 2, jadi selisih berikutnya 16.' },
    { title: 'Tambahkan ke angka terakhir.', detail: '18 + 16 = 34, jadi jawabannya D.' },
  ],
};

/** Satu soal sungguhan dengan komponen yang sama seperti di dalam aplikasi. */
export function Demo() {
  const [choice, setChoice] = useState<Letter | null>(null);
  const [checked, setChecked] = useState(false);
  return (
    <div className="space-y-4">
      <Panel aria-label="Contoh soal">
        <p className="mb-3 text-kecil text-abu">Contoh soal TIU, Deret Angka</p>
        <p className="mb-4 text-soal">{question.body}</p>
        {checked ? (
          <div className="space-y-5">
            <p role="status" className="font-semibold">{choice === KEY ? 'Benar, jawabannya 34.' : `Belum tepat. Kamu memilih ${question.options[choice!]}, jawabannya 34.`}</p>
            <StepsPlayer {...solution} />
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setChecked(true); }} className="space-y-4">
            <Options {...question} name="contoh" value={choice} onChange={setChoice} />
            <Button type="submit" disabled={!choice} className="w-full">Periksa jawaban</Button>
          </form>
        )}
      </Panel>
      {checked && (
        <>
          <QuickTip><p>Tiap angka sama dengan angka sebelumnya dikali 2, lalu dikurangi 2. Jadi 18 × 2 − 2 = 34.</p></QuickTip>
          <Button variant="teks" onClick={() => { setChecked(false); setChoice(null); }}>Coba jawab lagi</Button>
        </>
      )}
    </div>
  );
}
