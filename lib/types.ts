export type Subtest = 'TWK' | 'TIU' | 'TKP';
export type Mode = 'FULL' | Subtest;
export type Letter = 'A' | 'B' | 'C' | 'D' | 'E';
export const LETTERS: Letter[] = ['A', 'B', 'C', 'D', 'E'];

type ImageRef = { hash: string };
export type QuestionContent = {
  body: string;
  options: Record<Letter, string>;
  images: { body: ImageRef[]; options: Partial<Record<Letter, ImageRef>> };
};
export type Category = { code: string; name: string; subtest: Subtest };

type Timed = { text: string; at: number };
/** `box` adalah bagian gambar yang ditampilkan (x, y, lebar, tinggi) dari gambar berukuran `size`. */
export type CellImage = { hash: string; size: [number, number]; box: [number, number, number, number] };
type Cell = Timed & { mark?: number; image?: CellImage };
export type Visual =
  | { type: 'sequence'; terms: string[]; answer: string | string[]; answerAt: number; rows: { from: number; span: number; every?: number; labels: Timed[] }[] }
  | { type: 'lines'; lines: (Timed & { note?: string })[] }
  | { type: 'table'; head: string[]; rows: Cell[][] }
  | { type: 'chain'; nodes: Timed[] }
  | { type: 'sets'; sets: Timed[] }
  | { type: 'figures'; columns: number; cells: { shape: 'arrow' | 'triangle' | 'square' | 'circle' | 'dots'; turn: number; count: number; filled: boolean; at: number; answer: boolean }[] };
export type Solution = { visual: Visual; steps: { title: string; detail?: string }[] };

export type Example = {
  body: string;
  options?: Record<Letter, string>;
  answer?: Letter;
  weights?: Record<Letter, number>;
  explanation?: string;
  solution?: Solution;
};
/** Satu pokok bahasan materi. Tiap soal menunjuk tepat satu topik. */
export type Topic = { id: string; group: string; title: string; body: string; tip: string };
export type Material = { summary: string; tips: { when: string; do: string; example?: string }[]; examples: Example[]; explanation: string; traps: string[]; topics?: Topic[] };

export type Review = QuestionContent & {
  code: string;
  category: Category;
  topic: Topic | null;
  revised: boolean;
  answerKey: Letter | null;
  weights: Record<Letter, number> | null;
  explanation: string;
  quickTip: string | null;
  trap: string | null;
  steps: Solution | null;
  source: { name: string; url: string | null };
  license: string | null;
};

export type SubtestScore = { subtest: Subtest; points: number; max: number; threshold: number; passed: boolean };
export type Scores = { points: number; max: number; passed: boolean; subtests: SubtestScore[] };
export type Weak = Category & { questions: number; points: number };
export type ActiveTryout = { id: string; mode: Mode; endsAt: string; questions: number; answered: number };
export type TryoutOptions = {
  examStartsOn: string;
  minutes: number;
  subtests: { id: Subtest; questions: number; minutes: number; threshold: number }[];
  active: ActiveTryout | null;
};
export type TryoutRow = { id: string; mode: Mode; finishedAt: string; scores: Scores };
export type Home = TryoutOptions & { recent: TryoutRow[]; weakest: Weak[] };

export type Exam = {
  id: string;
  mode: Mode;
  startedAt: string;
  endsAt: string;
  questions: (QuestionContent & { position: number; answer: Letter | null; subtest: Subtest; category: string })[];
};
export type Result = {
  id: string;
  mode: Mode;
  startedAt: string;
  finishedAt: string;
  finishReason: 'SUBMITTED' | 'TIME_UP';
  scores: Scores;
  weakest: Weak[];
  questions: { position: number; answer: Letter | null; points: number; subtest: Subtest }[];
};
export type PracticeScores = { points: number; max: number; correct: number; questions: number };
export type Practice = {
  id: string;
  status: 'ACTIVE' | 'FINISHED';
  category: Category;
  scores: PracticeScores | null;
  questions: (QuestionContent & { position: number; answer: Letter | null; points: number | null; review: Review | null })[];
};
export type PracticeRow = { id: string; status: 'ACTIVE' | 'FINISHED'; startedAt: string; scores: PracticeScores | null; category: { name: string; subtest: Subtest }; questions: number; answered: number };
export type Page<T> = { total: number; items: T[] };

/** Belum bernilai penuh: salah, kosong, atau TKP di bawah 5 poin. */
export const needsReview = ({ points }: { points: number }) => points < 5;
