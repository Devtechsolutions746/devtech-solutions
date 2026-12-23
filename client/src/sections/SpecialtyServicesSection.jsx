import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import HorizontalSlider from '../components/HorizontalSlider';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { specialistServices } from '../data/services';

export default function SpecialtyServicesSection() {
  return (
    <section className="section bg-ink-50/60 dark:bg-white/[0.02]">
      <div className="container">
        <SectionHeading
          eyebrow="Focused engagements"
          title="Practical ways to"
          highlight="modernize and grow"
          description="Start with a focused project, then expand when the business case is clear. These suggested ranges are scoped to requirements, not fixed quotes."
        />

        <Reveal className="mt-12">
          <HorizontalSlider label="Specialist services">
            {specialistServices.map((service) => (
              <div
                key={service.slug}
                className="h-[370px] w-[min(84vw,380px)] flex-none snap-start sm:h-[360px] sm:w-[380px]"
              >
                <article className="surface flex h-full flex-col p-5 sm:p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-300">
                    <Icon name={service.icon} size={21} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{service.title}</h3>
                  <p className="mt-2 flex-1 line-clamp-4 text-sm leading-6 text-ink-600 dark:text-ink-300">
                    {service.description}
                  </p>
                  <p className="mt-4 border-t border-ink-200 pt-4 text-sm font-semibold text-brand-700 dark:border-white/10 dark:text-brand-300">
                    {service.priceRange}
                  </p>
                  <Link
                    to={`/contact?specialty=${service.slug}`}
                    className="mt-4 inline-flex min-h-11 items-center justify-between gap-2 text-sm font-semibold text-ink-700 transition hover:text-brand-600 dark:text-ink-200 dark:hover:text-brand-300"
                  >
                    Discuss the scope <ArrowRight size={15} />
                  </Link>
                </article>
              </div>
            ))}
          </HorizontalSlider>
        </Reveal>

        <p className="mt-6 text-xs leading-5 text-ink-500 dark:text-ink-400">
          Suggested starting ranges, not verified market averages. Final scope, third-party fees
          and usage charges are confirmed before work begins.
        </p>
      </div>
    </section>
  );
}
