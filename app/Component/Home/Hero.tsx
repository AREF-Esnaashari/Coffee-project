/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { ArrowRight, Coffee, Leaf, MapPin, Star } from 'lucide-react';
import Container from '@/app/Component/Shared/Container';

const stats = [
  { value: '12+', label: 'Origins sourced' },
  { value: '8k', label: 'Cups a month' },
  { value: '4.9', label: 'Average rating' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(245,197,66,0.22),transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-40 -z-10 size-80 rounded-full bg-coffee-600/10 blur-3xl"
      />

      <Container className="grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-muted-foreground">
            <span className="size-1.5 rounded-full bg-gold" />
            ROASTED IN-HOUSE · EST. 2019
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-balance sm:text-6xl xl:text-7xl">
            Coffee, <span className="text-gold italic">crafted</span> slow.
            <br />
            Served with soul.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Single-origin beans, patient pours and a corner table that always feels like yours.
            Welcome to MN Coffee — where the ritual matters as much as the cup.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold hover:text-coffee-950"
            >
              Explore the menu
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/about"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-7 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
            >
              Our story
            </Link>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-3xl font-bold tracking-tight">{stat.value}</dt>
                <dd className="mt-1 text-xs text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden
            className="absolute -right-6 -top-6 hidden size-28 rounded-full border border-gold/40 sm:block"
          />

          <div className="grain relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl shadow-coffee-950/15">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
              alt="A freshly poured cup of coffee on a wooden table"
              className="aspect-[4/5] w-full object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-coffee-950/85 to-transparent"
            />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-coffee-50">
              <div>
                <p className="font-accent text-[11px] tracking-[0.3em] text-gold">
                  TODAY&apos;S POUR
                </p>
                <p className="mt-1 font-display text-xl font-bold">Ethiopia Guji</p>
                <p className="text-xs text-coffee-300">Jasmine · peach · honey</p>
              </div>
              <span className="rounded-full bg-gold px-3 py-1.5 font-accent text-sm tracking-wide text-coffee-950">
                $6
              </span>
            </div>
          </div>

          <div className="absolute -right-4 top-8 hidden w-32 overflow-hidden rounded-2xl border border-border bg-card shadow-xl sm:block">
            <img
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=400&q=80"
              alt="Roasted coffee beans"
              className="aspect-square w-full object-cover"
            />
          </div>

          <div className="absolute -left-4 bottom-16 hidden items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-xl backdrop-blur sm:flex">
            <span className="grid size-10 place-items-center rounded-full bg-gold text-coffee-950">
              <Coffee size={18} />
            </span>
            <div>
              <div className="flex items-center gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={12} fill="currentColor" />
                ))}
              </div>
              <p className="mt-0.5 text-xs font-semibold text-foreground">Loved by 320+ regulars</p>
            </div>
          </div>

          <div className="animate-float absolute -right-3 bottom-6 hidden items-center gap-2 rounded-full bg-coffee-950 px-4 py-2 text-xs font-semibold text-coffee-50 shadow-xl lg:flex">
            <MapPin size={14} className="text-gold" />
            Downtown District
          </div>

          <div className="absolute -left-5 top-1/3 hidden rotate-[-90deg] items-center gap-2 text-[10px] font-semibold tracking-[0.3em] text-muted-foreground lg:flex">
            <Leaf size={12} className="text-gold" />
            FARM TO CUP
          </div>
        </div>
      </Container>
    </section>
  );
}
