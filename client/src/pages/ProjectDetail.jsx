import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, CalendarDays, Users } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import { CtaBand } from '../sections/Closing';
import { getProject, projects } from '../data/projects';

const STORY = [
  { key: 'challenge', label: 'The challenge', tone: 'text-accent-rose' },
  { key: 'approach', label: 'Our approach', tone: 'text-brand-600 dark:text-brand-300' },
  { key: 'outcome', label: 'The outcome', tone: 'text-accent-green' },
];

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) return <Navigate to="/work" replace />;

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const related = projects
    .filter((p) => p.slug !== slug && p.category === project.category)
    .slice(0, 3);

  return (
    <>
      <Seo title={project.title} description={project.summary} />

      <PageHeader
        eyebrow={[project.category, project.year].filter(Boolean).join(' · ')}
        title={project.title}
        description={project.summary}
        crumbs={[{ label: 'Work', to: '/work' }, { label: project.title }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          {project.client && (
            <span className="chip px-4 py-2">
              <Building2 size={14} /> {project.client}
            </span>
          )}
          {project.duration && (
            <span className="chip px-4 py-2">
              <CalendarDays size={14} /> {project.duration}
            </span>
          )}
          {project.team && (
            <span className="chip px-4 py-2">
              <Users size={14} /> {project.team}
            </span>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Visit live project <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </PageHeader>

      {project.image ? (
        <section className="pb-12">
          <div className="container">
            <Reveal>
              <div
                className={`relative aspect-[16/10] overflow-hidden rounded-3xl bg-gradient-to-br sm:aspect-[21/9] ${project.cover}`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt || ''}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-grid bg-grid opacity-25" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-transparent" />
                {project.imageLabel && (
                  <span className="absolute bottom-4 right-4 rounded-full bg-ink-950/65 px-3 py-1 text-[10px] font-semibold text-white/90 backdrop-blur">
                    {project.imageLabel}
                  </span>
                )}
              </div>
            </Reveal>

            {project.metrics.length > 0 && (
              <Reveal delay={0.08}>
                <div className="surface -mt-10 mx-auto grid max-w-4xl grid-cols-2 divide-ink-200 overflow-hidden md:grid-cols-4 md:divide-x dark:divide-white/10">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="px-5 py-6 text-center">
                      <p className="gradient-text font-display text-2xl font-extrabold md:text-3xl">
                        {m.value}
                      </p>
                      <p className="mt-1 text-[12px] leading-snug text-ink-500 dark:text-ink-400">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}
          </div>
        </section>
      ) : (
        project.screenshotUnavailable && (
          <section className="pb-12">
            <div className="container">
              <p className="rounded-xl border border-ink-200 bg-ink-50 px-5 py-4 text-sm leading-relaxed text-ink-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-ink-300">
                {project.screenshotUnavailable}
              </p>
            </div>
          </section>
        )
      )}

      {/* story */}
      <section className="pb-8">
        <div className="container grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {STORY.map((block, i) => (
              <Reveal key={block.key} delay={i * 0.06}>
                <div>
                  <p className={`text-xs font-bold uppercase tracking-[0.2em] ${block.tone}`}>
                    {block.label}
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.85] text-ink-600 md:text-base dark:text-ink-300">
                    {project[block.key]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-4">
            <Reveal direction="left">
              <div className="surface sticky top-24 p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-ink-400">
                  Services delivered
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {project.services.map((s) => (
                    <li key={s} className="flex items-start gap-2.5 text-sm text-ink-700 dark:text-ink-200">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient" />
                      {s}
                    </li>
                  ))}
                </ul>

                {project.stack.length > 0 && (
                  <>
                    <h3 className="mt-7 text-sm font-bold uppercase tracking-wider text-ink-400">
                      Technology
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </>
                )}

                <Link to="/contact" className="btn-primary mt-7 w-full">
                  Build something similar <ArrowRight size={15} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* next */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="flex items-center justify-between gap-4">
              <Link to="/work" className="btn-ghost btn-sm">
                <ArrowLeft size={14} /> All work
              </Link>
              <Link
                to={`/work/${next.slug}`}
                className="group flex items-center gap-3 text-right"
              >
                <span>
                  <span className="block text-xs text-ink-400">Next case study</span>
                  <span className="block font-bold transition-colors group-hover:text-brand-600 dark:group-hover:text-brand-300">
                    {next.title}
                  </span>
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ink-100 text-ink-500 transition-all group-hover:bg-brand-gradient group-hover:text-white dark:bg-white/5">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </div>
          </Reveal>

          {related.length > 0 && (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
