const KEY = 'jitu:email';

/** Email untuk halaman "Cek emailmu", supaya tidak perlu ditaruh di alamat halaman. */
export const savePendingEmail = (email: string) => sessionStorage.setItem(KEY, email.trim().toLowerCase());
export const readPendingEmail = () => sessionStorage.getItem(KEY);
