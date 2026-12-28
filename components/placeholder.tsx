/** Sementara, sampai halamannya dibangun. Hapus kalau sudah tidak dipakai. */
export function Placeholder({ title }: { title: string }) {
  return (
    <>
      <h1 className="text-judul">{title}</h1>
      <p className="mt-2 text-abu">Halaman ini belum dibangun.</p>
    </>
  );
}
