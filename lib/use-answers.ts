'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { mutate } from 'swr';
import { api, ApiError } from './api';
import { readQueue, writeQueue, type Queue } from './exam-queue';
import type { Letter } from './types';

const RETRY = 5000;

/** Menyimpan jawaban ke perangkat dulu, lalu mengirimnya satu per satu sampai server menerimanya. */
export function useAnswers(id: string, onEnded: () => void) {
  const [queue, setQueue] = useState<Queue>(() => readQueue(id));
  const [sent, setSent] = useState<Queue>({});
  const [failing, setFailing] = useState(false);
  const pending = useRef(queue);
  const sending = useRef<Promise<boolean> | null>(null);
  const ended = useRef(onEnded);
  useEffect(() => {
    ended.current = onEnded;
  });

  const store = useCallback((next: Queue) => {
    pending.current = next;
    setQueue(next);
    writeQueue(id, next);
  }, [id]);

  const flush = useCallback((): Promise<boolean> => {
    const run = async () => {
      for (;;) {
        const [entry] = Object.entries(pending.current);
        if (!entry) return true;
        const [position, answer] = [Number(entry[0]), entry[1]];
        try {
          await api('PUT', `/tryouts/${id}/questions/${position}/answer`, { answer });
        } catch (e) {
          if (e instanceof ApiError && e.code === 'ATTEMPT_ENDED') ended.current();
          else if (e instanceof ApiError && e.status === 401) void mutate('/me');
          else setFailing(true);
          return false;
        }
        setFailing(false);
        setSent((s) => ({ ...s, [position]: answer }));
        // Jawaban bisa berubah lagi selama pengiriman. Kalau begitu, kirim sekali lagi.
        if (pending.current[position] === answer) {
          const rest = { ...pending.current };
          delete rest[position];
          store(rest);
        }
      }
    };
    return (sending.current ??= run().finally(() => (sending.current = null)));
  }, [id, store]);

  const waiting = Object.keys(queue).length > 0;
  useEffect(() => {
    if (!waiting) return;
    const retry = () => void flush();
    // Yang tertinggal dari kunjungan sebelumnya dikirim begitu halaman dibuka.
    const first = setTimeout(retry, 0);
    const timer = setInterval(retry, RETRY);
    window.addEventListener('online', retry);
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
      window.removeEventListener('online', retry);
      window.removeEventListener('beforeunload', warn);
    };
  }, [waiting, flush]);

  const save = useCallback((position: number, answer: Letter) => {
    store({ ...pending.current, [position]: answer });
    void flush();
  }, [store, flush]);

  return { queue, sent, failing: failing && waiting, save, flush, clear: () => store({}) };
}
