import { BookOpen, ChartNoAxesColumn, Repeat2, Timer, type LucideIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Bubbles } from '@/components/bubbles';
import { AccountLinks } from '@/components/landing/account-links';
import { MiniExam } from '@/components/landing/mini-exam';
import { Race } from '@/components/landing/race';
import { ScoreLab } from '@/components/landing/score-lab';
import { Stage } from '@/components/landing/stage';
import { StepsDemo } from '@/components/landing/steps-demo';
import { Subtests } from '@/components/landing/subtests';
import { Logo } from '@/components/logo';
import { Reveal } from '@/components/motion/reveal';
import { Fold } from '@/components/question/fold';
import { SectionNav } from '@/components/section-nav';
import { ThemeToggle } from '@/components/theme-toggle';
import { buttonClass } from '@/components/ui/button';

export const metadata: Metadata = {
  title: { absolute: 'Jitu, latihan SKD CPNS' },
  description: 'Simulasi SKD 110 soal dalam 100 menit, dengan langkah pengerjaan dan cara cepatnya.',
};

const wrap = 'mx-auto max-w-[1200px] px-4 sm:px-8';
const heading = 'text-besar text-balance max-sm:text-[32px] max-sm:leading-10';
const NAV = [['simulasi', 'Simulasi'], ['cara-cepat', 'Cara cepat'], ['nilai', 'Nilai'], ['tanya', 'Tanya jawab']] as const;
const NAV_IDS = NAV.map(([id]) => id);

const LOOP: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Timer, title: 'Simulasi', text: 'Kerjakan 110 soal dalam 100 menit, atau satu subtes saja.' },
  { icon: ChartNoAxesColumn, title: 'Lihat nilainya', text: 'Tiga kategori terlemahmu langsung ditunjukkan.' },
  { icon: BookOpen, title: 'Pelajari caranya', text: 'Baca cara cepat dan contohnya di materi kategori itu.' },
  { icon: Repeat2, title: 'Latih 10 soal', text: 'Pembahasan muncul setelah tiap jawaban. Lalu simulasi lagi.' },
];

const FAQ = [
  ['Apakah ini situs resmi BKN?', 'Bukan. Jitu adalah web latihan, bukan situs BKN atau instansi pemerintah. Pendaftaran dan pengumuman CPNS tetap lewat situs resmi.'],
  ['Apakah soalnya bocoran ujian?', 'Bukan. Soalnya soal latihan yang dikumpulkan dari sumber di internet dan disusun menurut kisi-kisi. Soal ujian yang sebenarnya pasti berbeda.'],
  ['Kunci jawabannya bisa dipercaya?', 'Kunci TWK dan TIU sudah diperiksa ulang, dan soal yang diragukan tidak dipakai. Nilai pilihan TKP adalah perkiraan penyusun, karena kunci resminya tidak pernah dibuka.'],
  ['Kalau internet putus di tengah simulasi?', 'Jawaban yang kamu simpan ditahan di perangkatmu, lalu dikirim begitu tersambung lagi. Waktunya tetap berjalan, sama seperti ujian.'],
  ['Kenapa harus punya kode undangan?', 'Jitu masih dipakai di lingkaran kecil dulu supaya servernya lancar dan masukan bisa langsung ditindaklanjuti.'],
] as const;

export default function LandingPage() {
  return (
    <div className="overflow-x-clip" id="atas">
      <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-30 focus:rounded-tombol focus:bg-kartu focus:p-3">Langsung ke isi</a>
      {/* Garis di bawah kepala halaman memanjang mengikuti guliran. */}
      <header className="baca sticky top-0 z-20 border-b border-garis bg-latar after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-indigo">
        <div className={`${wrap} flex min-h-17 items-center justify-between gap-4`}>
          <a href="#atas" className="rounded-tombol" aria-label="Jitu, ke atas halaman"><Logo /></a>
          <SectionNav ids={NAV_IDS} sections={NAV} label="Bagian halaman" look="teks" className="max-lg:hidden" />
          <nav aria-label="Akun" className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <AccountLinks />
          </nav>
        </div>
      </header>

      <main id="isi">
        <section className={`${wrap} pt-9 pb-20 lg:pt-12 lg:pb-28`}>
          <div className="susun">
            <h1 className="text-layar tracking-[-0.03em] text-balance max-lg:text-[56px] max-lg:leading-[60px] max-sm:text-[38px] max-sm:leading-[43px]">Latihan SKD yang menunjukkan cara menjawabnya.</h1>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
              <p className="max-w-[52ch] text-soal">Simulasi 110 soal dalam 100 menit, dengan langkah tiap soal dan cara cepatnya.</p>
              <Link href="/daftar" className={buttonClass('utama', 'min-h-13 px-6 max-sm:w-full masuk:hidden')}>Daftar dengan kode undangan</Link>
              <Link href="/beranda" prefetch={false} className={buttonClass('utama', 'min-h-13 px-6 max-sm:w-full not-masuk:hidden')}>Lanjutkan latihanmu</Link>
            </div>
          </div>
          <div className="mt-8 lg:mt-9"><Stage /></div>
        </section>

        <section id="simulasi" className="scroll-mt-16 border-t border-garis bg-kartu py-20 lg:py-28">
          <div className={wrap}>
            <Reveal className="grid gap-4 lg:grid-cols-2 lg:gap-16">
              <h2 className={heading}>Biasakan dulu dengan layarnya</h2>
              <p className="max-w-[56ch] lg:pt-2">Tata letaknya mirip CAT: nomor merah belum dijawab, nomor hijau sudah. Jawaban baru dihitung setelah kamu tekan simpan. Lima soal di bawah ini bisa langsung kamu kerjakan.</p>
            </Reveal>
            <div className="mx-auto mt-10 max-w-[1000px] lg:mt-14"><MiniExam /></div>
          </div>
        </section>

        <section className={`${wrap} grid grid-cols-1 items-start gap-10 py-20 lg:grid-cols-[5fr_6fr] lg:gap-16 lg:py-28`}>
          <Reveal className="lg:sticky lg:top-28">
            <h2 className={heading}>Pembahasannya berjalan langkah demi langkah</h2>
            <p className="mt-5 max-w-[48ch]">Setiap soal TIU digambar dan dijelaskan bertahap, mengikuti kecepatan membaca. Kamu bisa menjeda atau mengulangnya kapan saja.</p>
          </Reveal>
          <Reveal delay={120}><StepsDemo /></Reveal>
        </section>

        <section id="cara-cepat" className="scroll-mt-16 border-y border-garis bg-kartu py-20 lg:py-28">
          <div className={wrap}>
            <Reveal><h2 className={`${heading} max-w-[18ch]`}>Soal yang sama, separuh langkahnya</h2></Reveal>
            <div className="mt-8"><Race /></div>
          </div>
        </section>

        <section className="bg-malam py-20 text-putih lg:py-28">
          <div className={wrap}>
            <Reveal className="mb-10 grid gap-4 lg:grid-cols-2 lg:gap-16">
              <h2 className={heading}><span className="sm:whitespace-nowrap">110 soal, 100 menit,</span> tiga subtes</h2>
              <p className="max-w-[56ch] text-malam-abu lg:pt-2">Susunan soalmu berbeda dari orang lain, dan soal yang belum pernah kamu dapat didahulukan. Tekan satu subtes untuk melihat isinya.</p>
            </Reveal>
            <Subtests />
            <p className="mt-10 text-kecil text-malam-abu">*Waktu kalau subtes dikerjakan sendiri. Jumlah soal dan ambang batas mengikuti KepmenPANRB 674/2026.</p>
          </div>
        </section>

        <section id="nilai" className={`${wrap} grid scroll-mt-16 grid-cols-1 items-center gap-10 py-20 lg:grid-cols-[6fr_5fr] lg:gap-16 lg:py-28`}>
          <Reveal className="max-lg:order-last"><ScoreLab /></Reveal>
          <Reveal delay={120}>
            <h2 className={heading}>Nilai total tinggi belum tentu lewat</h2>
            <p className="mt-5 max-w-[48ch]">Tiap subtes punya ambang batasnya sendiri. Geser nilainya, dan lihat berapa soal lagi yang harus benar. Halaman hasilmu nanti menghitungnya dengan cara yang sama.</p>
          </Reveal>
        </section>

        <section className="border-t border-garis bg-kartu py-20 lg:py-28">
          <div className={wrap}>
            <Reveal><h2 className={`${heading} max-w-[20ch]`}>Latihannya mengikuti kelemahanmu</h2></Reveal>
            <Reveal className="mt-12">
              <ol className="grid gap-x-8 lg:grid-cols-4">
                {LOOP.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} className="group relative flex gap-5 pb-10 last:pb-0 lg:block lg:pb-0">
                    {i < LOOP.length - 1 && <span aria-hidden className="absolute top-14 bottom-0 left-7 w-0.5 bg-garis lg:top-7 lg:right-[-32px] lg:bottom-auto lg:left-14 lg:h-0.5 lg:w-auto" />}
                    <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-indigo-kuat text-putih transition-transform duration-300 ease-datang group-hover:scale-110"><Icon aria-hidden size={24} strokeWidth={1.75} /></span>
                    <div className="lg:mt-6"><h3 className="text-sedang">{title}</h3><p className="mt-1.5 max-w-[34ch] text-abu">{text}</p></div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section id="tanya" className="scroll-mt-16 border-t border-garis py-20 lg:py-28">
          <div className={`${wrap} grid gap-8 lg:grid-cols-[4fr_7fr] lg:gap-16`}>
            <Reveal><h2 className={heading}>Yang sering ditanyakan</h2></Reveal>
            <Reveal delay={120} className="space-y-3">{FAQ.map(([q, a]) => <Fold key={q} title={q}><p className="max-w-[64ch]">{a}</p></Fold>)}</Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden bg-malam text-putih">
          <Bubbles count={240} filled={[3, 6, 12, 19, 20, 27, 33, 36, 44]} className="absolute inset-y-0 right-0 w-1/2 mask-l-from-30% p-6 max-lg:hidden" />
          <div className={`${wrap} pointer-events-none relative py-20 lg:py-28`}>
            <Reveal className="pointer-events-auto max-w-[560px]">
              <div className="masuk:hidden">
              <h2 className={heading}>Sudah pegang kode undangan?</h2>
              <p className="mt-4 text-malam-abu">Siapkan juga emailmu, karena akunnya diverifikasi lewat email.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/daftar" className={buttonClass('putih', 'min-h-13 px-6')}>Buat akun</Link>
                <Link href="/masuk" className={buttonClass('malam', 'min-h-13 px-6')}>Sudah punya akun</Link>
              </div>
              </div>
              <div className="not-masuk:hidden">
                <h2 className={heading}>Siap latihan lagi?</h2>
                <p className="mt-4 text-malam-abu">Mulai simulasi baru, atau pelajari dulu cara cepatnya.</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/tryout" prefetch={false} className={buttonClass('putih', 'min-h-13 px-6')}>Pilih tryout</Link>
                  <Link href="/materi" prefetch={false} className={buttonClass('malam', 'min-h-13 px-6')}>Buka Materi</Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className={`${wrap} flex flex-col items-center gap-2 py-8 text-center text-kecil text-abu`}>
        <p className="text-balance">Jitu adalah web latihan, bukan situs BKN atau instansi pemerintah.</p>
        <nav aria-label="Bagian halaman di kaki" className="flex flex-wrap justify-center">
          {[...NAV, ['atas', 'Ke atas']].map(([id, label]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center rounded-tombol px-2 font-semibold hover:text-indigo">{label}</a>)}
        </nav>
      </footer>
    </div>
  );
}
