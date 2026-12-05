'use client';

import { Coffee } from 'lucide-react';
import { useProducts } from '@/context/product';
import ProductCard from './ProductCard';
import { cn } from '@/lib/utils';
import { Suspense } from 'react';

export default function ProductGrid({ className }: { className?: string }) {
  const { products, loading, error } = useProducts();

  const gridClass = cn(
    'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
    className
  );

  if (loading) {
    return (
      <div className={gridClass} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-full overflow-hidden rounded-3xl border border-border bg-card"
          >
            <div className="aspect-[4/5] animate-pulse bg-secondary" />
            <div className="space-y-3 p-5">
              <div className="h-4 w-2/3 animate-pulse rounded bg-secondary" />
              <div className="h-3 w-full animate-pulse rounded bg-secondary" />
              <div className="h-3 w-4/5 animate-pulse rounded bg-secondary" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-destructive/30 bg-destructive/5 p-10 text-center">
        <p className="font-semibold text-destructive">{error}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Please refresh the page to try again.
        </p>
      </div>
    );
  }

  if (!products?.length) {
    return (
      <div className="grid place-items-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-20 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-secondary text-gold">
          <Coffee size={24} />
        </span>
        <p className="mt-5 font-display text-xl font-bold">Nothing brewing yet</p>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Our baristas are still putting the menu together. Check back soon.
        </p>
      </div>
    );
  }

  return (
    <div className={gridClass}>
      {products.map((product) => (

          <ProductCard key={product._id} product={product} />

      ))}
    </div>
  );
}
