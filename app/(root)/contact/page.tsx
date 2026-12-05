import type { Metadata } from 'next';
import PageHero from '@/app/Component/Shared/PageHero';
import Container from '@/app/Component/Shared/Container';
import ContactForm from '@/app/Component/Contact/ContactForm';
import ContactInfo from '@/app/Component/Contact/ContactInfo';
import MapCard from '@/app/Component/Contact/MapCard';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Find MN Coffee, check opening hours or send us a note — we would love to hear from you.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="SAY HELLO"
        title={
          <>
            Come for the coffee.
            <br />
            Stay for the <span className="text-gold italic">conversation</span>.
          </>
        }
        description="Questions, collaborations or just a craving for a really good flat white — our inbox and our doorstep are always open."
      />

      <Container className="py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <ContactForm />
          <div className="flex flex-col gap-6">
            <ContactInfo />
            <MapCard />
          </div>
        </div>
      </Container>
    </>
  );
}
