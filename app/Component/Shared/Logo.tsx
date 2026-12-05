import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  tone?: 'auto' | 'light';
  className?: string;
};

export default function Logo({ tone = 'auto', className }: LogoProps) {
  const light = tone === 'light';

  return (
    <Link
      href="/"
      aria-label="MN Coffee — home"
      className={cn('group flex items-center gap-3', className)}
    >
      <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full ring-1 ring-gold/70 transition group-hover:ring-gold">
        <Image
          src="/Logo.jpg"
          alt=""
          fill
          sizes="44px"
          className="object-cover transition duration-500 group-hover:scale-110"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-xl font-bold tracking-tight',
            light ? 'text-coffee-50' : 'text-foreground'
          )}
        >
          MN Coffee
        </span>
        <span
          className={cn(
            'mt-1 font-accent text-[10px] tracking-[0.35em]',
            light ? 'text-coffee-300' : 'text-muted-foreground'
          )}
        >
          SPECIALTY ROASTERS
        </span>
      </span>
    </Link>
  );
}
