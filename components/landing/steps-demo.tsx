'use client';

import { useState } from 'react';
import { StepsPlayer } from '@/components/question/steps-player';
import { Panel } from '@/components/ui/panel';
import { Segmented } from '@/components/ui/segmented';
import type { Solution } from '@/lib/types';

type Key = 'silogisme' | 'cerita' | 'deret';
const DEMOS: Record<Key, { question: string; solution: Solution }> = {
  silogisme: {
    question: 'Semua perawat adalah tenaga kesehatan. Semua tenaga kesehatan wajib punya surat registrasi. Apa simpulannya?',
    solution: {
      visual: { type: 'sets', sets: [{ text: 'Wajib punya surat registrasi', at: 2 }, { text: 'Tenaga kesehatan', at: 1 }, { text: 'Perawat', at: 1 }] },
      steps: [
        { title: 'Gambar kelompok yang lebih kecil di dalam yang lebih besar.', detail: 'Semua perawat ada di dalam tenaga kesehatan.' },
        { title: 'Tambahkan kalimat kedua.', detail: 'Semua tenaga kesehatan ada di dalam kelompok yang wajib punya surat registrasi.' },
        { title: 'Baca dari yang paling dalam ke paling luar.', detail: 'Semua perawat wajib punya surat registrasi.' },
      ],
    },
  },
  cerita: {
    question: 'Harga tas Rp240.000 dan mendapat diskon 25%. Berapa yang harus dibayar?',
    solution: {
      visual: { type: 'lines', lines: [{ text: '100% − 25% = 75%', at: 1, note: 'yang dibayar' }, { text: '75% = ¾', at: 2 }, { text: '¾ × 240.000 = 180.000', at: 3 }] },
      steps: [
        { title: 'Hitung bagian yang dibayar, bukan diskonnya.', detail: 'Diskon 25% berarti yang dibayar 75%.' },
        { title: 'Ubah persennya menjadi pecahan.', detail: '75% sama dengan tiga perempat.' },
        { title: 'Kalikan dengan harganya.', detail: '240.000 dibagi 4 adalah 60.000, lalu dikali 3. Hasilnya Rp180.000.' },
      ],
    },
  },
  deret: {
    question: 'Tentukan bilangan berikutnya: 1, 2, 5, 14, 41, …',
    solution: {
      visual: { type: 'sequence', terms: ['1', '2', '5', '14', '41'], answer: '122', answerAt: 3, rows: [{ from: 0, span: 1, labels: [{ text: '+1', at: 1 }, { text: '+3', at: 1 }, { text: '+9', at: 1 }, { text: '+27', at: 1 }, { text: '+81', at: 2 }] }] },
      steps: [
        { title: 'Cari selisih tiap angka.', detail: 'Selisihnya 1, 3, 9, lalu 27.' },
        { title: 'Lihat pola selisihnya.', detail: 'Selalu dikali 3, jadi selisih berikutnya 81.' },
        { title: 'Tambahkan ke angka terakhir.', detail: '41 + 81 = 122.' },
      ],
    },
  },
};

export function StepsDemo() {
  const [key, setKey] = useState<Key>('silogisme');
  const { question, solution } = DEMOS[key];
  return (
    <Panel aria-label="Contoh pembahasan" className="lg:p-8">
      <Segmented full label="Contoh soal" value={key} onChange={setKey} options={[['silogisme', 'Silogisme'], ['cerita', 'Cerita'], ['deret', 'Deret']]} />
      <p className="mt-5 mb-4 min-h-14 text-soal">{question}</p>
      <StepsPlayer key={key} {...solution} />
    </Panel>
  );
}
