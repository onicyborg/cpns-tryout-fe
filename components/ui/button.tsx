import type { ComponentProps } from 'react';

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-tombol px-4 py-2 font-semibold transition-colors ' +
  'disabled:cursor-not-allowed disabled:hover:bg-garis disabled:border-garis disabled:bg-garis disabled:text-abu';
const variants = {
  utama: 'bg-indigo text-putih hover:bg-indigo-gelap',
  kedua: 'border border-batas bg-putih text-indigo hover:bg-indigo-muda',
  teks: 'text-indigo hover:bg-indigo-muda',
  bahaya: 'bg-merah text-putih hover:bg-merah-teks',
};
export type ButtonVariant = keyof typeof variants;

/** Dipakai juga untuk <Link> yang tampil sebagai tombol. */
export const buttonClass = (variant: ButtonVariant = 'utama', className = '') => `${base} ${variants[variant]} ${className}`;

export function Button({ variant, className, type = 'button', ...props }: ComponentProps<'button'> & { variant?: ButtonVariant }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}
