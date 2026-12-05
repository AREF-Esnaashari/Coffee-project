import ProductForm from '@/app/Component/Admin/ProductForm';
import AdminLoading from '@/app/Component/Admin/AdminLoading';
import { auth } from '@/lib/auth/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import CategoryMangement from '../category/page';

async function Product() {
  const seestion = await auth.api.getSession({ headers: await headers() });
  if (seestion?.user.role !== 'admin') redirect('/');
  return <ProductForm />;
}

export default function ProductMangement() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Product />
    </Suspense>
  );
}
