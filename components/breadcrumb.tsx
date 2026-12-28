import { ArrowLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

/** Jejak halaman di laptop. Di HP cukup satu tautan ke halaman induknya. */
export function Breadcrumb({ trail, current }: { trail: [href: string, label: string][]; current: string }) {
  const [href, label] = trail.at(-1)!;
  return (
    <nav aria-label="Jejak halaman" className="mb-2 text-kecil">
      <Link href={href} className="-ml-1 inline-flex min-h-11 items-center gap-2 rounded-tombol px-1 font-semibold text-indigo lg:hidden">
        <ArrowLeft aria-hidden size={20} strokeWidth={1.75} />{label}
      </Link>
      <ol className="flex flex-wrap items-center gap-2 max-lg:hidden">
        {trail.map(([to, text]) => (
          <li key={to} className="flex items-center gap-2">
            <Link href={to} className="rounded-tombol py-1 font-semibold text-indigo hover:underline">{text}</Link>
            <ChevronRight aria-hidden size={16} strokeWidth={1.75} className="text-abu" />
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
