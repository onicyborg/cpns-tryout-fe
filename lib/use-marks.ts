'use client';

import { useState } from 'react';
import { readMarks, writeMarks } from './exam-queue';

/** Nomor soal yang ditandai ragu-ragu, urut. Hanya disimpan di perangkat ini dan tidak memengaruhi nilai. */
export function useMarks(id: string) {
  const [marks, setMarks] = useState<number[]>(() => readMarks(id));
  const set = (next: number[]) => {
    setMarks(next);
    writeMarks(id, next);
  };
  return {
    marks,
    toggle: (n: number) => set(marks.includes(n) ? marks.filter((m) => m !== n) : [...marks, n].sort((a, b) => a - b)),
    // Tampilan tetap, supaya layar tidak berubah selagi berpindah ke Hasil.
    clear: () => writeMarks(id, []),
  };
}
