import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Demo } from '@/components/landing/demo';
import { Logo } from '@/components/logo';
import { Fold } from '@/components/question/fold';
import { buttonClass } from '@/components/ui/button';
import result from '@/public/landing/hasil.webp';
import examPhone from '@/public/landing/ujian-hp.webp';
import exam from '@/public/landing/ujian.webp';

export const metadata: Metadata = {
  title: { absolute: 'Jitu, latihan SKD CPNS' },
  description: 'Simulasi SKD 110 soal dalam 100 menit, dengan langkah pengerjaan dan cara cepatnya.',
};

const wrap = 'mx-auto max-w-[1160px] px-4 sm:px-8';
const heading = 'text-[28px] leading-9 font-bold text-balance lg:text-[36px] lg:leading-[46px]';
const textLink = 'rounded-tombol font-semibold text-indigo underline underline-offset-4 hover:text-indigo-gelap';

// Angka mengikuti KepmenPANRB 674/2026. Sesuaikan bersama blueprint di repo backend.
const SUBTESTS = [
  { id: 'TWK', name: 'Tes Wawasan Kebangsaan', topics: 'Nasionalisme, integritas, bela negara, pilar negara, Bahasa Indonesia', questions: 30, minutes: 27, threshold: 65 },
  { id: 'TIU', name: 'Tes Intelegensia Umum', topics: 'Silogisme, analitis, berhitung, deret, soal cerita, figural', questions: 35, minutes: 32, threshold: 80 },
  { id: 'TKP', name: 'Tes Karakteristik Pribadi', topics: 'Pelayanan publik, jejaring kerja, sosial budaya, TIK, profesionalisme, anti radikalisme', questions: 45, minutes: 41, threshold: 166 },
];

const TIPS = [
  { when: '8% dari 50', do: 'Tukar angkanya: 50% dari 8. Jawabannya langsung kelihatan, 4.', topic: 'Berhitung' },
  { when: 'Semua A adalah B, sebagian C adalah A', do: 'Coret A yang muncul dua kali. Sisanya jawabannya: sebagian C adalah B.', topic: 'Silogisme' },
  { when: 'Dua pilihan TKP sama-sama baik', do: 'Ambil yang menyelesaikan masalahnya sekarang, bukan yang sekadar melapor atau menunggu.', topic: 'Pelayanan publik' },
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
    <div className="bg-putih">
      <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:bg-putih focus:p-3">Langsung ke isi</a>
      <header className={`${wrap} flex items-center justify-between py-4`}>
        <Logo />
        {/* Beranda mengarahkan sendiri ke halaman masuk kalau sesinya tidak ada. */}
        <nav aria-label="Akun" className="flex items-center gap-1 sm:gap-3">
          <Link href="/beranda" prefetch={false} className={buttonClass('teks')}>Masuk</Link>
          <Link href="/daftar" className={buttonClass('kedua')}>Daftar</Link>
        </nav>
      </header>

      <main id="isi">
        <section className={`${wrap} grid grid-cols-1 items-start gap-10 pt-8 pb-16 lg:grid-cols-[minmax(0,1fr)_480px] lg:gap-16 lg:pt-16 lg:pb-24`}>
          <div className="lg:sticky lg:top-16">
            <h1 className="text-[36px] leading-[44px] font-bold tracking-[-0.02em] text-balance lg:text-[56px] lg:leading-[64px]">Latihan SKD yang menunjukkan cara menjawabnya.</h1>
            <p className="mt-5 max-w-[46ch] text-[18px] leading-[30px]">Kerjakan simulasi dengan jumlah soal dan waktu yang sama seperti SKD CPNS. Setelah itu, lihat langkah tiap soal dan cara cepatnya.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/daftar" className={buttonClass('utama', 'min-h-12 px-6')}>Daftar dengan kode undangan</Link>
              <p className="text-abu">Sudah punya akun? <Link href="/beranda" prefetch={false} className={textLink}>Masuk</Link></p>
            </div>
          </div>
          <Demo />
        </section>

        <section className="overflow-hidden bg-latar py-16 lg:py-24">
          <div className={wrap}>
            <div className="grid gap-4 lg:grid-cols-2 lg:gap-16">
              <h2 className={heading}>Biasakan dulu dengan layarnya, supaya hari ujian tinggal mikir soal.</h2>
              <p className="max-w-[56ch] lg:pt-2">Tata letaknya dibuat mirip CAT: nomor merah belum dijawab, nomor hijau sudah. Jawaban baru dihitung setelah disimpan, dan waktu terus berjalan walaupun halamannya ditutup.</p>
            </div>
            <div className="mt-10 grid grid-cols-1 items-end gap-6 sm:grid-cols-[minmax(0,1fr)_170px] lg:mt-14 lg:grid-cols-[minmax(0,1fr)_236px] lg:gap-8">
              <Image src={exam} alt="Layar simulasi di laptop: soal di kiri, daftar nomor merah dan hijau di kanan, sisa waktu di atas" sizes="(min-width: 1160px) 830px, 80vw" className="w-full rounded-panel border border-garis max-sm:hidden" />
              <Image src={examPhone} alt="Layar simulasi yang sama di HP" sizes="300px" className="mx-auto w-[300px] rounded-panel border border-garis sm:w-full" />
            </div>
          </div>
        </section>

        <section className={`${wrap} py-16 lg:py-24`}>
          <h2 className={heading}>110 soal, 100 menit, tiga subtes</h2>
          <p className="mt-3 max-w-[62ch]">Kerjakan semuanya sekaligus, atau satu subtes saja kalau waktumu sempit. Setiap orang mendapat susunan soal yang berbeda.</p>
          <ul className="mt-8 border-t-2 border-tinta">
            {SUBTESTS.map((s) => (
              <li key={s.id} className="grid gap-x-8 gap-y-3 border-b border-garis py-6 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <h3 className="text-bagian">{s.id}, {s.name}</h3>
                  <p className="mt-1 max-w-[60ch] text-abu">{s.topics}</p>
                </div>
                <dl className="flex gap-8 tabular-nums">
                  {([['Soal', s.questions], ['Menit*', s.minutes], ['Ambang batas', s.threshold]] as const).map(([label, value]) => (
                    <div key={label} className="flex flex-col-reverse md:w-24"><dt className="text-kecil text-abu">{label}</dt><dd className="text-angka">{value}</dd></div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-kecil text-abu">*Waktu kalau subtes dikerjakan sendiri. Jumlah soal dan ambang batas mengikuti KepmenPANRB 674/2026.</p>
        </section>

        <section className="bg-kuning-muda py-16 lg:py-24">
          <div className={`${wrap} grid gap-8 lg:grid-cols-[4fr_7fr] lg:gap-16`}>
            <div>
              <h2 className={heading}>Cara cepat untuk soal yang polanya berulang</h2>
              <p className="mt-4 max-w-[44ch]">Tiap kategori punya daftar kalau begini, lakukan itu. Ini tiga di antaranya.</p>
            </div>
            <dl className="divide-y divide-tinta/15">
              {TIPS.map((tip) => (
                <div key={tip.when} className="py-5 first:pt-0 last:pb-0">
                  <dt className="text-[20px] leading-7 font-bold">{tip.when}</dt>
                  <dd className="mt-1.5 max-w-[60ch]">{tip.do} <span className="block text-kecil">{tip.topic}</span></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={`${wrap} grid items-center gap-10 py-16 lg:grid-cols-[7fr_5fr] lg:gap-16 lg:py-24`}>
          <Image src={result} alt="Halaman hasil: nilai tiap subtes dibandingkan ambang batasnya, lalu tiga kategori yang paling perlu dilatih" sizes="(min-width: 1024px) 620px, 100vw" className="w-full rounded-panel border border-garis max-lg:order-last" />
          <div>
            <h2 className={heading}>Nilainya langsung bilang kamu kurang di mana</h2>
            <p className="mt-4 max-w-[50ch]">Setiap subtes dibandingkan dengan ambang batasnya, lengkap dengan perkiraan berapa soal lagi yang harus benar. Tiga kategori terlemahmu muncul di bawahnya, tinggal ditekan untuk dipelajari dan dilatih 10 soal.</p>
          </div>
        </section>

        <section className="border-t border-garis py-16 lg:py-24">
          <div className={`${wrap} grid gap-8 lg:grid-cols-[4fr_7fr] lg:gap-16`}>
            <h2 className={heading}>Yang sering ditanyakan</h2>
            <div className="space-y-3">{FAQ.map(([q, a]) => <Fold key={q} title={q}><p className="max-w-[64ch]">{a}</p></Fold>)}</div>
          </div>
        </section>

        <section className="bg-tinta text-putih">
          <div className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-14`}>
            <div>
              <h2 className={heading}>Sudah pegang kode undangan?</h2>
              <p className="mt-2">Siapkan juga emailmu, karena akunnya diverifikasi lewat email.</p>
            </div>
            <Link href="/daftar" className="inline-flex min-h-12 items-center rounded-tombol bg-putih px-6 font-semibold text-tinta hover:bg-indigo-muda focus-visible:outline-putih">Buat akun</Link>
          </div>
        </section>
      </main>

      <footer className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-8 text-kecil text-abu`}>
        <p>Jitu adalah web latihan, bukan situs BKN atau instansi pemerintah.</p>
      </footer>
    </div>
  );
}
