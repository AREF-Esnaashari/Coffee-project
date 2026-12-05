/* eslint-disable @next/next/no-img-element */
import Container from '@/app/Component/Shared/Container';
import SectionTitle from '@/app/Component/Shared/SectionTitle';

export default function Story() {
  return (
    <section className="py-16 lg:py-24">
      <Container className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-border">
            <img
              src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=1200&q=80"
              alt="A barista preparing coffee behind the bar"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -right-3 hidden rounded-2xl bg-gold px-5 py-4 text-coffee-950 shadow-xl sm:block">
            <p className="font-accent text-[11px] tracking-[0.25em]">SINCE</p>
            <p className="font-display text-2xl font-bold leading-none">2019</p>
          </div>
        </div>

        <div>
          <SectionTitle
            eyebrow="HOW IT STARTED"
            title={
              <>
                One roaster, one grinder, one very{' '}
                <span className="italic text-coffee-600 dark:text-gold">stubborn</span> idea.
              </>
            }
          />

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              MN Coffee began in a cramped back room with a second-hand drum roaster and a
              spreadsheet of farms we dreamed of working with. We sold bags to friends, then to
              their friends, then to a tiny kiosk that somehow fit three people.
            </p>
            <p>
              The plan was never to build the biggest coffee shop in the city. It was to build the
              one where the coffee is honest, the welcome is warm and nobody feels like they need
              to know the vocabulary to order a great cup.
            </p>
            <p>
              Today we roast weekly, pour daily and still argue about grind settings more than any
              reasonable group of people should.
            </p>
          </div>

          <blockquote className="mt-8 border-l-2 border-gold pl-5 font-display text-xl italic leading-relaxed text-foreground">
            “If it is not good enough for the person behind the bar, it is not going out to the
            room.”
          </blockquote>
          <p className="mt-3 text-sm font-semibold text-muted-foreground">— The MN Coffee team</p>
        </div>
      </Container>
    </section>
  );
}
