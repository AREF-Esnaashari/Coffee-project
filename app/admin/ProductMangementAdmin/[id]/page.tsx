import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { Suspense } from 'react';
import AdminLoading from '@/app/Component/Admin/AdminLoading';
import EditProduct from '@/app/Component/Admin/EditProduct';

async function PageProductEdit({ params }: { params: Promise<{ id: string }> }) {
  const seestion = await auth.api.getSession({ headers: await headers() });
  if (seestion?.user.role !== 'admin') redirect('/');
  return <EditProduct params={params} />;
}
async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <PageProductEdit params={params} />
    </Suspense>
  );
}

export default EditProductPage;
