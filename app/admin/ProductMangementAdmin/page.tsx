import AdminLoading from '@/app/Component/Admin/AdminLoading';
import ProductManagement from '@/app/Component/Admin/ProductMangement';
import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';

import { headers } from 'next/headers';
import { Suspense } from 'react';

async function PageProduct() {
  const seestion = await auth.api.getSession({ headers: await headers() });
  if (seestion?.user.role !== 'admin') redirect('/');
  return <ProductManagement />;
}
export default function CategoryMangement() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <PageProduct />
    </Suspense>
  );
}
