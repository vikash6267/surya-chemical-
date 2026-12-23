import Hero from '../components/Hero';
import RadsannChallenges from '../components/RadsannChallenges';
import RadsannFeaturedProducts from '../components/RadsannFeaturedProducts';
import EndToEndVideoSection from '../components/EndToEndVideoSection';
import B2BSolutions from '../components/B2BSolutions';
import UnileverCallout from '../components/UnileverCallout';

export default function HomePage() {
  return (
    <>
      <Hero />
      <RadsannChallenges />
      <RadsannFeaturedProducts />
      <EndToEndVideoSection />
      <B2BSolutions />
      <UnileverCallout />
    </>
  );
}
