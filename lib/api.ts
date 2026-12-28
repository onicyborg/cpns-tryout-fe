import { syncClock } from './clock';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly fields: Record<string, string> = {},
  ) {
    super(message);
  }
}

const offline = () => new ApiError(0, 'OFFLINE', 'Tidak tersambung ke server. Periksa internetmu, lalu coba lagi.');

async function send(method: string, path: string, body?: unknown) {
  try {
    const res = await fetch(`/api/v1${path}`, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    syncClock(res.headers.get('date'));
    return res;
  } catch {
    throw offline();
  }
}

async function toError(res: Response) {
  const error = await res
    .json()
    .then((b) => b?.error)
    .catch(() => null);
  return new ApiError(res.status, error?.code ?? 'INTERNAL', error?.message ?? 'Server sedang bermasalah. Coba lagi sebentar.', error?.fields);
}

let refreshing: Promise<Response> | undefined;
/** Permintaan yang habis masa tokennya bersamaan cukup memperbarui sekali. */
const refresh = () => (refreshing ??= send('POST', '/auth/refresh').finally(() => (refreshing = undefined)));

export async function api<T = void>(method: 'GET' | 'POST' | 'PUT' | 'PATCH', path: string, body?: unknown): Promise<T> {
  let res = await send(method, path, body);
  if (res.status === 401 && !path.startsWith('/auth/')) {
    const refreshed = await refresh();
    // Gangguan server jangan dianggap keluar akun.
    if (!refreshed.ok) throw await toError(refreshed.clone());
    res = await send(method, path, body);
  }
  if (!res.ok) throw await toError(res);
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export const get = <T>(path: string) => api<T>('GET', path);
