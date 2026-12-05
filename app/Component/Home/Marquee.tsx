import { Coffee } from 'lucide-react';

const words = [
  'Single origin',
  'Slow roasted',
  'Hand poured',
  'Small batch',
  'Seasonal blends',
  'Roasted in-house',
];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-gold/40 bg-gold py-4 text-coffee-950">
      <div className="flex w-max animate-marquee items-center whitespace-nowrap font-accent text-base tracking-[0.3em]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 pr-8" aria-hidden={copy === 1}>
            {words.map((word) => (
              <span key={word} className="flex items-center gap-8">
                <span>{word}</span>
                <Coffee size={16} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
