import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { useScrolled } from '../lib/hooks';
import { site } from '../data/site';

export default function FloatingActions() {
  const visible = useScrolled(420);
  const mobileVisible = useScrolled(600);
  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hi DevTech Solutions, I'd like to discuss a project.",
  )}`;

  return (
    <>
      <div className="fixed bottom-5 right-5 z-[60] hidden flex-col gap-3 md:flex">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-green text-white shadow-lift transition hover:scale-105"
        >
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent-green/40" />
          <MessageCircle size={20} className="relative" />
        </a>

        <AnimatePresence>
          {visible && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.6, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6, y: 10 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="glass inline-flex h-12 w-12 items-center justify-center rounded-full text-ink-700 shadow-lift transition hover:text-brand-500 dark:text-white"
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
            className="fixed inset-x-0 bottom-0 z-[60] grid min-h-16 grid-cols-2 gap-2 border-t border-ink-200 bg-white/95 p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-lift backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/95 md:hidden"
          >
            <a
              href={`tel:${site.phone.replace(/\s/g, '')}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-ink-200 px-4 text-sm font-semibold text-ink-800 dark:border-white/15 dark:text-white"
            >
              <Phone size={16} aria-hidden="true" />
              Call
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent-green px-4 text-sm font-semibold text-white"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
