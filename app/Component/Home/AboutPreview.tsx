/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import Container from '@/app/Component/Shared/Container';
import SectionTitle from '@/app/Component/Shared/SectionTitle';

const promises = [
  'Beans roasted in small batches every week',
  'Direct relationships with the farms we buy from',
  'Milk alternatives that actually taste good',
  'A seat for everyone — laptops welcome, hurry is not',
];

export default function AboutPreview() {
  return (
    <section className="border-y border-border bg-secondary/40 py-16 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-border">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
              alt="Inside the MN Coffee shop"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-gold p-5 text-coffee-950 shadow-xl sm:block">
            <p className="font-display text-3xl font-bold leading-none">12+</p>
            <p className="mt-1 font-accent text-[11px] tracking-[0.2em]">ORIGINS</p>
          </div>
        </div>

        <div>
          <SectionTitle
            eyebrow="OUR PHILOSOPHY"
            title={
              <>
                Slow coffee,{' '}
                <span className="italic text-coffee-600 dark:text-gold">honest</span> ingredients.
              </>
            }
            description="We keep the menu tight and the standards high. No shortcuts, no syrups hiding bad beans — just thoughtful coffee made by people who care."
          />

          <ul className="mt-7 space-y-3">
            {promises.map((promise) => (
              <li key={promise} className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold text-coffee-950">
                  <Check size={13} strokeWidth={3} />
                </span>
                {promise}
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="group mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold hover:text-coffee-950"
          >
            Read our story
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
