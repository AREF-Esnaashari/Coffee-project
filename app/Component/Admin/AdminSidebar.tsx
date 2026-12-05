'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CassetteTape, LayoutDashboard, Package, Package2, Store } from 'lucide-react';
import Logo from '../Shared/Logo';
import { cn } from '@/lib/utils';

const links = [
  { href: '/admin', label: 'Overview', Icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', Icon: Package },
  { href: '/admin/category', label: 'Category', Icon: CassetteTape },
  { href: '/admin/ProductMangementAdmin', label: 'ProductMangement', Icon: Package2 },
  { href: '/', label: 'Storefront', Icon: Store },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  }

  return (
    <aside className="flex flex-col border-b border-coffee-800 bg-coffee-950 text-coffee-50 lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between p-4 lg:p-6">
        <Logo tone="light" />
        <span className="rounded-full bg-gold/15 px-2.5 py-1 font-accent text-[10px] tracking-[0.2em] text-gold">
          ADMIN
        </span>
      </div>

      <nav
        className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:gap-1.5 lg:px-4 lg:pb-4"
        aria-label="Admin navigation"
      >
        {links.map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
              isActive(href)
                ? 'bg-gold text-coffee-950'
                : 'text-coffee-300 hover:bg-coffee-900 hover:text-coffee-50'
            )}
          >
            <Icon size={17} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto hidden p-4 lg:block">
        <div className="rounded-2xl border border-coffee-800 bg-coffee-900/60 p-4">
          <p className="font-accent text-[10px] tracking-[0.25em] text-gold">NEED A HAND?</p>
          <p className="mt-2 text-xs leading-relaxed text-coffee-300">
            Manage products and users from one calm place.
          </p>
        </div>
      </div>
    </aside>
  );
}
