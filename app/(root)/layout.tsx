import { Suspense, type ReactNode } from 'react';
import Header from '@/app/Component/Shared/Header';
import Footer from '@/app/Component/Shared/Footer';

export default function RootGroupLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
