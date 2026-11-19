import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Sparkles, X } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import Icon from '../components/Icon';
import { CtaBand, FaqSection } from '../sections/Closing';
import { addOns, engagementModels, packages } from '../data/pricing';
import { formatINR } from '../lib/utils';

export default function Pricing() {
  const [mode, setMode] = useState('project');

  return (
    <>
      <Seo
        title="Pricing"
        description="Transparent software development pricing. Fixed-scope packages, dedicated teams and time & material engagements."
      />

      <PageHeader
        eyebrow="Pricing"
        title="Published prices, because"
        highlight="guessing wastes your time"
        description="These are real starting points, not teasers. Your final quotation is itemised by module with effort in person-days, so you can see exactly what drives the number."
        crumbs={[{ label: 'Pricing' }]}
      />

      <section className="pb-6">
        <div className="container">
          <Reveal className="flex justify-center">
            <div className="inline-flex rounded-2xl border border-ink-200 bg-white p-1.5 dark:border-white/10 dark:bg-white/5">
              {[
                { id: 'project', label: 'Fixed project' },
                { id: 'monthly', label: 'Dedicated team / month' },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setMode(option.id)}
                  className={`relative rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                    mode === option.id
                      ? 'text-white'
                      : 'text-ink-500 hover:text-ink-900 dark:text-ink-400 dark:hover:text-white'
                  }`}
                >
                  {mode === option.id && (
                    <motion.span
                      layoutId="price-toggle"
                      className="absolute inset-0 rounded-xl bg-brand-gradient shadow-glow"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{option.label}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <RevealItem key={pkg.name}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    pkg.popular
                      ? 'border-brand-400/60 bg-white shadow-glow dark:bg-white/[0.06]'
                      : 'border-ink-200 bg-white shadow-card dark:border-white/10 dark:bg-white/[0.03]'
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand-gradient px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-glow">
                      <Sparkles size={11} /> Most chosen
                    </span>
                  )}

                  <h3 className="font-display text-xl font-extrabold">{pkg.name}</h3>
                  <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400">{pkg.tagline}</p>

                  <div className="mt-6">
                    <motion.p
                      key={mode}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-baseline gap-1.5"
                    >
                      <span className="text-xs font-semibold text-ink-400">from</span>
                      <span className="gradient-text font-display text-4xl font-extrabold">
                        {formatINR(mode === 'project' ? pkg.project : pkg.monthly)}
                      </span>
                    </motion.p>
                    <p className="mt-1 text-xs text-ink-400">
                      {mode === 'project' ? 'one-time, fixed scope' : 'per month, dedicated squad'}{' '}
                      · excl. GST
                    </p>
                  </div>

                  <p className="mt-5 rounded-xl bg-ink-50 px-4 py-3 text-[13px] text-ink-600 dark:bg-white/5 dark:text-ink-300">
                    <span className="font-semibold">Best for:</span> {pkg.bestFor}
                  </p>

                  <ul className="mt-6 flex-1 space-y-2.5">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check size={15} className="mt-0.5 shrink-0 text-accent-green" />
                        <span className="text-ink-600 dark:text-ink-300">{f}</span>
                      </li>
                    ))}
                    {pkg.excluded.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <X size={15} className="mt-0.5 shrink-0 text-ink-300 dark:text-ink-600" />
                        <span className="text-ink-400 line-through">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className={`mt-7 w-full ${pkg.popular ? 'btn-primary' : 'btn-dark'}`}
                  >
                    Get a detailed quote <ArrowRight size={15} />
                  </Link>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-8 text-center">
            <p className="text-sm text-ink-400">
              Not sure which fits?{' '}
              <Link to="/quote" className="font-semibold text-brand-500 hover:underline">
                Use the estimate calculator
              </Link>{' '}
              or just{' '}
              <Link to="/contact" className="font-semibold text-brand-500 hover:underline">
                talk to us
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* engagement models */}
      <section className="section bg-ink-50/60 dark:bg-white/[0.02]">
        <div className="container">
          <SectionHeading
            eyebrow="Engagement models"
            title="Pick the commercial model that"
            highlight="matches your certainty"
          />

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

      {/* add-ons */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Add-ons"
            title="Bolt on what you need,"
            highlight="skip what you don't"
          />

          <Reveal className="mt-12">
            <div className="surface divide-y divide-ink-200 overflow-hidden dark:divide-white/10">
              {addOns.map((addon) => (
                <div
                  key={addon.name}
                  className="flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-ink-50/70 dark:hover:bg-white/[0.03]"
                >
                  <span className="text-sm font-medium text-ink-700 dark:text-ink-200">
                    {addon.name}
                  </span>
                  <span className="shrink-0 text-sm font-bold text-brand-600 dark:text-brand-300">
                    {addon.price}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection />
      <CtaBand />
    </>
  );
}
