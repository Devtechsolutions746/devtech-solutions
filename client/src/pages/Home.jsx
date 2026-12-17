import Seo from '../components/Seo';
import Hero from '../sections/Hero';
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
        description="Healthcare software, web applications and AI automation, built and supported by a software developer with 4+ years of experience."
      />
      <Hero />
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
