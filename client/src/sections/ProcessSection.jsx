import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { process } from '../data/site';

export default function ProcessSection() {
  const [active, setActive] = useState(0);
  const step = process[active];

  return (
    <section className="section relative overflow-hidden bg-ink-50/60 dark:bg-white/[0.02]">
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-accent-green/10 blur-3xl" />

      <div className="container relative">
        <SectionHeading
          eyebrow="How we work"
          title="A process designed to"
          highlight="remove surprises"
          description="You always know what is being built, what it costs and when you will see it. Every phase ends with something you can review."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* step rail */}
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-2">
              {process.map((p, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={p.step}
                    type="button"
                    onClick={() => setActive(i)}
                    className={`group relative flex items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                      isActive
                        ? 'border-brand-400/60 bg-white shadow-card dark:bg-white/[0.06]'
                        : 'border-transparent hover:border-ink-200 hover:bg-white/60 dark:hover:border-white/10 dark:hover:bg-white/[0.03]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold transition ${
                        isActive
                          ? 'bg-brand-gradient text-white shadow-glow'
                          : 'bg-ink-100 text-ink-400 dark:bg-white/5'
                      }`}
                    >
                      {p.step}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-3">
                        <span
                          className={`font-bold transition-colors ${
                            isActive ? 'text-brand-600 dark:text-brand-300' : 'text-ink-900 dark:text-white'
                          }`}
                        >
                          {p.title}
                        </span>
                        <span className="shrink-0 text-[11px] font-semibold text-ink-400">
                          {p.duration}
                        </span>
                      </span>
                      <span className="mt-1 block line-clamp-2 text-[13px] text-ink-500 dark:text-ink-400">
                        {p.body}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* detail panel */}
          <div className="lg:col-span-7">
            <Reveal direction="left" className="h-full">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="surface relative h-full overflow-hidden p-7 md:p-9"
              >
                <span className="pointer-events-none absolute -right-10 -top-10 font-display text-[9rem] font-extrabold leading-none text-brand-500/[0.06]">
                  {step.step}
                </span>

                <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-brand-500">
                  Phase {step.step} · {step.duration}
                </p>
                <h3 className="relative mt-3 text-2xl font-extrabold md:text-3xl">{step.title}</h3>
                <p className="relative mt-4 text-[15px] leading-relaxed text-ink-500 dark:text-ink-400">
                  {step.body}
                </p>

                <div className="relative mt-7">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-400">
                    What you receive
                  </p>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {step.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-2.5 rounded-xl bg-ink-50 px-3.5 py-2.5 text-sm font-medium text-ink-700 dark:bg-white/5 dark:text-ink-200"
                      >
                        <Check size={15} className="shrink-0 text-accent-green" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-7 h-1.5 overflow-hidden rounded-full bg-ink-200 dark:bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-brand-gradient"
                    initial={{ width: 0 }}
                    animate={{ width: `${((active + 1) / process.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
