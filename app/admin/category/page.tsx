import AdminLoading from '@/app/Component/Admin/AdminLoading';
import CreateCategory from '@/app/Component/Admin/CreateCategory';
import { auth } from '@/lib/auth/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import React, { Suspense } from 'react';

async function Category() {
  const seestion = await auth.api.getSession({ headers: await headers() });
  if (seestion?.user.role !== 'admin') redirect('/');
  return <CreateCategory />;
}

export default function CategoryMangement() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Category />
    </Suspense>
  );
}
