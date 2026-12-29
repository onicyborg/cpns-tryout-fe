import Image from 'next/image';

const RATIO = 1028 / 400;

/** Tulisan logo berwarna tinta, jadi bidang gelap memakai versi putihnya. */
export function Logo({ height = 34, white = false }: { height?: number; white?: boolean }) {
  const image = (src: string, alt: string, className = '') => <Image src={src} alt={alt} width={Math.round(RATIO * height)} height={height} priority unoptimized className={className} />;
  if (white) return image('/brand/logo-putih.svg', 'Jitu');
  return <>{image('/brand/logo.svg', 'Jitu', 'dark:hidden')}{image('/brand/logo-putih.svg', 'Jitu', 'hidden dark:block')}</>;
}
