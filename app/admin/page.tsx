import { auth } from '@/lib/auth/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import AdminPage from '@/app/Component/Admin/AdminPanel';
import AdminLoading from '@/app/Component/Admin/AdminLoading';
import { Suspense } from 'react';

export async function PanelAdmin() {
  const h = await headers();
  const sesstion = await auth.api.getSession({ headers: h });
  if (sesstion?.user.role !== 'admin') redirect('/');
  await auth.api.listUsers({
    headers: h,
    query: { limit: 0 },
  });

  return <AdminPage />;
}

export default function PanelAdminPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <PanelAdmin />
    </Suspense>
  );
}
