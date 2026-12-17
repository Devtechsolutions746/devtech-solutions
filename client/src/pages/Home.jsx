import Seo from '../components/Seo';
import Hero from '../sections/Hero';
import StatsStrip from '../components/StatsStrip';
import ServicesSection from '../sections/ServicesSection';
import ProcessSection from '../sections/ProcessSection';
import FeaturedWork from '../sections/FeaturedWork';
import TechStackSection, { WhyUs } from '../sections/TechStackSection';
import { CtaBand, FaqSection } from '../sections/Closing';

export default function Home() {
  return (
    <>
      <Seo
        title="Healthcare Software and Digital Products"
        description="Healthcare software, web applications and AI automation from DevTech Solutions in Chhatrapati Sambhajinagar, Maharashtra, backed by 4+ years of software development experience."
      />
      <Hero />
      <StatsStrip />
      <ServicesSection />
      <ProcessSection />
      <FeaturedWork />
      <WhyUs />
      <TechStackSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
