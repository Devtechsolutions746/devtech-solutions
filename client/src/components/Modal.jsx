import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useLockBodyScroll, useOnKey } from '../lib/hooks';

export default function Modal({ open, onClose, title, subtitle, children, size = 'md' }) {
  useLockBodyScroll(open);
  useOnKey('Escape', onClose, open);

  const width = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  }[size];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-end justify-center p-0 sm:items-center sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-ink-950/50 backdrop-blur-md"
            onClick={onClose}
            role="presentation"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className={`relative flex max-h-[92vh] w-full ${width} flex-col overflow-hidden rounded-t-3xl border
              border-white/70 bg-white/80 shadow-lift backdrop-blur-2xl backdrop-saturate-150 sm:rounded-2xl dark:border-white/10 dark:bg-ink-900/90`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink-200 p-5 dark:border-white/10">
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                {subtitle && (
                  <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="shrink-0 rounded-lg p-1.5 text-ink-400 transition hover:bg-ink-100 hover:text-ink-800 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="overflow-y-auto p-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
