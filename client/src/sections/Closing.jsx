import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Accordion from '../components/Accordion';
import Reveal from '../components/Reveal';
import { faqs } from '../data/faqs';
import { site } from '../data/site';

export function FaqSection() {
  return (
    <section className="section bg-ink-50/60 dark:bg-white/[0.02]">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions we get"
            highlight="from the start"
            description="Have a question about scope, pricing or support? Get in touch to discuss it."
          />
          <Reveal delay={0.1} className="mt-8">
            <a href={`mailto:${site.email}`} className="btn-ghost">
              <Mail size={15} /> Ask a question
            </a>
          </Reveal>
        </div>

        <Reveal direction="left" className="lg:col-span-7">
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink-950 px-7 py-14 text-center md:px-16 md:py-20">
            <div className="pointer-events-none absolute inset-0 bg-grid bg-grid opacity-20" />
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-accent-green/25 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <span className="eyebrow border-white/20 bg-white/10 text-brand-200">
                Let&apos;s build something
              </span>
              <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
                Let&apos;s discuss your{' '}
                <span className="gradient-text">next project</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink-300">
                Share what you are building and the kind of help you need. We can discuss the
                requirements, scope and pricing.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link to="/contact" className="btn-primary">
                  Request a consultation <ArrowRight size={16} />
                </Link>
                <Link
                  to="/contact"
                  className="btn border border-white/20 bg-white/5 text-white hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Request project pricing <ArrowRight size={15} />
                </Link>
              </div>

            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
