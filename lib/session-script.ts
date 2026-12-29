export const KEY = 'jitu-masuk';

/**
 * Halaman depan dibuat sekali untuk semua orang, jadi status masuk hanya diketahui browser.
 * Nama terakhir dibaca sebelum halaman digambar, supaya tombol Masuk tidak sempat berkedip.
 */
export const sessionScript = `try{const n=localStorage.getItem('${KEY}');if(n)document.documentElement.dataset.masuk=n}catch{}`;
