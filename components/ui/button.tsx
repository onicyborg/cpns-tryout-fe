import { LoaderCircle } from 'lucide-react';
import type { ComponentProps } from 'react';

const base =
  'group/tombol inline-flex min-h-11 items-center justify-center gap-2 rounded-tombol px-4 py-2 font-semibold transition-[background-color,border-color,color,scale] duration-150 active:not-disabled:scale-[0.97] ' +
  'disabled:cursor-not-allowed disabled:border-garis disabled:bg-garis disabled:text-abu disabled:hover:bg-garis';
const variants = {
  utama: 'bg-indigo-kuat text-putih hover:bg-indigo-tekan',
  kedua: 'border border-batas/70 bg-kartu text-indigo hover:border-indigo hover:bg-indigo-muda',
  teks: 'text-indigo hover:bg-indigo-muda',
  bahaya: 'bg-merah-kuat text-putih hover:bg-merah-kuat/85',
  putih: 'bg-putih text-malam hover:bg-malam-abu',
  malam: 'border border-malam-garis text-putih hover:bg-malam-terang',
};
export type ButtonVariant = keyof typeof variants;

/** Dipakai juga untuk <Link> yang tampil sebagai tombol. */
export const buttonClass = (variant: ButtonVariant = 'utama', className = '') => `${base} ${variants[variant]} ${className}`;

type Props = ComponentProps<'button'> & { variant?: ButtonVariant; loading?: boolean };
export function Button({ variant, className, type = 'button', loading, disabled, children, ...props }: Props) {
  return (
    <button type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={buttonClass(variant, className)} {...props}>
      {loading && <LoaderCircle aria-hidden size={18} strokeWidth={2} className="animate-putar motion-reduce:hidden" />}
      {children}
    </button>
  );
}
