import type { Letter } from './types';

/** Jawaban yang disimpan pemakai tetapi belum diterima server, per tryout. */
export type Queue = Record<number, Letter>;
const PREFIX = 'jitu:antrean:';
const MARKS = 'jitu:ragu:';

export function readQueue(id: string): Queue {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + id) ?? '{}') as Queue;
  } catch {
    return {};
  }
}

export function writeQueue(id: string, queue: Queue) {
  try {
    if (Object.keys(queue).length) localStorage.setItem(PREFIX + id, JSON.stringify(queue));
    else localStorage.removeItem(PREFIX + id);
  } catch {
    // Penyimpanan penuh atau diblokir: antrean tetap ada di memori selama halaman terbuka.
  }
}

export function readMarks(id: string): number[] {
  try {
    return JSON.parse(localStorage.getItem(MARKS + id) ?? '[]') as number[];
  } catch {
    return [];
  }
}

export function writeMarks(id: string, marks: number[]) {
  try {
    if (marks.length) localStorage.setItem(MARKS + id, JSON.stringify(marks));
    else localStorage.removeItem(MARKS + id);
  } catch {
    // Sama seperti antrean: tanda tetap ada selama halaman terbuka.
  }
}

export function clearQueues() {
  for (const key of Object.keys(localStorage)) if (key.startsWith(PREFIX) || key.startsWith(MARKS)) localStorage.removeItem(key);
}
