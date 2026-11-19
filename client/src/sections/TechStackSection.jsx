import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import Icon from '../components/Icon';
import { techStack } from '../data/services';
import { industries, values } from '../data/site';

export function WhyUs() {
  return (
    <section className="section relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-brand-500/10 blur-3xl" />

      <div className="container relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow="Why DevTech"
            title="Agencies promise delivery."
            highlight="We put it in writing."
            description="Four commitments that appear in every contract we sign - not just on this page."
          />
        </div>

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {values.map((value) => (
            <RevealItem key={value.title}>
              <div className="surface card-hover h-full p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
                  <Icon name={value.icon} size={20} />
                </span>
                <h3 className="mt-4 text-[17px] font-bold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                  {value.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export default function TechStackSection() {
  const [group, setGroup] = useState(0);

  return (
    <section className="section bg-ink-50/60 dark:bg-white/[0.02]">
      <div className="container">
        <SectionHeading
          eyebrow="Our toolkit"
          title="Boring technology,"
          highlight="chosen on purpose"
          description="We pick tools for their maintenance story, hiring pool and documentation - not because they trended last month."
        />

        <Reveal className="mt-10">
          <div className="no-scrollbar mx-auto flex max-w-3xl gap-2 overflow-x-auto pb-1">
            {techStack.map((t, i) => (
              <button
                key={t.group}
                type="button"
                onClick={() => setGroup(i)}
                className={`relative shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  i === group
                    ? 'text-white'
                    : 'text-ink-500 hover:text-ink-900 dark:text-ink-400 dark:hover:text-white'
                }`}
              >
                {i === group && (
                  <motion.span
                    layoutId="stack-pill"
                    className="absolute inset-0 rounded-xl bg-brand-gradient shadow-glow"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{t.group}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div
          key={group}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3"
        >
          {techStack[group].items.map((item) => (
            <span
              key={item}
              className="surface px-5 py-3 text-sm font-semibold text-ink-700 transition hover:-translate-y-0.5 hover:text-brand-600 dark:text-ink-200 dark:hover:text-white"
            >
              {item}
            </span>
          ))}
        </motion.div>

        <Reveal className="mt-16">
          <p className="mb-5 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-ink-400">
            Industries we know well
          </p>
          <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2.5">
            {industries.map((industry) => (
              <span key={industry} className="chip px-4 py-2 text-[13px]">
                {industry}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
