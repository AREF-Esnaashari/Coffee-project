import Link from 'next/link';
import { MapPin, Navigation } from 'lucide-react';

export default function MapCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-coffee-900">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,197,66,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,66,0.18) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />
      <div
        aria-hidden
        className="absolute -left-10 top-1/3 h-2 w-2/3 rotate-12 rounded-full bg-gold/20 blur-md"
      />
      <div
        aria-hidden
        className="absolute right-0 top-0 h-full w-1/3 -rotate-12 bg-coffee-800/60"
      />

      <div className="relative flex min-h-56 flex-col justify-between p-6">
        <span className="grid size-12 place-items-center rounded-full bg-gold text-coffee-950 shadow-lg">
          <MapPin size={22} />
        </span>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-accent text-[11px] tracking-[0.25em] text-gold">FIND THE SHOP</p>
            <p className="mt-1 font-display text-lg font-bold text-coffee-50">
              12 Roastery Lane
            </p>
            <p className="text-sm text-coffee-300">Downtown District</p>
          </div>

          <Link
            href="https://maps.google.com/?q=12+Roastery+Lane"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-coffee-50 px-4 text-sm font-semibold text-coffee-950 transition-colors hover:bg-gold"
          >
            <Navigation size={15} />
            Directions
          </Link>
        </div>
      </div>
    </div>
  );
}
