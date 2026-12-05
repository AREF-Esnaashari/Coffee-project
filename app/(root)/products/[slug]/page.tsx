import React, { Suspense } from 'react';
import ProductDetail from './ProductDetail';

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <ProductDetail params={params} />
    </Suspense>
  );
}
