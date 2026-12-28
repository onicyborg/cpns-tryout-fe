import Link from 'next/link';
import { Logo } from '@/components/logo';

const TERMS = [2, 5, 10, 17, 26, 37];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-putih lg:flex-row">
      <aside className="hidden w-5/12 max-w-[600px] flex-col justify-between bg-tinta p-16 pt-14 text-putih lg:flex">
        <Link href="/" aria-label="Jitu, halaman depan" className="w-fit rounded-tombol focus-visible:outline-putih"><Logo height={40} white /></Link>
        <div className="max-w-[472px]">
          <div aria-hidden className="mb-6 flex gap-3">
            {TERMS.map((n, i) => (
              <span key={n} className={`grid h-14 max-w-15 grow place-items-center rounded-tombol border font-bold ${i === TERMS.length - 1 ? 'border-putih bg-putih text-tinta' : 'border-abu'}`}>{n}</span>
            ))}
          </div>
          <p className="text-[36px] leading-[46px] font-bold text-balance">Cepat, tepat, paham caranya.</p>
          <p className="mt-6">Latihan SKD CPNS dengan soal, waktu, dan layar yang mirip ujian. Setiap soal punya pembahasan dan cara cepatnya.</p>
        </div>
        <p className="text-kecil">Web latihan, bukan situs BKN</p>
      </aside>
      <div className="flex grow flex-col px-4 py-6 lg:py-12">
        <div className="lg:hidden"><Link href="/" aria-label="Jitu, halaman depan" className="inline-flex min-h-11 items-center rounded-tombol"><Logo height={30} /></Link></div>
        <main className="mx-auto w-full max-w-[420px] py-6 lg:my-auto">{children}</main>
        <p className="mt-auto text-center text-kecil text-abu lg:hidden">Web latihan, bukan situs BKN</p>
      </div>
    </div>
  );
}
