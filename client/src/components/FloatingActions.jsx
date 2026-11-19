import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { useScrolled } from '../lib/hooks';
import { site } from '../data/site';

export default function FloatingActions() {
  const visible = useScrolled(420);

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-3">
      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
          "Hi DevTech Solutions, I'd like to discuss a project.",
        )}`}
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
  );
}
