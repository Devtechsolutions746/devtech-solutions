import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import ServiceCard from '../components/ServiceCard';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import ProcessSection from '../sections/ProcessSection';
import { CtaBand, FaqSection } from '../sections/Closing';
import { services } from '../data/services';
import { engagementModels } from '../data/pricing';
import Icon from '../components/Icon';

export default function Services() {
  return (
    <>
      <Seo
        title="Services"
        description="Custom software, AI and machine learning, mobile apps, cloud and DevOps, product design and managed support."
      />

      <PageHeader
        eyebrow="Services"
        title="Everything you need to take a product from"
        highlight="idea to production"
        description="Six capabilities under one roof, delivered by senior engineers who stay with your project from kickoff to handover."
        crumbs={[{ label: 'Services' }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn-primary">
            Discuss your project <ArrowRight size={16} />
          </Link>
          <Link to="/quote" className="btn-ghost">
            Get an instant estimate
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

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
              Three ways to <span className="gradient-text">engage us</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] text-ink-500 dark:text-ink-400">
              The right commercial model depends on how clear your requirements are today.
            </p>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {engagementModels.map((model) => (
              <RevealItem key={model.title}>
                <div className="surface card-hover flex h-full flex-col p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
                    <Icon name={model.icon} size={20} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{model.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                    {model.body}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-ink-200 pt-4 dark:border-white/10">
                    {model.good.map((g) => (
                      <li key={g} className="flex items-center gap-2 text-[13px] text-ink-600 dark:text-ink-300">
                        <Check size={14} className="shrink-0 text-accent-green" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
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
