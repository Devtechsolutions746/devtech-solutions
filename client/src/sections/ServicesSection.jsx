import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import { services } from '../data/services';

export default function ServicesSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="What we do"
          title="Healthcare-focused software,"
          highlight="from design to deployment"
          description="Work directly with an experienced developer on product design, web and software development, AI automation, cloud deployment and ongoing maintenance."
        />

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <RevealItem key={service.slug}>
              <ServiceCard service={service} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-12 text-center">
          <Link to="/services" className="btn-ghost">
            Explore all services <ArrowRight size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
