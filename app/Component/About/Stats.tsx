import Container from '@/app/Component/Shared/Container';

const stats = [
  { value: '12+', label: 'Direct farm partners' },
  { value: '38k', label: 'Cups poured yearly' },
  { value: '7', label: 'Baristas on the team' },
  { value: '4.9', label: 'Average guest rating' },
];

export default function Stats() {
  return (
    <section className="bg-coffee-950 py-14 text-coffee-50">
      <Container>
        <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="font-display text-4xl font-bold tracking-tight text-gold sm:text-5xl">
                {stat.value}
              </dt>
              <dd className="mt-2 text-xs text-coffee-300 sm:text-sm">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
