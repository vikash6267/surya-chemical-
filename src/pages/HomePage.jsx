import { lazy, Suspense } from 'react';
import Hero from '../components/Hero';
import SafricodeAbout from '../components/SafricodeAbout';

const RadsannChallenges = lazy(() => import('../components/RadsannChallenges'));
const RadsannFeaturedProducts = lazy(() => import('../components/RadsannFeaturedProducts'));
const EndToEndVideoSection = lazy(() => import('../components/EndToEndVideoSection'));
const B2BSolutions = lazy(() => import('../components/B2BSolutions'));
const SectorsServed = lazy(() => import('../components/SectorsServed'));
const PartnerTestimonials = lazy(() => import('../components/PartnerTestimonials'));
const UnileverCallout = lazy(() => import('../components/UnileverCallout'));

export default function HomePage() {
  return (
    <>
      <Hero />
      <SafricodeAbout />
      <Suspense fallback={null}>
        <RadsannChallenges />
        <RadsannFeaturedProducts />
        <EndToEndVideoSection />
        <B2BSolutions />
        <SectorsServed />
        <PartnerTestimonials />
        <UnileverCallout />
      </Suspense>
    </>
  );
}
