import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Container from '@/app/Component/Shared/Container';
import SectionTitle from '@/app/Component/Shared/SectionTitle';
import ProductGrid from '@/app/Component/Shared/ProductGrid';

export default function FeaturedProducts() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle
            eyebrow="FRESH FROM THE BAR"
            title="Featured brews"
            description="A rotating short list of what our baristas are excited about right now."
          />
          <Link
            href="/products"
            className="group inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-gold hover:text-gold"
          >
            View full menu
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <ProductGrid className="mt-10" />
      </Container>
    </section>
  );
}
