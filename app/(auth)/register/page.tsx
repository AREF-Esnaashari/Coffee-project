import React, { Suspense } from 'react';
import Signup from '@/app/Component/Auth/Signup';
import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

async function RegisterAuth() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect('/');
  return <Signup />;
}

export default function Register() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-md space-y-4" aria-busy="true">
          <div className="h-3 w-28 animate-pulse rounded bg-secondary" />
          <div className="h-10 w-2/3 animate-pulse rounded bg-secondary" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-secondary" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-secondary" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-secondary" />
          <div className="h-12 w-full animate-pulse rounded-full bg-secondary" />
        </div>
      }
    >
      <RegisterAuth />
    </Suspense>
  );
}
