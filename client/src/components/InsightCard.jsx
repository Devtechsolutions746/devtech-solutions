import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function InsightCard({ insight }) {
  return (
    <Link
      to={`/insights/${insight.slug}`}
      className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-white/70 bg-white/60 shadow-card backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.04]"
    >
      <div className="aspect-[16/10] overflow-hidden bg-ink-100 dark:bg-white/5">
        <img
          src={insight.image}
          alt={insight.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
          {insight.category}
        </p>
        <h2 className="mt-2 text-lg font-bold transition-colors group-hover:text-brand-600 dark:group-hover:text-brand-300">
          {insight.title}
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
          {insight.excerpt}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 dark:text-brand-300">
          Read article <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  );
}
