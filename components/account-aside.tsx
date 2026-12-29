import { Bubbles } from './bubbles';

const TERMS = [2, 5, 10, 17, 26, 37];

/** Ubin deret yang membalik satu per satu di sisi halaman akun. */
export const AccountAside = () => (
  <div className="relative max-w-[480px]">
    <div aria-hidden className="mb-8 flex gap-3">
      {TERMS.map((n, i) => (
        <span key={n} style={{ animationDelay: `${200 + i * 120}ms` }} className={`grid h-16 max-w-16 grow animate-balik place-items-center rounded-[14px] text-sedang ${i === TERMS.length - 1 ? 'bg-putih text-malam' : 'border border-malam-garis bg-malam-terang'}`}>{n}</span>
      ))}
    </div>
    <p className="text-besar text-balance">Cepat, tepat, paham caranya.</p>
    <p className="mt-5 text-malam-abu">Latihan SKD CPNS dengan soal, waktu, dan layar yang mirip ujian. Setiap soal punya pembahasan dan cara cepatnya.</p>
    <p className="mt-3 text-kecil text-malam-abu">Web latihan, bukan situs BKN.</p>
  </div>
);
export const AsideBubbles = () => <Bubbles count={200} filled={[2, 9, 14, 21, 25, 38]} className="absolute inset-x-0 bottom-0 h-1/4 mask-t-from-40% overflow-hidden p-6" />;
