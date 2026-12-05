import type { Metadata } from 'next';
import Container from '@/app/Component/Shared/Container';
import SectionTitle from '@/app/Component/Shared/SectionTitle';
import ProductGrid from '@/app/Component/Shared/ProductGrid';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Explore the full MN Coffee menu.',
};

export default function ProductsPage() {
  return (
    <Container className="py-12 lg:py-16">
      <SectionTitle eyebrow="THE MENU" title="Our products" />

      <ProductGrid className="mt-10" />
    </Container>
  );
}
