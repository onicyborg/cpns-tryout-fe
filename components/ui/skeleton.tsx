import { panelClass } from './panel';

/** Tempat isi yang sedang dimuat. Ukurannya mengikuti isi aslinya, supaya halaman tidak melompat. */
export const Skeleton = ({ className = 'h-4 w-full' }: { className?: string }) => (
  <span className={`relative block overflow-hidden bg-garis/70 after:absolute after:inset-0 after:-translate-x-full after:animate-kilap after:bg-linear-to-r after:from-transparent after:via-kartu/70 after:to-transparent motion-reduce:after:hidden ${className.includes('rounded-') ? '' : 'rounded-tombol'} ${className}`} />
);

const WIDTHS = ['w-full', 'w-11/12', 'w-4/5', 'w-2/3'];
export const SkeletonText = ({ lines = 3 }: { lines?: number }) => (
  <span className="block space-y-2.5">{Array.from({ length: lines }, (_, i) => <Skeleton key={i} className={`h-4 ${WIDTHS[i % WIDTHS.length]}`} />)}</span>
);

export const SkeletonPanel = ({ className = '', children }: { className?: string; children: React.ReactNode }) => <div className={`${panelClass} ${className}`}>{children}</div>;

/** Baris daftar: judul dengan keterangan di kiri, satu nilai di kanan. */
export const SkeletonRows = ({ rows = 3 }: { rows?: number }) => (
  <div className="divide-y divide-garis">
    {Array.from({ length: rows }, (_, i) => (
      <div key={i} className="flex items-center justify-between gap-6 py-4">
        <span className="grow space-y-2"><Skeleton className="h-4 w-2/5" /><Skeleton className="h-3 w-1/4" /></span>
        <Skeleton className="h-7 w-20" />
      </div>
    ))}
  </div>
);
