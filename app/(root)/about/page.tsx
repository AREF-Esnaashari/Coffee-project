import type { Metadata } from 'next';
import PageHero from '@/app/Component/Shared/PageHero';
import Story from '@/app/Component/About/Story';
import Stats from '@/app/Component/About/Stats';
import Values from '@/app/Component/About/Values';
import Team from '@/app/Component/About/Team';

export const metadata: Metadata = {
  title: 'Our story',
  description: 'How MN Coffee grew from a tiny roastery into a neighbourhood ritual.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="OUR STORY"
        title={
          <>
            More than a coffee shop.
            <br />
            A <span className="text-gold italic">daily ritual</span>.
          </>
        }
        description="We started with one small roaster, a second-hand grinder and a stubborn belief: great coffee should feel personal."
      />
      <Story />
      <Stats />
      <Values />
      <Team />
    </>
  );
}
