/**
 * Token dari tautan email, yaitu 43 karakter pertama setelah tanda #. Sisanya
 * dibuang karena teks di belakang tautan kadang ikut terbawa saat disalin.
 */
export const readLinkToken = () => /^#([\w-]{43})/.exec(window.location.hash)?.[1] ?? '';
