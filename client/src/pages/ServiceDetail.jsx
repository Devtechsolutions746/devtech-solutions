import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, Wallet } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import Icon from '../components/Icon';
import { CtaBand } from '../sections/Closing';
import { getService, services } from '../data/services';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { compactINR } from '../lib/utils';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <Navigate to="/services" replace />;

  const related = services.filter((s) => s.slug !== slug).slice(0, 3);
  const cases = projects.filter((p) => p.services.includes(service.title)).slice(0, 2);

  return (
    <>
      <Seo title={service.title} description={service.summary} />

      <PageHeader
        eyebrow={service.tagline}
        title={service.title}
        description={service.overview}
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/contact" className="btn-primary">
            Discuss this service <ArrowRight size={16} />
          </Link>
          <span className="chip px-4 py-2">
            <Wallet size={14} /> From {compactINR(service.startingAt)}
          </span>
          <span className="chip px-4 py-2">
            <Clock size={14} /> {service.duration}
          </span>
        </div>
      </PageHeader>

      {/* outcomes */}
      <section className="pb-4">
        <div className="container">
          <Reveal>
            <div className="surface grid grid-cols-1 divide-y divide-ink-200 overflow-hidden sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-white/10">
              {service.outcomes.map((o) => (
                <div key={o.label} className="px-6 py-7 text-center">
                  <p className="gradient-text font-display text-3xl font-extrabold">{o.metric}</p>
                  <p className="mt-1.5 text-[13px] text-ink-500 dark:text-ink-400">{o.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* what's included */}
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">What&apos;s included</span>
              <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
                Scope we <span className="gradient-text">typically cover</span>
              </h2>
            </Reveal>

            <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2">
              {service.offerings.map((item) => (
                <RevealItem key={item}>
                  <div className="flex items-start gap-3 rounded-xl border border-ink-200 bg-white p-4 transition hover:border-brand-400/60 dark:border-white/10 dark:bg-white/[0.03]">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent-green/15 text-accent-green">
                      <Check size={13} />
                    </span>
                    <span className="text-sm font-medium text-ink-700 dark:text-ink-200">{item}</span>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <div className="lg:col-span-5">
            <Reveal direction="left">
              <div className="surface sticky top-24 p-6">
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.accent} text-white shadow-glow`}
                >
                  <Icon name={service.icon} size={22} />
                </span>

                <h3 className="mt-5 text-lg font-bold">Deliverables</h3>
                <ul className="mt-4 space-y-2.5">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 text-sm text-ink-600 dark:text-ink-300">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient" />
                      {d}
                    </li>
                  ))}
                </ul>

                <h3 className="mt-7 text-lg font-bold">Technology</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <Link to="/quote" className="btn-primary mt-7 w-full">
                  Estimate this project <ArrowRight size={15} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {cases.length > 0 && (
        <section className="section bg-ink-50/60 dark:bg-white/[0.02]">
          <div className="container">
            <Reveal>
              <h2 className="text-3xl font-extrabold sm:text-4xl">
                Where we have <span className="gradient-text">done this</span>
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {cases.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.08}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Other services</h2>
              <Link to="/services" className="btn-ghost btn-sm">
                <ArrowLeft size={14} /> All services
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link to={`/services/${s.slug}`} className="surface card-hover flex h-full gap-4 p-5">
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${s.accent} text-white`}
                  >
                    <Icon name={s.icon} size={19} />
                  </span>
                  <span>
                    <span className="block font-bold">{s.title}</span>
                    <span className="mt-1 block text-[13px] text-ink-500 dark:text-ink-400">
                      {s.tagline}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
