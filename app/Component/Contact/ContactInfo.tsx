import { Clock, Mail, MapPin, Phone } from 'lucide-react';

const items = [
  {
    Icon: MapPin,
    label: 'Visit',
    lines: ['12 Roastery Lane', 'Downtown District'],
  },
  {
    Icon: Phone,
    label: 'Call',
    lines: ['+1 (555) 019-2847', 'Mon–Fri, 8:00–18:00'],
  },
  {
    Icon: Mail,
    label: 'Email',
    lines: ['hello@mncoffee.com', 'events@mncoffee.com'],
  },
  {
    Icon: Clock,
    label: 'Hours',
    lines: ['Mon–Fri · 7:00–21:00', 'Sat–Sun · 8:00–22:00'],
  },
];

export default function ContactInfo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map(({ Icon, label, lines }) => (
        <div
          key={label}
          className="rounded-3xl border border-border bg-card p-5 transition-colors hover:border-gold/60"
        >
          <span className="grid size-10 place-items-center rounded-full bg-secondary text-coffee-600 dark:text-gold">
            <Icon size={18} />
          </span>
          <p className="mt-4 font-accent text-[11px] tracking-[0.25em] text-muted-foreground">
            {label.toUpperCase()}
          </p>
          {lines.map((line) => (
            <p key={line} className="mt-1 text-sm font-medium text-foreground">
              {line}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
