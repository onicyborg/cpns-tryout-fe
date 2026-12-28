import type { Metadata } from 'next';
import { UserProvider } from '@/components/user-provider';
import { ExamLoader } from './exam';

export const metadata: Metadata = { title: 'Ujian' };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <UserProvider>
      <ExamLoader id={(await params).id} />
    </UserProvider>
  );
}
