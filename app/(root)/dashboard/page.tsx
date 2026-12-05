import type { Metadata } from 'next';
import { Suspense } from 'react';
import DashboardView from '@/app/Component/Dashboard/DashboardView';
import DashboardLoading from '@/app/Component/Dashboard/DashboardLoading';
import { getCurrentUser } from '@/hook/getCurrentUser';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Your MN Coffee account at a glance.',
};

async function DashboardContent() {
  const user = await getCurrentUser();

  return <DashboardView userName={user} />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <DashboardContent />
    </Suspense>
  );
}
