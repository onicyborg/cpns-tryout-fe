import { Fragment, lazy, Suspense } from 'react';

// Hanya sebagian kecil soal memakai rumus, jadi KaTeX baru dimuat saat dibutuhkan.
const MathText = lazy(() => import('./math'));

const MATH = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
const ROW = /^\s*\|.*\|\s*$/;
const RULE = /^\s*\|[\s:|-]+\|\s*$/;
const ITEM = /^\s*(?:[•-]|\*(?!\*))\s+/;
const cells = (line: string) => line.trim().slice(1, -1).split('|').map((c) => c.trim());

/** Teks dari bank soal: paragraf, daftar, tabel, tebal, dan rumus. HTML tidak pernah dijalankan. */
export function RichText({ children, className = 'space-y-2' }: { children: string; className?: string }) {
  const formulas: { tex: string; block: boolean }[] = [];
  const text = children.replace(MATH, (_, block: string | undefined, inline: string | undefined) => `\u0001${formulas.push({ tex: (block ?? inline)!, block: block !== undefined }) - 1}\u0001`);

  const inline = (line: string) =>
    line.split(/(\u0001\d+\u0001|\*\*[^*]+\*\*)/).map((part, i) => {
      if (part.startsWith('\u0001')) {
        const formula = formulas[Number(part.slice(1, -1))]!;
        return <Suspense key={i} fallback={formula.tex}><MathText {...formula} /></Suspense>;
      }
      return part.startsWith('**') && part.length > 4 ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>;
    });

  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  for (let i = 0; i < lines.length; ) {
    const start = i;
    if (ROW.test(lines[i]!) && RULE.test(lines[i + 1] ?? '')) {
      const head = cells(lines[i]!);
      const rows: string[][] = [];
      for (i += 2; i < lines.length && ROW.test(lines[i]!); i++) rows.push(cells(lines[i]!));
      blocks.push(
        <div key={start} className="overflow-x-auto" tabIndex={0} role="group" aria-label="Tabel">
          <table className="border-collapse text-isi">
            <thead><tr>{head.map((c, k) => <th key={k} className="border border-garis bg-lapis px-4 py-2 text-left font-semibold whitespace-nowrap">{inline(c)}</th>)}</tr></thead>
            <tbody>{rows.map((row, r) => <tr key={r}>{row.map((c, k) => <td key={k} className="border border-garis px-4 py-2 tabular-nums">{inline(c)}</td>)}</tr>)}</tbody>
          </table>
        </div>,
      );
    } else if (ITEM.test(lines[i]!)) {
      const items: string[] = [];
      for (; i < lines.length && ITEM.test(lines[i]!); i++) items.push(lines[i]!.replace(ITEM, ''));
      blocks.push(<ul key={start} className="list-disc space-y-1 pl-5">{items.map((item, k) => <li key={k}>{inline(item)}</li>)}</ul>);
    } else {
      if (lines[i]!.trim()) blocks.push(<p key={start}>{inline(lines[i]!)}</p>);
      i++;
    }
  }
  return <div className={`min-w-0 [overflow-wrap:anywhere] ${className}`}>{blocks}</div>;
}
