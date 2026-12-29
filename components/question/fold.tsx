import { Plus } from 'lucide-react';

export const Fold = ({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) => (
  <details open={open} className="group rounded-panel border border-garis bg-kartu transition-colors open:border-indigo/40 hover:border-indigo/40">
    <summary className="flex min-h-16 list-none items-center justify-between gap-4 rounded-panel px-6 py-3 font-bold max-lg:px-4 [&::-webkit-details-marker]:hidden">
      {title}
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lapis text-indigo transition-[rotate,background-color,color] duration-300 group-open:rotate-135 group-open:bg-indigo-kuat group-open:text-putih"><Plus aria-hidden size={18} strokeWidth={2} /></span>
    </summary>
    <div className="px-6 pb-6 max-lg:px-4">{children}</div>
  </details>
);
