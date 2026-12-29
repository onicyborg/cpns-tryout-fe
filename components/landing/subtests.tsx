'use client';

import { useState } from 'react';
import { CountUp } from '@/components/motion/count-up';
import { SUBTESTS } from '@/lib/format';
import type { Subtest } from '@/lib/types';

// Angka mengikuti KepmenPANRB 674/2026. Sesuaikan bersama blueprint di repo backend.
const DATA: Record<Subtest, { questions: number; minutes: number; threshold: number; about: string; topics: string[] }> = {
  TWK: { questions: 30, minutes: 27, threshold: 65, about: 'Sejarah, dasar negara, sikap kebangsaan, dan bahasa.', topics: ['Nasionalisme', 'Integritas', 'Bela Negara', 'Empat Konsensus Kebangsaan', 'Bahasa Indonesia'] },
  TIU: { questions: 35, minutes: 32, threshold: 80, about: 'Logika, hitungan, dan gambar. Tiap soalnya punya langkah beranimasi.', topics: ['Silogisme', 'Penalaran Induktif', 'Analitis', 'Berhitung', 'Deret Angka', 'Perbandingan Kuantitatif', 'Soal Cerita', 'Figural Serial', 'Figural Analogi', 'Figural Penalaran Matriks'] },
  TKP: { questions: 45, minutes: 41, threshold: 166, about: 'Sikap di tempat kerja. Semua pilihan bernilai, dari 1 sampai 5 poin.', topics: ['Pelayanan Publik', 'Jejaring Kerja', 'Sosial Budaya', 'Adaptasi TIK', 'Profesionalisme', 'Anti Radikalisme'] },
};
const ORDER = ['TWK', 'TIU', 'TKP'] as const;

/** Batang 110 soal yang dibagi sesuai porsinya. Menekan satu bagian membuka isinya. */
export function Subtests() {
  const [active, setActive] = useState<Subtest>('TIU');
  const { questions, minutes, threshold, about, topics } = DATA[active];
  return (
    <div>
      <div role="group" aria-label="Pilih subtes" className="flex gap-1.5 sm:gap-2">
        {ORDER.map((id) => {
          const on = id === active;
          return (
            <button key={id} type="button" aria-pressed={on} onClick={() => setActive(id)} style={{ flexGrow: DATA[id].questions }} className={`flex h-24 basis-0 flex-col justify-between rounded-[14px] p-3 text-left transition-colors duration-300 sm:h-32 sm:rounded-panel sm:p-5 ${on ? 'bg-indigo-kuat text-putih' : 'bg-malam-terang text-malam-abu hover:bg-malam-garis hover:text-putih'}`}>
              <span className="text-sedang sm:text-angka">{id}</span>
              <span className="text-kecil font-semibold sm:text-isi">{DATA[id].questions} soal</span>
            </button>
          );
        })}
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <h3 className="text-sedang">{SUBTESTS[active]}</h3>
          <p className="mt-2 max-w-[46ch] text-malam-abu">{about}</p>
          <dl className="mt-6 flex gap-8 sm:gap-12">
            {([['Soal', questions], ['Menit*', minutes], ['Ambang batas', threshold]] as const).map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse"><dt className="text-kecil text-malam-abu">{label}</dt><dd className="text-besar"><CountUp value={value} /></dd></div>
            ))}
          </dl>
        </div>
        <ul key={active} className="flex min-h-44 flex-wrap content-start gap-2.5">
          {topics.map((topic, i) => <li key={topic} className="animate-muncul rounded-tombol border border-malam-garis px-3.5 py-2 font-medium" style={{ animationDelay: `${i * 35}ms` }}>{topic}</li>)}
        </ul>
      </div>
    </div>
  );
}
