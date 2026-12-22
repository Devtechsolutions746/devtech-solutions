import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, Sparkles } from 'lucide-react';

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
            Healthcare software · Chhatrapati Sambhajinagar
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 max-w-3xl text-balance text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.06] tracking-[-0.045em]"
          >
            Custom software for healthcare teams —
            <span className="gradient-text"> designed, shipped and supported.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mt-6 max-w-2xl text-base leading-7 text-ink-600 md:text-lg md:leading-8 dark:text-ink-300"
          >
            Healthcare and business web applications, API integrations and workflow automation —
            with project scope and deliverables agreed before development starts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-8 flex flex-col gap-3 min-[440px]:flex-row"
          >
            <Link to="/contact" className="btn-primary">
              Discuss your project <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/work" className="btn-ghost">
              See the work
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
          <Link
            to="/work/medisync-hospital-erp"
            aria-label="View the MediSync hospital management project"
            className="surface group relative block overflow-hidden rounded-2xl p-2 shadow-lift"
          >
            <div className="overflow-hidden rounded-xl bg-ink-100 dark:bg-ink-900">
              <img
                src="/images/projects/medisync-live.png"
                alt="MediSync hospital management application sign-in screen"
                width="1440"
                height="900"
                loading="eager"
                decoding="async"
                className="aspect-[16/11] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-3 py-4 sm:px-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">
                  Selected project
                </p>
                <p className="mt-1 font-semibold text-ink-900 dark:text-white">
                  MediSync Hospital Management System
                </p>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white dark:bg-white/10 dark:text-brand-200">
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </div>
            <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-ink-950/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
              Live product screenshot
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
