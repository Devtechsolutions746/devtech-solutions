import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

const capabilities = [
  'Healthcare web and software development',
  'API and database integrations',
  'AI automation and cloud deployment',
  'Live maintenance and performance optimization',
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_50%_0%,#000,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand-soft blur-3xl" />

      <div className="container relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            <Sparkles size={12} />
            Healthcare software and product engineering
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.1rem]"
          >
            Software that helps healthcare teams
            <span className="gradient-text"> get work done.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-600 md:text-lg dark:text-ink-300"
          >
            I build web and software products, connect APIs and databases, automate workflows with
            AI, and support products after launch. I bring 4+ years of software development
            experience across deployment, maintenance and performance optimization. Based in
            Chhatrapati Sambhajinagar, Maharashtra.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link to="/contact" className="btn-primary">
              Discuss your project <ArrowRight size={16} />
            </Link>
            <Link to="/work" className="btn-ghost">
              View selected work
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <div className="surface p-6 md:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
              How I can help
            </p>
            <h2 className="mt-3 text-2xl font-extrabold">From product idea to live support</h2>
            <ul className="mt-6 space-y-4">
              {capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300"
                >
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-accent-green" />
                  {capability}
                </li>
              ))}
            </ul>
            <p className="mt-7 border-t border-ink-200 pt-5 text-sm text-ink-600 dark:border-white/10 dark:text-ink-300">
              Work directly with the developer from discussion through delivery and ongoing care.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
