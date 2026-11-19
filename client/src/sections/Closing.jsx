import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Mail } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import TestimonialCarousel from '../components/TestimonialCarousel';
import Accordion from '../components/Accordion';
import Reveal from '../components/Reveal';
import { faqs } from '../data/testimonials';
import { site } from '../data/site';

export function TestimonialsSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Client feedback"
          title="What it is like to"
          highlight="work with us"
          description="Unedited quotes from the people who signed the contract and lived with the result."
        />
        <div className="mt-14">
          <TestimonialCarousel />
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="section bg-ink-50/60 dark:bg-white/[0.02]">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions we get"
            highlight="before every contract"
            description="If something is still unclear, ask us directly - we answer within one working day."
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
                Your next release starts with a{' '}
                <span className="gradient-text">30-minute call</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink-300">
                No sales deck. We will ask about the problem, tell you honestly whether we are the
                right team, and give you a scope and a number within two working days.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Link to="/contact" className="btn-primary">
                  <Calendar size={16} /> Book a free consult
                </Link>
                <Link
                  to="/quote"
                  className="btn border border-white/20 bg-white/5 text-white hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Estimate your build <ArrowRight size={15} />
                </Link>
              </div>

              <p className="mt-7 text-xs text-ink-500">
                {site.hours} · Typical response time under 4 hours
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
