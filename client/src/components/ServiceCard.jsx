import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Icon from './Icon';
import { compactINR } from '../lib/utils';

export default function ServiceCard({ service, index = 0 }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="surface card-hover group relative flex h-full flex-col overflow-hidden p-6"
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

      <div className="relative mt-5 flex flex-wrap gap-1.5">
        {service.stack.slice(0, 4).map((tech) => (
          <span key={tech} className="chip">
            {tech}
          </span>
        ))}
      </div>

      <div className="relative mt-5 flex items-center justify-between border-t border-ink-200 pt-4 dark:border-white/10">
        <span className="text-xs text-ink-400">
          From <span className="font-bold text-ink-700 dark:text-ink-200">{compactINR(service.startingAt)}</span>
          <span className="mx-1.5">·</span>
          {service.duration}
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-ink-100 text-ink-500 transition-all group-hover:bg-brand-gradient group-hover:text-white dark:bg-white/5 dark:text-ink-300">
          <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  );
}
