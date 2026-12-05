import Link from 'next/link';
import { AtSign, Camera, Clock, MapPin, Phone, ThumbsUp } from 'lucide-react';
import Container from './Container';
import Logo from './Logo';

const explore = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Menu' },
  { href: '/about', label: 'Our story' },
  { href: '/contact', label: 'Contact' },
];

const socials = [
  { href: '#', label: 'Instagram', Icon: Camera },
  { href: '#', label: 'Facebook', Icon: ThumbsUp },
  { href: '#', label: 'Twitter', Icon: AtSign },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-coffee-950 text-coffee-100">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-gold/10 blur-3xl"
      />
      <Container className="relative py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-coffee-300">
              Small-batch roasters and slow-bar enthusiasts. We source carefully, roast gently
              and pour every cup like it matters — because it does.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-coffee-800 text-coffee-300 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon size={17} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-accent text-sm tracking-[0.3em] text-gold">EXPLORE</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-coffee-300 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-accent text-sm tracking-[0.3em] text-gold">VISIT</h3>
            <ul className="mt-5 space-y-4 text-sm text-coffee-300">
              <li className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-gold" />
                <span>12 Roastery Lane, Downtown District</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={17} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  Mon – Fri · 7:00 – 21:00
                  <br />
                  Sat – Sun · 8:00 – 22:00
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={17} className="mt-0.5 shrink-0 text-gold" />
                <span>+1 (555) 019-2847</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-coffee-800 pt-6 text-xs text-coffee-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MN Coffee. All rights reserved.</p>
          <p className="font-accent tracking-[0.3em]">BREWED WITH SOUL</p>
        </div>
      </Container>
    </footer>
  );
}
