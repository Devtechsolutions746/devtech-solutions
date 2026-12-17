import { ArrowRight, Check, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CtaBand } from '../sections/Closing';

const designIncludes = [
  'UI/UX design for an agreed project scope',
  'Deliverables and handoff confirmed before work begins',
  'Additional design or development work quoted separately',
];

export default function Pricing() {
  return (
    <>
      <Seo
        title="Pricing"
        description="UI/UX design starts at ₹8,000. Web development, healthcare software, AI automation, deployment and maintenance are quoted after requirements are reviewed."
      />

      <PageHeader
        eyebrow="Pricing"
        title="Clear starting points,"
        highlight="scope before quote"
        description="UI/UX design starts at ₹8,000. Other work is quoted after discussing your requirements, deliverables and integrations."
        crumbs={[{ label: 'Pricing' }]}
      />

      <section className="pb-10">
        <div className="container max-w-3xl">
          <Reveal>
            <div className="surface p-7 md:p-10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
                <PenTool size={22} />
              </span>
              <p className="mt-6 text-sm font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                UI/UX design
              </p>
              <h2 className="mt-2 text-3xl font-extrabold">Starting at ₹8,000</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                The final price depends on the screens, research and handoff needed. We will agree
                on the scope and deliverables before starting.
              </p>
              <ul className="mt-6 space-y-3">
                {designIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-600 dark:text-ink-300">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent-green" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-ink-200 pt-5 text-sm leading-relaxed text-ink-600 dark:border-white/10 dark:text-ink-300">
                Healthcare software, web development, AI automation, cloud deployment and
                maintenance are priced individually after reviewing the requirements.
              </p>
              <Link to="/contact" className="btn-primary mt-7">
                Request a quote <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
