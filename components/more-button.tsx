import { Button } from './ui/button';

export const MoreButton = ({ more, loading }: { more: (() => void) | null; loading: boolean }) =>
  more && <Button variant="kedua" className="mt-5 max-lg:w-full" disabled={loading} onClick={more}>{loading ? 'Memuat…' : 'Tampilkan lagi'}</Button>;
