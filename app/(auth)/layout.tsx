/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, Coffee, Leaf, Sparkles } from 'lucide-react';
import Logo from '@/app/Component/Shared/Logo';
import ThemeToggle from '@/app/Component/Shared/ThemeToggle';

const perks = [
  { Icon: Coffee, text: 'Small-batch beans, roasted weekly' },
  { Icon: Leaf, text: 'Ethically sourced, always traceable' },
  { Icon: Sparkles, text: 'A warm seat and a proper welcome' },
];

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-coffee-950 p-12 text-coffee-50 lg:flex lg:flex-col lg:justify-between">
        <img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1600&q=80"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-coffee-950 via-coffee-950/85 to-coffee-900/70"
        />
        <div
          aria-hidden
          className="absolute -right-20 top-1/3 size-72 rounded-full bg-gold/10 blur-3xl"
        />

        <div className="relative z-10">
          <Logo tone="light" />
        </div>

        <div className="relative z-10 max-w-md">
          <p className="font-accent text-sm tracking-[0.35em] text-gold">BREWED WITH SOUL</p>
          <blockquote className="mt-4 font-display text-3xl font-bold leading-tight">
            Good coffee is a small ritual worth slowing down for.
          </blockquote>
          <p className="mt-4 text-sm leading-relaxed text-coffee-300">
            Join the MN Coffee table and make every morning a little more deliberate.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-coffee-200">
            {perks.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full border border-coffee-700 text-gold">
                  <Icon size={15} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-coffee-400">
          © 2026 MN Coffee. All rights reserved.
        </p>
      </aside>

      <section className="flex flex-col bg-background">
        <div className="flex items-center justify-between p-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex flex-1 items-center justify-center px-4 pb-12 pt-4 sm:px-8">
          <div className="w-full max-w-md">
            <div className="mb-8 flex justify-center lg:hidden">
              <Logo />
            </div>
            {children}
          </div>
        </div>
      </section>
    </div>
  );
}
