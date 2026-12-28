let offset: number | undefined;

/**
 * Menaksir selisih jam server dari header Date. Header itu dibulatkan ke bawah dan tiba terlambat,
 * jadi taksiran tertinggi yang paling dekat, dan hitung mundur tidak pernah habis sebelum waktunya di server.
 */
export function syncClock(date: string | null) {
  const next = Date.parse(date ?? '') - Date.now();
  if (Number.isNaN(next)) return;
  // Selisih besar berarti jam perangkat baru saja diubah.
  offset = offset === undefined || Math.abs(next - offset) > 5000 ? next : Math.max(offset, next);
}

export const remainingUntil = (iso: string) => Math.max(0, Date.parse(iso) - Date.now() - (offset ?? 0));
