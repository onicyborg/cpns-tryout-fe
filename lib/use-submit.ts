'use client';

import { useRef, useState, type FormEvent } from 'react';
import { ApiError } from './api';

/** Mengirim formulir sekali jalan, lalu memetakan galat ke isiannya atau ke bagian atas. */
export function useSubmit(run: (values: Record<string, string>) => Promise<void>) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const busy = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    busy.current = true;
    setPending(true);
    setError(null);
    try {
      await run(Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v)])));
    } catch (e) {
      const failure = e instanceof ApiError ? e : new ApiError(0, 'INTERNAL', 'Ada yang tidak beres. Coba lagi sebentar.');
      setError(failure);
      const first = [...form.elements].find((el) => el instanceof HTMLInputElement && failure.fields[el.name]);
      if (first instanceof HTMLElement) first.focus();
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  const fields = error?.fields ?? {};
  return { onSubmit, pending, error, fields, message: error && !Object.keys(fields).length ? error.message : null };
}
