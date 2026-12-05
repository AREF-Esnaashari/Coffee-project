import { Suspense, type ReactNode } from 'react';
import Link from 'next/link';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import AdminSidebar from '@/app/Component/Admin/AdminSidebar';
import ThemeToggle from '@/app/Component/Shared/ThemeToggle';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background lg:flex">
      <Suspense fallback={null}>
        <AdminSidebar />
      </Suspense>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm">
            <ShieldCheck size={17} className="text-gold" />
            <span className="font-semibold">Admin console</span>
            <span className="hidden text-muted-foreground sm:inline">/ MN Coffee</span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold text-muted-foreground transition-colors hover:border-gold hover:text-gold sm:inline-flex"
            >
              View site
              <ExternalLink size={14} />
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
