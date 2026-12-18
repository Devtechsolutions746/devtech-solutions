import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import ServiceCard from '../components/ServiceCard';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import ServiceCodePreview from '../components/ServiceCodePreview';
import ProcessSection from '../sections/ProcessSection';
import { CtaBand, FaqSection } from '../sections/Closing';
import { services } from '../data/services';

export default function Services() {
  return (
    <>
      <Seo
        title="Services"
        description="Healthcare software and web development, AI automation, cloud deployment, UI/UX design, maintenance and performance optimization."
      />

      <PageHeader
        eyebrow="Services"
        title="Healthcare-focused software,"
        highlight="built around your needs"
        description="Discuss requirements, deliverables and pricing directly with an experienced software developer."
        crumbs={[{ label: 'Services' }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn-primary">
            Discuss your project <ArrowRight size={16} />
          </Link>
          <Link to="/contact" className="btn-ghost">
            Request a scoped quote
          </Link>
        </div>
      </PageHeader>

      <ServiceCodePreview />

      <section className="pb-6">
        <div className="container">
          <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <RevealItem key={service.slug}>
                <ServiceCard service={service} index={i} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <ProcessSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
