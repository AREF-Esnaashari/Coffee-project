import React, { Suspense } from 'react';
import Signin from '@/app/Component/Auth/Signin';
import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

async function AuthPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) redirect('/');

  return <Signin />;
}

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md space-y-4" aria-busy="true">
          <div className="h-3 w-28 animate-pulse rounded bg-secondary" />
          <div className="h-10 w-2/3 animate-pulse rounded bg-secondary" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-secondary" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-secondary" />
          <div className="h-12 w-full animate-pulse rounded-full bg-secondary" />
        </div>
      }
    >
      <AuthPage />
    </Suspense>
  );
}
