import { ArrowRight, Cloud, Code2, HeartPulse, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import { CtaBand } from '../sections/Closing';
import { site } from '../data/site';

const experience = [
  {
    title: 'Software development',
    description: 'Building and extending web applications and software products.',
    icon: Code2,
  },
  {
    title: 'Healthcare technology',
    description: 'A primary focus for practical software and workflow improvements.',
    icon: HeartPulse,
  },
  {
    title: 'Deployment and cloud',
    description: 'Taking applications from development to a live environment.',
    icon: Cloud,
  },
  {
    title: 'Maintenance and performance',
    description: 'Supporting live products, troubleshooting bugs and optimizing performance.',
    icon: Wrench,
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="Learn about DevTech Solutions: developer-led software development with 4+ years of experience in deployment, AI automation, maintenance and performance optimization."
      />

      <PageHeader
        eyebrow="About DevTech Solutions"
        title="Practical software,"
        highlight="built and supported"
        description="A developer-led software practice focused on healthcare products, web development, AI automation, deployment and ongoing maintenance."
        crumbs={[{ label: 'About' }]}
      >
        <Link to="/contact" className="btn-primary">
          Talk about your project <ArrowRight size={16} />
        </Link>
      </PageHeader>

      <section className="pb-8">
        <div className="container">
          <Reveal>
            <div className="surface p-7 md:p-10">
              <p className="text-sm font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                Experience
              </p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                4+ years as a software developer
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-600 dark:text-ink-300">
                Experience includes software development, AI automation, deploying applications,
                maintaining live products and improving performance. Projects are scoped around
                your requirements; deliverables and pricing are discussed before work begins.
              </p>
              <a
                href={site.social[0].href}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost mt-6"
              >
                View DevTech on LinkedIn <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Areas of <span className="gradient-text">hands-on work</span>
          </h2>
          <RevealGroup className="mt-8 grid gap-5 sm:grid-cols-2">
            {experience.map(({ title, description, icon: Icon }) => (
              <RevealItem key={title}>
                <div className="surface flex h-full gap-4 p-6">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                      {description}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
