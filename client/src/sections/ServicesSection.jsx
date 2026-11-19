import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import Marquee from '../components/Marquee';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import { services } from '../data/services';
import { clientLogos } from '../data/site';

export function TrustBar() {
  return (
    <section className="border-y border-ink-200 bg-ink-50/60 py-10 dark:border-white/10 dark:bg-white/[0.02]">
      <div className="container">
        <p className="mb-6 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-ink-400">
          Products and teams we have built for
        </p>
        <Marquee items={clientLogos} />
      </div>
    </section>
  );
}

export default function ServicesSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="What we do"
          title="Six capabilities,"
          highlight="one accountable team"
          description="No handoffs between agencies, no finger-pointing between vendors. Strategy, design, engineering, AI and operations sit in the same room."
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
