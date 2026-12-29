/** Tabel di laptop. Di HP setiap baris menjadi blok bertumpuk supaya tidak perlu digeser ke samping. */
export function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-panel border border-garis bg-kartu">
      <table className="w-full border-collapse text-left max-lg:block">
        <thead className="max-lg:sr-only">
          <tr className="border-b border-garis bg-lapis">{head.map((h) => <th key={h} scope="col" className="px-5 py-3 text-kecil font-semibold text-abu">{h || <span className="sr-only">Tindakan</span>}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-garis max-lg:block">{children}</tbody>
      </table>
    </div>
  );
}
export const Row = ({ children }: { children: React.ReactNode }) => <tr className="transition-colors hover:bg-lapis/60 max-lg:flex max-lg:flex-wrap max-lg:items-center max-lg:gap-x-4 max-lg:gap-y-1 max-lg:p-4">{children}</tr>;
export const Cell = ({ className = '', children }: { className?: string; children: React.ReactNode }) => <td className={`px-5 py-3 max-lg:p-0 ${className}`}>{children}</td>;
