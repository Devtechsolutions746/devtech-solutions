import Seo from '../components/Seo';
import Hero from '../sections/Hero';
import ServicesSection, { TrustBar } from '../sections/ServicesSection';
import ProcessSection from '../sections/ProcessSection';
import FeaturedWork from '../sections/FeaturedWork';
import TechStackSection, { WhyUs } from '../sections/TechStackSection';
import { CtaBand, FaqSection, TestimonialsSection } from '../sections/Closing';
import BlogTeaser from '../sections/BlogTeaser';

export default function Home() {
  return (
    <>
      <Seo
        title="Software Development, AI & Cloud Engineering"
        description="DevTech Solutions builds custom software, AI products, mobile apps and cloud platforms for teams that need results. Scoped honestly, shipped every two weeks."
      />
      <Hero />
      <TrustBar />
      <ServicesSection />
      <ProcessSection />
      <FeaturedWork />
      <WhyUs />
      <TechStackSection />
      <TestimonialsSection />
      <BlogTeaser />
      <FaqSection />
      <CtaBand />
    </>
  );
}
