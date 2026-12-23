import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, SearchX } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import HorizontalSlider from '../components/HorizontalSlider';
import Reveal from '../components/Reveal';
import { CtaBand } from '../sections/Closing';
import { categories, projects } from '../data/projects';

export default function Work() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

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
        title="Selected Work"
        description="Explore selected live products and project work by DevTech Solutions."
      />

      <PageHeader
        eyebrow="Live demos & case studies"
        title="Explore the work,"
        highlight="then see it live"
        description="Browse project-specific case studies, screenshots and live website links. This is the home for DevTech demos and portfolio work."
        crumbs={[{ label: 'Work' }]}
      />

      <section className="pb-6">
        <div className="container">
          <Reveal>
            <div className="surface flex min-w-0 flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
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

              <div className="flex min-w-0 items-center gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects or tech..."
                  aria-label="Search projects"
                  className="field min-w-0 flex-1 py-2 text-[13px] md:flex-none md:w-60"
                />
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
            <div className="mt-8">
              <HorizontalSlider label="Project case studies">
                {filtered.map((project) => (
                  <div
                    key={project.slug}
                    className="flex h-[660px] w-[min(84vw,360px)] flex-none snap-start flex-col sm:h-[680px] sm:w-[360px]"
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
                  </div>
                ))}
              </HorizontalSlider>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
