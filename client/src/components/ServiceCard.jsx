import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Icon from './Icon';

export default function ServiceCard({ service, index = 0 }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/70 bg-white/60 p-6 shadow-card backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.04]"
    >
      <span
        className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${service.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25`}
      />

      <div className="relative flex items-start justify-between">
        <span
          className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.accent} text-white shadow-glow`}
        >
          <Icon name={service.icon} size={22} />
        </span>
        <span className="font-mono text-xs text-ink-300 dark:text-ink-700">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="relative mt-5 text-lg font-bold transition-colors group-hover:text-brand-600 dark:group-hover:text-brand-300">
        {service.title}
      </h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
        {service.summary}
      </p>

      {service.startingPrice && (
        <p className="relative mt-4 text-sm font-semibold text-brand-700 dark:text-brand-300">
          Starts at {service.startingPrice}
        </p>
      )}

      <div className="relative mt-5 flex items-center justify-between border-t border-ink-200 pt-4 dark:border-white/10">
        <span className="text-sm font-semibold text-ink-700 dark:text-ink-200">Who it&apos;s for &amp; what&apos;s included</span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-ink-100 text-ink-500 transition-all group-hover:bg-brand-gradient group-hover:text-white dark:bg-white/5 dark:text-ink-300">
          <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  );
}
