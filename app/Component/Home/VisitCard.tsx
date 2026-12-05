import Link from 'next/link';
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import Container from '@/app/Component/Shared/Container';

const details = [
  { Icon: MapPin, label: 'Find us', value: '12 Roastery Lane, Downtown District' },
  { Icon: Clock, label: 'Opening hours', value: 'Mon–Fri 7:00–21:00 · Sat–Sun 8:00–22:00' },
  { Icon: Phone, label: 'Call ahead', value: '+1 (555) 019-2847' },
];

export default function VisitCard() {
  return (
    <section className="pb-16 lg:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-coffee-950 px-6 py-12 text-coffee-50 sm:px-10 lg:px-14 lg:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-gold/15 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-16 size-72 rounded-full border border-coffee-800"
          />

          <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-accent text-sm tracking-[0.35em] text-gold">COME SIT WITH US</p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
                There is always a cup waiting.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-coffee-300">
                Drop by for a quick espresso or settle in for the afternoon. We will keep the
                music low and the milk steamed.
              </p>
              <Link
                href="/contact"
                className="group mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-coffee-950 transition-colors hover:bg-gold-soft"
              >
                Get directions
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <ul className="space-y-4">
              {details.map(({ Icon, label, value }) => (
                <li
                  key={label}
                  className="flex items-start gap-4 rounded-2xl border border-coffee-800 bg-coffee-900/50 p-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-coffee-800 text-gold">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="font-accent text-[11px] tracking-[0.25em] text-coffee-400">
                      {label.toUpperCase()}
                    </p>
                    <p className="mt-1 text-sm text-coffee-100">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
