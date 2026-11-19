import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { PostCard } from '../sections/BlogTeaser';
import { CtaBand } from '../sections/Closing';
import { postCategories, posts } from '../data/posts';
import { useDebounced } from '../lib/hooks';

export default function Blog() {
  const [category, setCategory] = useState('All');
  const [raw, setRaw] = useState('');
  const query = useDebounced(raw, 220);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchQuery =
        !q || `${p.title} ${p.excerpt} ${p.tags.join(' ')} ${p.author}`.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <>
      <Seo
        title="Insights"
        description="Engineering, AI, design and delivery notes from the DevTech Solutions team."
      />

      <PageHeader
        eyebrow="Insights"
        title="What we have learned"
        highlight="shipping software"
        description="No listicles. Long-form notes on estimation, AI in production, design systems and performance - written by the people doing the work."
        crumbs={[{ label: 'Insights' }]}
      />

      <section className="pb-6">
        <div className="container">
          <Reveal>
            <div className="surface flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
              <div className="no-scrollbar flex gap-2 overflow-x-auto">
                {postCategories.map((cat) => (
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
                        layoutId="blog-pill"
                        className="absolute inset-0 rounded-lg bg-brand-gradient"
                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">{cat}</span>
                  </button>
                ))}
              </div>

              <input
                value={raw}
                onChange={(e) => setRaw(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="field py-2 text-[13px] md:w-60"
              />
            </div>
          </Reveal>

          {filtered.length === 0 ? (
            <div className="surface mt-8 flex flex-col items-center gap-3 px-6 py-20 text-center">
              <SearchX size={36} className="text-ink-300" />
              <p className="text-lg font-bold">Nothing published on that yet</p>
              <button
                type="button"
                className="btn-ghost btn-sm mt-2"
                onClick={() => {
                  setCategory('All');
                  setRaw('');
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post, i) => (
                <motion.div
                  key={post.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
                >
                  <PostCard post={post} />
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
