import Hero from '../components/Hero';
import SafricodeAbout from '../components/SafricodeAbout';
import RadsannChallenges from '../components/RadsannChallenges';
import RadsannFeaturedProducts from '../components/RadsannFeaturedProducts';
import EndToEndVideoSection from '../components/EndToEndVideoSection';
import B2BSolutions from '../components/B2BSolutions';
import SectorsServed from '../components/SectorsServed';
import PartnerTestimonials from '../components/PartnerTestimonials';
import UnileverCallout from '../components/UnileverCallout';

export default function HomePage() {
  return (
    <>
      <Hero />
      <SafricodeAbout />
      <RadsannChallenges />
      <RadsannFeaturedProducts />
      <EndToEndVideoSection />
      <B2BSolutions />
      <SectorsServed />
      <PartnerTestimonials />
      <UnileverCallout />
    </>
  );
}
