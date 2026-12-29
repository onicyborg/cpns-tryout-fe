import type { Mode, Scores, Subtest, SubtestScore, Weak } from './types';

export const MODES: Record<Mode, string> = { FULL: 'Simulasi penuh', TWK: 'TWK saja', TIU: 'TIU saja', TKP: 'TKP saja' };
export const SUBTESTS: Record<Subtest, string> = { TWK: 'Tes Wawasan Kebangsaan', TIU: 'Tes Intelegensia Umum', TKP: 'Tes Karakteristik Pribadi' };

/** Server mengirim UTC. Tanpa `timeZone`, browser memakai zona perangkat pemakai. */
const formatter = (options: Intl.DateTimeFormatOptions) => {
  const format = new Intl.DateTimeFormat('id-ID', options);
  return (iso: string) => format.format(new Date(iso));
};
export const formatDate = formatter({ day: 'numeric', month: 'long', year: 'numeric' });
export const formatDay = formatter({ day: 'numeric', month: 'long' });
const formatTime = formatter({ hour: '2-digit', minute: '2-digit' });

const INDONESIA: Record<string, string> = {
  'Asia/Jakarta': 'WIB', 'Asia/Pontianak': 'WIB',
  'Asia/Makassar': 'WITA', 'Asia/Ujung_Pandang': 'WITA',
  'Asia/Jayapura': 'WIT',
};
/** Intl menulis "GMT+8" untuk WITA dan WIT, jadi zona Indonesia dinamai sendiri. Di luar Indonesia cukup jamnya. */
const zone = () => INDONESIA[Intl.DateTimeFormat().resolvedOptions().timeZone] ?? '';
export const formatDateTime = (iso: string) => `${formatDay(iso)}, ${formatTime(iso)} ${zone()}`.trim();
export const formatNumber = (n: number) => n.toLocaleString('id-ID');

export const minutesBetween = (from: string, to: string) => Math.max(1, Math.round((Date.parse(to) - Date.parse(from)) / 60_000));

export function formatClock(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60].map((n) => String(n).padStart(2, '0')).join('.');
}

/** Selisih hari kalender menurut tanggal di perangkat pemakai. */
export function daysUntil(date: string) {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  const now = new Date();
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86_400_000);
}

export function verdict({ subtests }: Scores) {
  const short = subtests.filter((s) => !s.passed);
  if (!short.length) return 'Lewat ambang';
  return short.length === 1 ? `${short[0]!.subtest} kurang ${short[0]!.threshold - short[0]!.points}` : `${short.length} subtes kurang`;
}

export const weakText = ({ subtest, questions, points }: Weak) =>
  subtest === 'TKP' ? `TKP, ${points} dari ${questions * 5} poin` : `${subtest}, ${points / 5} dari ${questions} benar`;

const list = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} dan ${names.at(-1)}` : names[0]);

/** Kalimat yang memberi tahu subtes mana yang sudah lewat dan berapa kurangnya. */
export function explainScores(subtests: SubtestScore[]) {
  const passed = subtests.filter((s) => s.passed).map((s) => s.subtest);
  const short = subtests.filter((s) => !s.passed).map(({ subtest, threshold, points }) => {
    const gap = threshold - points;
    return `${subtest} kurang ${gap} poin${subtest === 'TKP' ? '' : `, setara ${Math.ceil(gap / 5)} soal benar`}.`;
  });
  return [passed.length ? `${list(passed)} sudah lewat.` : '', ...short].join(' ').trim();
}
