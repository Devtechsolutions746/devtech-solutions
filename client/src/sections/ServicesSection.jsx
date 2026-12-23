import { Link } from 'react-router-dom';
import { ArrowRight, CircleDollarSign } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import { services } from '../data/services';

export default function ServicesSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title="Software shaped around"
          highlight="your team's workflow"
          description="Explore practical software, integration, design and support services. Each engagement starts with a clear discussion of users, scope and deliverables."
        />

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <RevealItem key={service.slug}>
              <ServiceCard service={service} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/services" className="btn-ghost">
            Explore all services <ArrowRight size={15} />
          </Link>
          <Link to="/pricing" className="btn-ghost">
            Packages and pricing <CircleDollarSign size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
