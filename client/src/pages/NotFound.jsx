import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Search } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import { navLinks } from '../data/site';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you were looking for does not exist." />

      <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-24">
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-[700px] -translate-x-1/2 rounded-full bg-brand-soft blur-3xl" />

        <div className="container relative text-center">
          <Reveal direction="none">
            <p className="gradient-text font-display text-[7rem] font-extrabold leading-none sm:text-[10rem]">
              404
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              This page did not make the release
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mx-auto mt-4 max-w-md text-[15px] text-ink-500 dark:text-ink-400">
              The link may be outdated or mistyped. Here is the way back.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link to="/" className="btn-primary">
                <Home size={16} /> Back home
              </Link>
              <button type="button" onClick={() => window.history.back()} className="btn-ghost">
                <ArrowLeft size={15} /> Previous page
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-12">
              <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ink-400">
                <Search size={13} /> Popular destinations
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                {navLinks.map((link) => (
                  <Link key={link.to} to={link.to} className="chip px-4 py-2 transition hover:border-brand-400 hover:text-brand-600">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
