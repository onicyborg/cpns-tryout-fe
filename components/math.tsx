import katex from 'katex';

/** MathML tidak butuh CSS atau huruf tambahan. KaTeX membersihkan masukannya sendiri (trust: false). */
export default function MathText({ tex, block }: { tex: string; block: boolean }) {
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { output: 'mathml', displayMode: block, throwOnError: false, trust: false }) }} />;
}
