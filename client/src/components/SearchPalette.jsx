import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, Briefcase, CornerDownLeft, FileText, Layers, Search, X,
} from 'lucide-react';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { posts } from '../data/posts';
import { jobs } from '../data/team';
import { useLockBodyScroll } from '../lib/hooks';

const GROUP_ICON = {
  Service: Layers,
  Work: Briefcase,
  Insight: FileText,
  Career: Briefcase,
};

export default function SearchPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useLockBodyScroll(open);

  const index = useMemo(
    () => [
      ...services.map((s) => ({
        group: 'Service', title: s.title, sub: s.tagline, to: `/services/${s.slug}`,
      })),
      ...projects.map((p) => ({
        group: 'Work', title: p.title, sub: `${p.client} · ${p.category}`, to: `/work/${p.slug}`,
      })),
      ...posts.map((p) => ({
        group: 'Insight', title: p.title, sub: `${p.category} · ${p.readTime} min read`, to: `/blog/${p.slug}`,
      })),
      ...jobs.map((j) => ({
        group: 'Career', title: j.title, sub: `${j.department} · ${j.location}`, to: '/careers',
      })),
    ],
    [],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 7);
    return index
      .filter((item) => `${item.title} ${item.sub} ${item.group}`.toLowerCase().includes(q))
      .slice(0, 12);
  }, [query, index]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => setCursor(0), [query]);

  const go = (item) => {
    if (!item) return;
    onClose();
    navigate(item.to);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setCursor((c) => (c + 1) % Math.max(results.length, 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setCursor((c) => (c - 1 + results.length) % Math.max(results.length, 1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      go(results[cursor]);
    } else if (event.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
            onClick={onClose}
            role="presentation"
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-lift dark:border-white/10 dark:bg-ink-900"
            role="dialog"
            aria-modal="true"
            aria-label="Site search"
          >
            <div className="flex items-center gap-3 border-b border-ink-200 px-4 dark:border-white/10">
              <Search size={18} className="text-ink-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search services, work, insights, roles..."
                className="h-14 flex-1 bg-transparent text-[15px] text-ink-800 outline-none placeholder:text-ink-400 dark:text-white"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-ink-400 transition hover:bg-ink-100 hover:text-ink-700 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <p className="px-4 py-10 text-center text-sm text-ink-500">
                  No matches for <span className="font-semibold">&ldquo;{query}&rdquo;</span>
                </p>
              )}

              {results.map((item, i) => {
                const GroupIcon = GROUP_ICON[item.group] || Layers;
                return (
                  <button
                    key={`${item.group}-${item.title}`}
                    type="button"
                    onMouseEnter={() => setCursor(i)}
                    onClick={() => go(item)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      i === cursor
                        ? 'bg-brand-500/10 text-ink-900 dark:text-white'
                        : 'text-ink-600 hover:bg-ink-50 dark:text-ink-300 dark:hover:bg-white/5'
                    }`}
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink-100 text-ink-500 dark:bg-white/5 dark:text-ink-400">
                      <GroupIcon size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{item.title}</span>
                      <span className="block truncate text-xs text-ink-400">{item.sub}</span>
                    </span>
                    <span className="hidden shrink-0 text-[10px] font-bold uppercase tracking-wider text-ink-400 sm:block">
                      {item.group}
                    </span>
                    <ArrowRight size={14} className="shrink-0 text-ink-400" />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-ink-200 px-4 py-2.5 text-[11px] text-ink-400 dark:border-white/10">
              <span className="flex items-center gap-1.5">
                <CornerDownLeft size={12} /> to open
              </span>
              <span>↑ ↓ to navigate · Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
