import Image from 'next/image';

const RATIO = 1028 / 400;

export function Logo({ height = 34, white = false }: { height?: number; white?: boolean }) {
  return <Image src={white ? '/brand/logo-putih.svg' : '/brand/logo.svg'} alt="Jitu" width={Math.round(RATIO * height)} height={height} priority unoptimized />;
}
