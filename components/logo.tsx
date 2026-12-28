import Image from 'next/image';

const RATIO = 1028 / 400;

export function Logo({ height = 34 }: { height?: number }) {
  return <Image src="/brand/logo.svg" alt="Jitu" width={Math.round(RATIO * height)} height={height} priority unoptimized />;
}
