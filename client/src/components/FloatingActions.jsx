import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrolled } from '../lib/hooks';
import { site } from '../data/site';

export default function FloatingActions() {
  const visible = useScrolled(420);
  const mobileVisible = useScrolled(600);
  return (
    <>
      <div className="fixed bottom-20 right-5 z-[60] hidden flex-col gap-3 md:flex">
        <AnimatePresence>
          {visible && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.6, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6, y: 10 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="glass inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/60 text-ink-700 shadow-lift transition hover:text-brand-500 dark:border-white/15 dark:text-white"
            >
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {mobileVisible && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 z-[60] grid min-h-16 grid-cols-2 gap-2 border-t border-white/60 bg-white/70 p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-lift backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-ink-950/80 md:hidden"
          >
            <a
              href={`tel:${site.phone.replace(/\s/g, '')}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-ink-200 px-4 text-sm font-semibold text-ink-800 dark:border-white/15 dark:text-white"
            >
              <Phone size={16} aria-hidden="true" />
              Call
            </a>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white"
            >
              Contact
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
