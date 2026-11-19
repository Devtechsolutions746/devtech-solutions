import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Check, Download, RotateCcw, Sparkles,
} from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { quoteOptions } from '../data/pricing';
import { useToast } from '../context/ToastContext';
import { formatINR, isEmail } from '../lib/utils';
import { useCreateEstimateMutation } from '../store/api';

const STEPS = ['Project type', 'Scale', 'Features', 'Design & pace', 'Support', 'Your estimate'];

const INITIAL = {
  type: 'web',
  scale: 'standard',
  features: ['auth'],
  design: 'custom',
  timeline: 'normal',
  support: 'standard',
};

export default function QuoteBuilder() {
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState(INITIAL);
  const [email, setEmail] = useState('');
  const [createEstimate, { isLoading: saving }] = useCreateEstimateMutation();
  const toast = useToast();

  const estimate = useMemo(() => {
    const type = quoteOptions.projectTypes.find((t) => t.id === config.type);
    const scale = quoteOptions.scale.find((s) => s.id === config.scale);
    const design = quoteOptions.designLevels.find((d) => d.id === config.design);
    const pace = quoteOptions.timelines.find((t) => t.id === config.timeline);
    const support = quoteOptions.supportPlans.find((s) => s.id === config.support);
    const features = quoteOptions.features.filter((f) => config.features.includes(f.id));

    const core = type.base * scale.multiplier;
    const featureCost = features.reduce((sum, f) => sum + f.cost, 0);
    const build = Math.round((core + featureCost) * design.multiplier * pace.multiplier);
    const total = build + support.cost;

    const rawWeeks =
      type.weeks + scale.weeks + features.reduce((sum, f) => sum + f.weeks, 0);
    const weeks = Math.max(4, Math.round(config.timeline === 'rush' ? rawWeeks * 0.75 : rawWeeks));

    return {
      type, scale, design, pace, support, features,
      build, total, weeks,
      low: Math.round(total * 0.9),
      high: Math.round(total * 1.15),
      gst: Math.round(total * 0.18),
    };
  }, [config]);

  const toggleFeature = (id) =>
    setConfig((c) => ({
      ...c,
      features: c.features.includes(id)
        ? c.features.filter((f) => f !== id)
        : [...c.features, id],
    }));

  const pick = (key, value) => setConfig((c) => ({ ...c, [key]: value }));

  const saveEstimate = async () => {
    if (!isEmail(email)) {
      toast('Enter a valid email so we can send the breakdown.', {
        type: 'error',
        title: 'Check your email',
      });
      return;
    }
    try {
      await createEstimate({ email, config, total: estimate.total }).unwrap();
      toast('Estimate saved. A detailed breakdown is on its way to your inbox.', {
        type: 'success',
        title: 'Estimate sent',
      });
      setEmail('');
    } catch {
      toast('We could not save your estimate. Please try again.', {
        type: 'error',
        title: 'Something went wrong',
      });
    }
  };

  const OptionCard = ({ active, onClick, children, className = '' }) => (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border p-5 text-left transition-all duration-200 ${
        active
          ? 'border-brand-400 bg-brand-500/[0.07] shadow-glow'
          : 'border-ink-200 bg-white hover:-translate-y-0.5 hover:border-brand-300 dark:border-white/10 dark:bg-white/[0.03]'
      } ${className}`}
    >
      {children}
    </button>
  );

  return (
    <>
      <Seo
        title="Project Estimate Calculator"
        description="Get an instant ballpark estimate for your software project in under a minute."
      />

      <PageHeader
        eyebrow="Estimate calculator"
        title="A ballpark number in"
        highlight="under a minute"
        description="Answer five short questions and get an indicative budget and timeline. It is a genuine range based on our last 120 projects, not a lead-capture gimmick."
        crumbs={[{ label: 'Estimate' }]}
      />

      <section className="pb-10">
        <div className="container grid gap-8 lg:grid-cols-12">
          {/* wizard */}
          <div className="lg:col-span-8">
            <Reveal>
              <div className="surface overflow-hidden">
                {/* progress */}
                <div className="border-b border-ink-200 p-5 dark:border-white/10">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold uppercase tracking-wider text-brand-500">
                      Step {step + 1} of {STEPS.length}
                    </span>
                    <span className="text-ink-400">{STEPS[step]}</span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-200 dark:bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-brand-gradient"
                      animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.28 }}
                    >
                      {step === 0 && (
                        <>
                          <h2 className="text-xl font-extrabold">What are you building?</h2>
                          <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400">
                            Pick the closest match - we will refine it on the call.
                          </p>
                          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {quoteOptions.projectTypes.map((t) => (
                              <OptionCard
                                key={t.id}
                                active={config.type === t.id}
                                onClick={() => pick('type', t.id)}
                              >
                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
                                  <Icon name={t.icon} size={19} />
                                </span>
                                <span className="mt-3 block font-bold">{t.label}</span>
                                <span className="mt-0.5 block text-xs text-ink-400">
                                  from {formatINR(t.base)}
                                </span>
                              </OptionCard>
                            ))}
                          </div>
                        </>
                      )}

                      {step === 1 && (
                        <>
                          <h2 className="text-xl font-extrabold">How big is the first release?</h2>
                          <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400">
                            Most successful projects start smaller than the founder expects.
                          </p>
                          <div className="mt-6 grid gap-3 sm:grid-cols-3">
                            {quoteOptions.scale.map((s) => (
                              <OptionCard
                                key={s.id}
                                active={config.scale === s.id}
                                onClick={() => pick('scale', s.id)}
                              >
                                <span className="block font-bold">{s.label}</span>
                                <span className="mt-1 block text-xs text-ink-400">{s.note}</span>
                                <span className="mt-3 block text-sm font-bold text-brand-500">
                                  ×{s.multiplier}
                                </span>
                              </OptionCard>
                            ))}
                          </div>
                        </>
                      )}

                      {step === 2 && (
                        <>
                          <h2 className="text-xl font-extrabold">Which features do you need?</h2>
                          <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400">
                            Select everything that applies. You can drop items later without penalty.
                          </p>
                          <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            {quoteOptions.features.map((f) => {
                              const active = config.features.includes(f.id);
                              return (
                                <button
                                  key={f.id}
                                  type="button"
                                  onClick={() => toggleFeature(f.id)}
                                  className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left transition ${
                                    active
                                      ? 'border-brand-400 bg-brand-500/[0.07]'
                                      : 'border-ink-200 hover:border-brand-300 dark:border-white/10'
                                  }`}
                                >
                                  <span className="min-w-0">
                                    <span className="block text-sm font-semibold">{f.label}</span>
                                    <span className="mt-0.5 block text-xs text-ink-400">
                                      +{formatINR(f.cost)} · +{f.weeks}w
                                    </span>
                                  </span>
                                  <span
                                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition ${
                                      active
                                        ? 'border-transparent bg-brand-gradient text-white'
                                        : 'border-ink-300 dark:border-white/20'
                                    }`}
                                  >
                                    {active && <Check size={13} />}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </>
                      )}

                      {step === 3 && (
                        <>
                          <h2 className="text-xl font-extrabold">Design depth and delivery pace</h2>
                          <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400">
                            Accelerated delivery means a larger team working in parallel.
                          </p>

                          <p className="mt-6 text-xs font-bold uppercase tracking-wider text-ink-400">
                            Design
                          </p>
                          <div className="mt-3 grid gap-3 sm:grid-cols-3">
                            {quoteOptions.designLevels.map((d) => (
                              <OptionCard
                                key={d.id}
                                active={config.design === d.id}
                                onClick={() => pick('design', d.id)}
                              >
                                <span className="block text-sm font-bold">{d.label}</span>
                                <span className="mt-2 block text-sm font-bold text-brand-500">
                                  ×{d.multiplier}
                                </span>
                              </OptionCard>
                            ))}
                          </div>

                          <p className="mt-7 text-xs font-bold uppercase tracking-wider text-ink-400">
                            Pace
                          </p>
                          <div className="mt-3 grid gap-3 sm:grid-cols-3">
                            {quoteOptions.timelines.map((t) => (
                              <OptionCard
                                key={t.id}
                                active={config.timeline === t.id}
                                onClick={() => pick('timeline', t.id)}
                              >
                                <span className="block text-sm font-bold">{t.label}</span>
                                <span className="mt-1 block text-xs text-ink-400">{t.note}</span>
                                <span className="mt-2 block text-sm font-bold text-brand-500">
                                  ×{t.multiplier}
                                </span>
                              </OptionCard>
                            ))}
                          </div>
                        </>
                      )}

                      {step === 4 && (
                        <>
                          <h2 className="text-xl font-extrabold">Post-launch support</h2>
                          <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400">
                            Warranty is always included. AMC covers the year after that.
                          </p>
                          <div className="mt-6 grid gap-3">
                            {quoteOptions.supportPlans.map((s) => (
                              <OptionCard
                                key={s.id}
                                active={config.support === s.id}
                                onClick={() => pick('support', s.id)}
                                className="flex items-center justify-between gap-4"
                              >
                                <span className="text-sm font-bold">{s.label}</span>
                                <span className="shrink-0 text-sm font-bold text-brand-500">
                                  {s.cost ? `+${formatINR(s.cost)}` : 'Included'}
                                </span>
                              </OptionCard>
                            ))}
                          </div>
                        </>
                      )}

                      {step === 5 && (
                        <>
                          <h2 className="text-xl font-extrabold">Your indicative estimate</h2>
                          <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-400">
                            Based on the configuration on the right. A formal quotation follows
                            discovery.
                          </p>

                          <div className="mt-6 rounded-2xl bg-brand-gradient p-[1.5px]">
                            <div className="rounded-[calc(1rem-1px)] bg-white p-7 text-center dark:bg-ink-900">
                              <p className="text-xs font-bold uppercase tracking-wider text-ink-400">
                                Estimated range
                              </p>
                              <p className="gradient-text mt-3 font-display text-3xl font-extrabold sm:text-4xl">
                                {formatINR(estimate.low)} – {formatINR(estimate.high)}
                              </p>
                              <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">
                                approximately {estimate.weeks} weeks · excl. GST
                              </p>
                            </div>
                          </div>

                          <div className="mt-6 space-y-2.5">
                            <div className="flex justify-between text-sm">
                              <span className="text-ink-500 dark:text-ink-400">Build cost</span>
                              <span className="font-semibold">{formatINR(estimate.build)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-ink-500 dark:text-ink-400">
                                {estimate.support.label}
                              </span>
                              <span className="font-semibold">
                                {estimate.support.cost ? formatINR(estimate.support.cost) : 'Included'}
                              </span>
                            </div>
                            <div className="flex justify-between border-t border-ink-200 pt-2.5 text-sm dark:border-white/10">
                              <span className="text-ink-500 dark:text-ink-400">GST @ 18%</span>
                              <span className="font-semibold">{formatINR(estimate.gst)}</span>
                            </div>
                            <div className="flex justify-between border-t border-ink-200 pt-2.5 dark:border-white/10">
                              <span className="font-bold">Total incl. GST</span>
                              <span className="gradient-text font-display text-lg font-extrabold">
                                {formatINR(estimate.total + estimate.gst)}
                              </span>
                            </div>
                          </div>

                          <div className="mt-7 rounded-2xl border border-ink-200 p-5 dark:border-white/10">
                            <p className="text-sm font-semibold">
                              Email me the detailed breakdown
                            </p>
                            <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                              <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@company.com"
                                aria-label="Email for estimate"
                                className="field flex-1"
                              />
                              <button type="button" onClick={saveEstimate} disabled={saving} className="btn-primary shrink-0">
                                <Download size={15} /> {saving ? 'Sending...' : 'Send it'}
                              </button>
                            </div>
                          </div>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* nav */}
                <div className="flex items-center justify-between gap-3 border-t border-ink-200 p-5 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    disabled={step === 0}
                    className="btn-ghost btn-sm"
                  >
                    <ArrowLeft size={14} /> Back
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setConfig(INITIAL);
                      setStep(0);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-400 transition hover:text-brand-500"
                  >
                    <RotateCcw size={13} /> Reset
                  </button>

                  {step < STEPS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                      className="btn-primary btn-sm"
                    >
                      Continue <ArrowRight size={14} />
                    </button>
                  ) : (
                    <Link to="/contact" className="btn-primary btn-sm">
                      Talk to us <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* live summary */}
          <div className="lg:col-span-4">
            <Reveal direction="left">
              <div className="surface sticky top-24 p-6">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-500">
                  <Sparkles size={13} /> Live estimate
                </p>

                <p className="gradient-text mt-4 font-display text-3xl font-extrabold">
                  {formatINR(estimate.low)}
                </p>
                <p className="text-sm text-ink-400">to {formatINR(estimate.high)} · excl. GST</p>

                <div className="mt-5 flex gap-2">
                  <span className="chip flex-1 justify-center py-2">{estimate.weeks} weeks</span>
                  <span className="chip flex-1 justify-center py-2">
                    {estimate.features.length} features
                  </span>
                </div>

                <dl className="mt-6 space-y-3 border-t border-ink-200 pt-5 text-sm dark:border-white/10">
                  {[
                    ['Type', estimate.type.label],
                    ['Scale', estimate.scale.label],
                    ['Design', estimate.design.label],
                    ['Pace', estimate.pace.label],
                    ['Support', estimate.support.label],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-start justify-between gap-4">
                      <dt className="text-ink-400">{k}</dt>
                      <dd className="text-right font-semibold text-ink-700 dark:text-ink-200">{v}</dd>
                    </div>
                  ))}
                </dl>

                {estimate.features.length > 0 && (
                  <div className="mt-5 border-t border-ink-200 pt-5 dark:border-white/10">
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-400">
                      Selected features
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {estimate.features.map((f) => (
                        <span key={f.id} className="chip">
                          {f.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <p className="mt-6 text-xs leading-relaxed text-ink-400">
                  This is an indicative range for planning, not a quotation. Final pricing follows a
                  short discovery and is itemised by module.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
