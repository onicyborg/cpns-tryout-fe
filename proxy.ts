import { NextResponse, type NextRequest } from 'next/server';

/** Browser hanya mengenal satu alamat; /api diteruskan ke backend (SRS bagian 1). */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  return NextResponse.rewrite(new URL(pathname + search, process.env.API_URL ?? 'http://localhost:4000'));
}

export const config = { matcher: '/api/:path*' };
