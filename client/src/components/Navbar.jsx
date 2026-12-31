import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Phone, Search, X } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import SearchPalette from './SearchPalette';
import { navLinks, site } from '../data/site';
import { useLockBodyScroll, useScrolled } from '../lib/hooks';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const scrolled = useScrolled(16);
  const { pathname } = useLocation();

  useLockBodyScroll(open);
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const linkClass = ({ isActive }) =>
    `relative rounded-lg px-3 py-2 text-[14px] font-semibold transition-colors ${
      isActive
        ? 'text-brand-600 dark:text-brand-300'
        : 'text-ink-600 hover:text-ink-900 dark:text-ink-300 dark:hover:text-white'
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/60 bg-white/60 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_1px_0_0_rgba(255,255,255,0.4)] dark:border-white/10 dark:bg-ink-950/60'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="container flex h-[72px] items-center justify-between gap-4">
          <Logo variant="lockup" height={38} />

          <div className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-gradient"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search the site"
              className="hidden h-9 items-center gap-2 rounded-xl border border-ink-200 bg-white px-3 text-[13px]
                text-ink-400 transition hover:border-brand-400 hover:text-brand-600 md:inline-flex
                dark:border-white/10 dark:bg-white/5 dark:hover:text-white"
            >
              <Search size={15} />
              <span>Search</span>
              <kbd className="ml-2 rounded border border-ink-200 px-1.5 py-0.5 font-mono text-[10px] dark:border-white/15">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />

            <a
              href={`tel:${site.phone.replace(/\s/g, '')}`}
              aria-label="Call DevTech Solutions"
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-ink-200 bg-white
                text-ink-600 transition hover:border-brand-400 hover:text-brand-600 sm:inline-flex
                dark:border-white/10 dark:bg-white/5 dark:text-ink-300 dark:hover:text-white"
            >
              <Phone size={16} />
            </a>

            <Link to="/contact" className="btn-primary btn-sm hidden sm:inline-flex">
              Start a project
              <ArrowRight size={15} />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-ink-200
                bg-white text-ink-700 lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-white"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/60 bg-white/70 backdrop-blur-2xl backdrop-saturate-150 lg:hidden dark:border-white/10 dark:bg-ink-950/80"
            >
              <div className="container flex flex-col gap-1 py-4">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition ${
                          isActive
                            ? 'bg-brand-500/10 text-brand-600 dark:text-brand-300'
                            : 'text-ink-700 hover:bg-ink-50 dark:text-ink-200 dark:hover:bg-white/5'
                        }`
                      }
                    >
                      {link.label}
                      <ArrowRight size={15} className="opacity-50" />
                    </NavLink>
                  </motion.div>
                ))}

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setSearchOpen(true);
                    }}
                    className="btn-ghost"
                  >
                    <Search size={15} /> Search
                  </button>
                  <Link to="/contact" className="btn-primary">
                    Start a project
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
