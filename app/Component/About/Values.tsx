import { Coffee, HeartHandshake, Leaf } from 'lucide-react';
import Container from '@/app/Component/Shared/Container';
import SectionTitle from '@/app/Component/Shared/SectionTitle';

const values = [
  {
    Icon: Leaf,
    title: 'Good sourcing',
    text: 'We buy directly wherever we can, pay above commodity prices and visit the farms that grow our coffee.',
  },
  {
    Icon: Coffee,
    title: 'Patient craft',
    text: 'Recipes are dialled in daily. If a shot is not right, it does not leave the bar — simple as that.',
  },
  {
    Icon: HeartHandshake,
    title: 'Real hospitality',
    text: 'No jargon, no judgement. Whether it is your first flat white or your thousandth, you get the same welcome.',
  },
];

export default function Values() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionTitle
          eyebrow="WHAT WE STAND FOR"
          title="Three things we refuse to rush"
          align="center"
          description="They guide every decision, from the farms we choose to the music we play at 8am."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map(({ Icon, title, text }) => (
            <article
              key={title}
              className="group rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-lg"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-coffee-600 transition-colors group-hover:bg-gold group-hover:text-coffee-950 dark:text-gold">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
