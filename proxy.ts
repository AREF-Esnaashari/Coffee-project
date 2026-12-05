import { NextRequest, NextResponse } from 'next/server';
import { auth } from './lib/auth/auth';
import { headers } from 'next/headers';

export async function proxy(request: NextRequest) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) return;

  return NextResponse.redirect(new URL('/', request.url));
}
export const config = {
  matcher: ['/register', '/signin'],
};
