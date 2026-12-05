'use client';
import Hero from '@/app/Component/Home/Hero';
import Marquee from '@/app/Component/Home/Marquee';
import FeaturedProducts from '@/app/Component/Home/FeaturedProducts';
import AboutPreview from '@/app/Component/Home/AboutPreview';
import Testimonials from '@/app/Component/Home/Testimonials';
import VisitCard from '@/app/Component/Home/VisitCard';
import CommentForm from '../Component/CommentForm/CommentForm';
import { authClient } from '@/lib/auth/auth-client';

function App() {
  const { data } = authClient.useSession();
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedProducts />
      <AboutPreview />
      <Testimonials />
      <CommentForm userName={data?.user.name} />
      <VisitCard />
    </>
  );
}

export default App;
