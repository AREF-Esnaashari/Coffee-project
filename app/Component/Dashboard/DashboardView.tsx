'use client';

import Link from 'next/link';
import { authClient } from '@/lib/auth/auth-client';
import Container from '../Shared/Container';

export default function DashboardView({ userName }: { userName: string | null }) {
  const { data } = authClient.useSession();
  const isAdmin = data?.user.role === 'admin';

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-8 py-20">
      <h1 className="text-center font-display text-5xl font-bold tracking-tight text-balance sm:text-6xl">
        {userName ?? 'Coffee Lover'}
      </h1>

      {isAdmin && (
        <Link
          href="/admin"
          className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90"
        >
          Admin Panel
        </Link>
      )}
    </Container>
  );
}
