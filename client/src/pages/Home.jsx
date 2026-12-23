import Seo from '../components/Seo';
import Hero from '../sections/Hero';
import ServicesSection from '../sections/ServicesSection';
import IndustrySolutions from '../sections/IndustrySolutions';
import FreeConsultationSection from '../sections/FreeConsultationSection';
import ProcessSection from '../sections/ProcessSection';
import TechStackSection, { WhyUs } from '../sections/TechStackSection';
import { CtaBand, FaqSection } from '../sections/Closing';

export default function Home() {
  return (
    <>
      <Seo
        title="Digital Transformation & Software Solutions"
        description="Build. Automate. Scale. DevTech Solutions helps businesses grow through intelligent software, AI automation, digital transformation and scalable cloud solutions in Chhatrapati Sambhajinagar, Maharashtra."
      />
      <Hero />
      <IndustrySolutions />
      <ServicesSection />
      <FreeConsultationSection />
      <ProcessSection />
      <WhyUs />
      <TechStackSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
