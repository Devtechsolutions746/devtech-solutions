import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, Sparkles } from 'lucide-react';

const capabilities = [
  'Custom ERP, CRM and business applications',
  'AI automation and connected workflows',
  'Web products from discovery through launch',
  'Cloud deployment and ongoing support',
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pb-20 md:pt-36 lg:pb-28 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_50%_0%,#000,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-36 top-0 h-[520px] w-[700px] rounded-full bg-brand-soft blur-3xl" />

      <div className="container relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            <Sparkles size={12} aria-hidden="true" />
            DEVTECH SOLUTIONS · CHHATRAPATI SAMBHAJINAGAR
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 max-w-3xl text-balance text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.06] tracking-[-0.045em]"
          >
            Build. Automate.
            <span className="gradient-text"> Scale.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mt-6 max-w-2xl text-base leading-7 text-ink-600 md:text-lg md:leading-8 dark:text-ink-300"
          >
            Digital transformation and software solutions for businesses ready to work smarter.
            From ERP and CRM to AI automation and cloud applications, we help teams move from
            business challenges to a practical next step.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-8 flex flex-col gap-3 min-[440px]:flex-row"
          >
            <Link to="/contact?service=free-consultation" className="btn-primary">
              Book a free consultation <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/services" className="btn-ghost">
              Explore services
            </Link>
          </motion.div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-600 dark:text-ink-300">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={16} className="shrink-0 text-accent-green" aria-hidden="true" />
              4+ years of software development experience
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="shrink-0 text-brand-600 dark:text-brand-300" aria-hidden="true" />
              Chhatrapati Sambhajinagar, Maharashtra
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative lg:col-span-5"
        >
          <div className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-brand-soft opacity-80 blur-2xl" />
          <div className="relative rounded-2xl border border-white/70 bg-white/60 p-6 shadow-lift backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.06] sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 dark:text-brand-300">
              Project support
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              From requirements to handover
            </h2>
            <ul className="mt-6 space-y-4">
              {capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-3 text-sm leading-6 text-ink-700 dark:text-ink-200"
                >
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-accent-green" aria-hidden="true" />
                  {capability}
                </li>
              ))}
            </ul>
            <p className="mt-7 border-t border-ink-200 pt-5 text-sm leading-6 text-ink-600 dark:border-white/10 dark:text-ink-300">
              Scope, deliverables and pricing are discussed before development starts.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
