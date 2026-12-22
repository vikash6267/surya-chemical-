import Hero from '../components/Hero';
import SafricodeAbout from '../components/SafricodeAbout';
import B2BSolutions from '../components/B2BSolutions';
import RadsannChallenges from '../components/RadsannChallenges';
import RadsannFeaturedProducts from '../components/RadsannFeaturedProducts';
import ScienceOps from '../components/ScienceOps';
import UnileverCallout from '../components/UnileverCallout';

export default function HomePage() {
  return (
    <>
      <Hero />
      <SafricodeAbout />
      <B2BSolutions />
      <RadsannChallenges />
      <RadsannFeaturedProducts />
      <ScienceOps />
      <UnileverCallout />
    </>
  );
}
