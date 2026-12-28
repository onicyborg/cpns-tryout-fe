import type { Metadata } from 'next';
import { QuestionsView } from './view';

export const metadata: Metadata = { title: 'Soal' };

export default function Page() {
  return <QuestionsView />;
}
