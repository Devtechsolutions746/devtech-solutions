import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, featured = false }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      className={`surface card-hover group relative flex flex-col overflow-hidden ${
        featured ? 'lg:flex-row' : ''
      }`}
    >
      {project.image ? (
        <div
          className={`relative overflow-hidden bg-gradient-to-br ${project.cover} ${
            featured ? 'aspect-[16/10] lg:aspect-[4/3] lg:w-[46%]' : 'aspect-[16/10]'
          }`}
        >
          <img
            src={project.image}
            alt={project.imageAlt || ''}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-grid bg-grid opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-transparent" />

          <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
            {project.category}
          </span>
          {project.imageLabel && (
            <span className="absolute bottom-4 right-4 rounded-full bg-ink-950/65 px-3 py-1 text-[10px] font-semibold text-white/90 backdrop-blur">
              {project.imageLabel}
            </span>
          )}
          {(project.year || project.duration) && (
            <span className="absolute bottom-4 left-4 text-xs font-semibold text-white/85">
              {[project.year, project.duration].filter(Boolean).join(' · ')}
            </span>
          )}
        </div>
      ) : (
        project.screenshotUnavailable && (
          <p className="border-b border-ink-200 bg-ink-50 px-6 py-3 text-xs leading-relaxed text-ink-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-ink-300">
            {project.screenshotUnavailable}
          </p>
        )
      )}

      {/* Body */}
      <div className={`flex flex-1 flex-col p-6 ${featured ? 'lg:p-8' : ''}`}>
        <p className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
          {project.client}
        </p>
        <h3
          className={`mt-2 font-bold transition-colors group-hover:text-brand-600 dark:group-hover:text-brand-300 ${
            featured ? 'text-2xl' : 'text-lg'
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-ink-400">{project.tagline}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
          {project.summary}
        </p>

        {featured && (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.metrics.slice(0, 4).map((m) => (
              <div key={m.label} className="rounded-xl bg-ink-50 p-3 dark:bg-white/5">
                <p className="gradient-text text-lg font-extrabold">{m.value}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-ink-400">{m.label}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-ink-200 pt-4 dark:border-white/10">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, featured ? 5 : 3).map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink-100 text-ink-500 transition-all group-hover:bg-brand-gradient group-hover:text-white dark:bg-white/5 dark:text-ink-300">
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}
