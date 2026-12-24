import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Reveal from './Reveal';

export default function PageHeader({ eyebrow, title, highlight, description, crumbs = [], children, aside }) {
  return (
    <section className="relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid opacity-[0.55] [mask-image:radial-gradient(ellipse_at_top,#000,transparent_72%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-brand-soft blur-3xl" />

      <div className="container relative">
        {crumbs.length > 0 && (
          <Reveal direction="none">
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-ink-400">
              <Link to="/" className="transition hover:text-brand-600 dark:hover:text-brand-300">
                Home
              </Link>
              {crumbs.map((c) => (
                <span key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight size={12} />
                  {c.to ? (
                    <Link to={c.to} className="transition hover:text-brand-600 dark:hover:text-brand-300">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="max-w-[55vw] truncate font-medium text-ink-600 dark:text-ink-300">
                      {c.label}
                    </span>
                  )}
                </span>
              ))}
            </nav>
          </Reveal>
        )}

        <div className={aside ? 'grid items-center gap-10 lg:grid-cols-12 lg:gap-8' : ''}>
          <div className={aside ? 'lg:col-span-6' : 'max-w-3xl'}>
            {eyebrow && (
              <Reveal direction="none">
                <span className="eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-gradient" />
                  {eyebrow}
                </span>
              </Reveal>
            )}

            <Reveal delay={0.05}>
              <h1 className="mt-5 text-display font-extrabold tracking-tight">
                {title} {highlight && <span className="gradient-text">{highlight}</span>}
              </h1>
            </Reveal>

            {description && (
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-500 md:text-lg dark:text-ink-400">
                  {description}
                </p>
              </Reveal>
            )}

            {children && (
              <Reveal delay={0.15}>
                <div className="mt-8">{children}</div>
              </Reveal>
            )}
          </div>

          {aside && <div className="lg:col-span-6">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
