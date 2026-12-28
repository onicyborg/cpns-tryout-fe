import { ChevronDown } from 'lucide-react';

export const Fold = ({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) => (
  <details open={open} className="group rounded-panel border border-garis bg-putih">
    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-panel px-6 py-3 font-bold max-lg:px-4 [&::-webkit-details-marker]:hidden">
      {title}
      <ChevronDown aria-hidden size={20} strokeWidth={1.75} className="shrink-0 transition-transform group-open:rotate-180" />
    </summary>
    <div className="px-6 pb-5 max-lg:px-4">{children}</div>
  </details>
);
