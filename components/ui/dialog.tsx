'use client';

import { useEffect, useId, useRef } from 'react';

type Props = { open: boolean; title: string; onClose?: () => void; children: React.ReactNode; actions?: React.ReactNode; sheet?: boolean };

/** Dialog bawaan browser: fokus terkunci di dalam dan Esc menutup. Tanpa `onClose`, dialog wajib dijawab. */
export function Dialog({ open, title, onClose, children, actions, sheet }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current!;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault();
        onClose?.();
      }}
      onClick={(e) => e.target === ref.current && onClose?.()}
      className={`bg-putih p-0 text-tinta shadow-[0_16px_48px_rgb(27_33_64/0.24)] backdrop:bg-tinta/60 ${
        sheet ? 'mt-auto mb-0 max-h-[85dvh] w-full max-w-none rounded-t-panel' : 'm-auto w-[min(480px,calc(100vw-32px))] rounded-panel'
      }`}
    >
      {open && (
        <div className="p-6 max-lg:p-4">
          <h2 id={id} className="text-bagian">{title}</h2>
          <div className="mt-2">{children}</div>
          {actions && <div className="mt-6 flex flex-wrap justify-end gap-3 max-sm:flex-col-reverse">{actions}</div>}
        </div>
      )}
    </dialog>
  );
}
