import { cn } from '@/lib/utils';

function Avatar({ name, className }: { name: string | null; className?: string }) {
  return (
    <span
      className={cn(
        'grid size-10 place-items-center rounded-full bg-gradient-to-br from-gold to-coffee-600 font-display text-sm font-bold text-coffee-950',
        className
      )}
    >
      {name?.at(0)?.toLocaleUpperCase()}
    </span>
  );
}

export default Avatar;
