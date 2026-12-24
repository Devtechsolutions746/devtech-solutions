import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import ServiceCard from '../components/ServiceCard';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import ServiceCodePreview from '../components/ServiceCodePreview';
import SpecialtyServicesSection from '../sections/SpecialtyServicesSection';
import ReferralProgramSection from '../sections/ReferralProgramSection';
import ProcessSection from '../sections/ProcessSection';
import { CtaBand, FaqSection } from '../sections/Closing';
import { services } from '../data/services';

export default function Services() {
  return (
    <>
      <Seo
        title="Services"
        description="Digital transformation and software solutions: custom ERP/CRM, AI automation, Excel conversion, SaaS MVPs, modernization, cloud deployment and support."
      />

      <PageHeader
        eyebrow="Digital transformation · Chhatrapati Sambhajinagar"
        title="Software solutions for"
        highlight="business-critical work"
        description="Build, automate and scale with custom software, ERP and CRM, AI workflows, cloud services and technical consulting. Start with a free business consultation."
        crumbs={[{ label: 'Services' }]}
        aside={<ServiceCodePreview />}
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/contact?service=free-consultation" className="btn-primary">
            Request a free consultation <ArrowRight size={16} />
          </Link>
          <Link to="/pricing" className="btn-ghost">
            View packages
          </Link>
        </div>
      </PageHeader>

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

      <SpecialtyServicesSection />
      <ReferralProgramSection />
      <ProcessSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
