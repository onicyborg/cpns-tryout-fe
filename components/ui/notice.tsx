import { CircleCheck, TriangleAlert } from 'lucide-react';

export function Notice({ tone, children }: { tone: 'galat' | 'berhasil'; children: React.ReactNode }) {
  const bad = tone === 'galat';
  const Icon = bad ? TriangleAlert : CircleCheck;
  return (
    <p role={bad ? 'alert' : 'status'} className={`flex animate-muncul gap-3 rounded-tombol px-4 py-3 ${bad ? 'bg-merah-muda text-merah-teks' : 'bg-hijau-muda text-hijau'}`}>
      <Icon aria-hidden size={20} strokeWidth={1.75} className="mt-[3px] shrink-0" />
      {children}
    </p>
  );
}
