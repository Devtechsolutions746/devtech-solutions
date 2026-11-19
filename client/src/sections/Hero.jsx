import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, PlayCircle, Sparkles } from 'lucide-react';
import { stats } from '../data/site';
import CountUp from '../components/CountUp';

const ROTATING = ['software products', 'AI platforms', 'mobile apps', 'cloud systems', 'ERP suites'];

const CODE = [
  { t: 'const', c: 'text-accent-rose' },
  { t: ' partner ', c: 'text-ink-200' },
  { t: '=', c: 'text-ink-400' },
  { t: ' await ', c: 'text-accent-rose' },
  { t: 'devtech', c: 'text-brand-300' },
  { t: '.', c: 'text-ink-400' },
  { t: 'build', c: 'text-accent-lime' },
  { t: '({', c: 'text-ink-400' },
];

export default function Hero() {
  const [word, setWord] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setWord((w) => (w + 1) % ROTATING.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_50%_0%,#000,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand-soft blur-3xl" />
      <motion.div
        className="pointer-events-none absolute right-[8%] top-28 hidden h-32 w-32 rounded-3xl bg-gradient-to-br from-brand-500/30 to-accent-blue/30 blur-xl lg:block"
        animate={{ y: [0, -22, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-24 left-[6%] hidden h-24 w-24 rounded-full bg-gradient-to-br from-accent-green/30 to-accent-lime/30 blur-xl lg:block"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="container relative grid items-center gap-14 lg:grid-cols-12">
        {/* copy */}
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            <Sparkles size={12} />
            Trusted by 38+ teams across 14 countries
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.1rem]"
          >
            We build{' '}
            <span className="relative inline-block align-top">
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.45 }}
                className="gradient-text inline-block"
              >
                {ROTATING[word]}
              </motion.span>
            </span>
            <br />
            that actually ship.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-500 md:text-lg dark:text-ink-400"
          >
            DevTech Solutions is a senior engineering team that turns messy business problems into
            production software. Scoped honestly, built in two-week sprints, handed over with
            everything you need to own it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link to="/contact" className="btn-primary">
              Start a project <ArrowRight size={16} />
            </Link>
            <Link to="/quote" className="btn-ghost">
              <PlayCircle size={16} /> Estimate your build
            </Link>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] text-ink-500 dark:text-ink-400"
          >
            {['Free 30-min consult', 'You own the source code', 'Fortnightly sprint demos'].map(
              (point) => (
                <li key={point} className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-accent-green" />
                  {point}
                </li>
              ),
            )}
          </motion.ul>
        </div>

        {/* visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="relative rounded-2xl border border-white/10 bg-ink-900 shadow-lift">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-accent-rose" />
              <span className="h-3 w-3 rounded-full bg-accent-amber" />
              <span className="h-3 w-3 rounded-full bg-accent-green" />
              <span className="ml-3 font-mono text-[11px] text-ink-500">devtech.config.ts</span>
            </div>

            <div className="space-y-2 p-5 font-mono text-[12.5px] leading-6 md:text-[13px]">
              <p className="text-ink-600">{'// your next release, scoped properly'}</p>
              <p className="flex flex-wrap whitespace-pre">
                {CODE.map((chunk, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 + i * 0.07 }}
                    className={chunk.c}
                  >
                    {chunk.t}
                  </motion.span>
                ))}
              </p>
              {[
                ['  discovery:', " 'BRD + prototype',"],
                ['  delivery:', " 'two-week sprints',"],
                ['  stack:', " ['React', 'Node', 'AI'],"],
                ['  ownership:', " 'yours, always',"],
                ['  warranty:', ' 90'],
              ].map(([k, v], i) => (
                <motion.p
                  key={k}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 + i * 0.12 }}
                >
                  <span className="text-brand-300">{k}</span>
                  <span className="text-accent-lime">{v}</span>
                </motion.p>
              ))}
              <p className="text-ink-400">{'});'}</p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.9 }}
                className="flex items-center gap-2 pt-2 text-accent-green"
              >
                <CheckCircle2 size={14} /> build succeeded in 2.4s
              </motion.p>
            </div>
          </div>

          {/* floating stat card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="glass absolute -bottom-10 right-4 hidden w-56 p-4 shadow-lift sm:block"
          >
            <p className="text-xs text-ink-400">Average client rating</p>
            <p className="mt-1 flex items-baseline gap-1">
              <span className="gradient-text text-3xl font-extrabold">4.9</span>
              <span className="text-sm text-ink-400">/ 5.0</span>
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-200 dark:bg-white/10">
              <motion.div
                className="h-full rounded-full bg-brand-gradient"
                initial={{ width: 0 }}
                animate={{ width: '98%' }}
                transition={{ duration: 1.4, delay: 1.1 }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* stats row */}
      <div className="container relative mt-20">
        <div className="surface grid grid-cols-2 divide-ink-200 overflow-hidden md:grid-cols-4 md:divide-x dark:divide-white/10">
          {stats.map((s) => (
            <div key={s.label} className="px-6 py-7 text-center">
              <p className="gradient-text font-display text-3xl font-extrabold md:text-4xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1.5 text-[13px] text-ink-500 dark:text-ink-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
