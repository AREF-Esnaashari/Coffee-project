'use server'
import { auth } from '@/lib/auth/auth';
import { headers } from 'next/headers';

export async function getCurrentUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  const rezault = session?.user.name ?? null;
  return rezault;
}
