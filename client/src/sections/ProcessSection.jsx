import { Check } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import { process } from '../data/site';

export default function ProcessSection() {
  return (
    <section className="section relative overflow-hidden bg-ink-50/60 dark:bg-white/[0.02]">
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-accent-green/10 blur-3xl" />

      <div className="container relative">
        <SectionHeading
          eyebrow="How we work"
          title="A clear process,"
          highlight="from scope to support"
          description="Review the work at each stage and agree on scope, deliverables and pricing before development starts."
        />

        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {process.map((step) => (
            <RevealItem key={step.step}>
              <article className="surface h-full p-5 sm:p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-300 font-mono text-xs font-semibold text-brand-700 dark:border-white/20 dark:text-brand-300">
                  {step.step}
                </span>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-600 dark:text-ink-300">
                  {step.body}
                </p>
                <div className="mt-5 border-t border-ink-200 pt-4 dark:border-white/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-600 dark:text-ink-300">
                    What you receive
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {step.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm leading-5 text-ink-700 dark:text-ink-200"
                      >
                        <Check size={15} className="mt-0.5 shrink-0 text-accent-green" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
