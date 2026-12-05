import Container from '@/app/Component/Shared/Container';
import SectionTitle from '@/app/Component/Shared/SectionTitle';

const team = [
  { name: 'Mina N.', role: 'Founder & roaster', initials: 'MN' },
  { name: 'Leo B.', role: 'Head barista', initials: 'LB' },
  { name: 'Sara K.', role: 'Pastry chef', initials: 'SK' },
  { name: 'Omid R.', role: 'Coffee educator', initials: 'OR' },
];

export default function Team() {
  return (
    <section className="border-t border-border bg-secondary/40 py-16 lg:py-24">
      <Container>
        <SectionTitle
          eyebrow="THE PEOPLE BEHIND THE BAR"
          title="Small team, big opinions about coffee"
          description="You will usually find at least two of us behind the bar, probably debating water temperature."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <article
              key={member.name}
              className="rounded-3xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-lg"
            >
              <span className="mx-auto grid size-20 place-items-center rounded-full bg-gradient-to-br from-gold via-gold-soft to-coffee-500 font-display text-2xl font-bold text-coffee-950">
                {member.initials}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{member.name}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {member.role}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
