import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, LayoutGrid, Rows3, SearchX } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import { CtaBand } from '../sections/Closing';
import { categories, projects } from '../data/projects';

export default function Work() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [dense, setDense] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchQuery =
        !q ||
        `${p.title} ${p.client} ${p.summary} ${p.stack.join(' ')}`.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <>
      <Seo
        title="Our Work"
        description="Case studies from healthcare, fintech, logistics, SaaS and AI projects delivered by DevTech Solutions."
      />

      <PageHeader
        eyebrow="Case studies"
        title="Work we can"
        highlight="talk about"
        description="Each case study states the problem, the approach and the measurable result. No vanity metrics."
        crumbs={[{ label: 'Work' }]}
      />

      <section className="pb-6">
        <div className="container">
          <Reveal>
            <div className="surface flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`relative shrink-0 rounded-lg px-3.5 py-2 text-[13px] font-semibold transition ${
                      cat === category
                        ? 'text-white'
                        : 'text-ink-500 hover:text-ink-900 dark:text-ink-400 dark:hover:text-white'
                    }`}
                  >
                    {cat === category && (
                      <motion.span
                        layoutId="work-pill"
                        className="absolute inset-0 rounded-lg bg-brand-gradient"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">{cat}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects or tech..."
                  aria-label="Search projects"
                  className="field py-2 text-[13px] md:w-60"
                />
                <button
                  type="button"
                  onClick={() => setDense((d) => !d)}
                  aria-label={dense ? 'Comfortable layout' : 'Compact layout'}
                  className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink-200 text-ink-500 transition hover:border-brand-400 hover:text-brand-600 lg:inline-flex dark:border-white/10 dark:text-ink-400 dark:hover:text-white"
                >
                  {dense ? <Rows3 size={16} /> : <LayoutGrid size={16} />}
                </button>
              </div>
            </div>
          </Reveal>

          <p className="mt-5 text-sm text-ink-400">
            Showing <span className="font-bold text-ink-700 dark:text-ink-200">{filtered.length}</span>{' '}
            of {projects.length} projects
          </p>

          {filtered.length === 0 ? (
            <div className="surface mt-8 flex flex-col items-center gap-3 px-6 py-20 text-center">
              <SearchX size={36} className="text-ink-300" />
              <p className="text-lg font-bold">No projects match that filter</p>
              <p className="max-w-sm text-sm text-ink-500 dark:text-ink-400">
                Try a different category or clear the search box.
              </p>
              <button
                type="button"
                className="btn-ghost btn-sm mt-2"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <motion.div
              layout
              className={`mt-8 grid gap-6 ${
                dense ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
                >
                  <ProjectCard project={project} />
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost mt-3 w-full"
                    >
                      Visit live website <ArrowUpRight size={15} />
                    </a>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
