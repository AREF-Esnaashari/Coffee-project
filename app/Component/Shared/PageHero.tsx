import type { ReactNode } from 'react';
import Container from './Container';
import { cn } from '@/lib/utils';

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  children?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  className,
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-coffee-800 bg-coffee-950 text-coffee-50',
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-0 size-[28rem] rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-[-12rem] size-[24rem] rounded-full border border-coffee-800"
      />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <p className="font-accent text-sm tracking-[0.35em] text-gold">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-coffee-300 sm:text-lg">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </section>
  );
}
