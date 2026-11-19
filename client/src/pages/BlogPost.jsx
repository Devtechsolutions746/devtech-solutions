import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, Link2 } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { PostCard } from '../sections/BlogTeaser';
import { CtaBand } from '../sections/Closing';
import { getPost, posts } from '../data/posts';
import { formatDate } from '../lib/utils';
import { useCopy } from '../lib/hooks';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  const [copied, copy] = useCopy();

  if (!post) return <Navigate to="/blog" replace />;

  const more = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Seo title={post.title} description={post.excerpt} />

      <PageHeader
        eyebrow={`${post.category} · ${post.readTime} min read`}
        title={post.title}
        description={post.excerpt}
        crumbs={[{ label: 'Insights', to: '/blog' }, { label: post.title }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white">
              {post.author.split(' ').map((n) => n[0]).join('')}
            </span>
            <span className="text-sm">
              <span className="block font-semibold text-ink-800 dark:text-ink-100">
                {post.author}
              </span>
              <span className="block text-xs text-ink-400">{formatDate(post.date)}</span>
            </span>
          </span>

          <span className="chip px-3 py-1.5">
            <Clock size={13} /> {post.readTime} min
          </span>

          <button
            type="button"
            onClick={() => copy(window.location.href)}
            className="btn-ghost btn-sm"
          >
            {copied ? <Check size={14} /> : <Link2 size={14} />}
            {copied ? 'Link copied' : 'Copy link'}
          </button>
        </div>
      </PageHeader>

      <article className="pb-8">
        <div className="container">
          <Reveal>
            <div className={`aspect-[21/9] overflow-hidden rounded-3xl bg-gradient-to-br ${post.cover}`}>
              <div className="h-full w-full bg-grid bg-grid opacity-25" />
            </div>
          </Reveal>

          <div className="mx-auto mt-14 max-w-3xl">
            {post.body.map((block, i) => (
              <Reveal key={block.h} delay={Math.min(i * 0.05, 0.2)}>
                <section className="mb-10">
                  <h2 className="text-2xl font-extrabold leading-snug md:text-[1.75rem]">
                    {block.h}
                  </h2>
                  <p className="mt-4 text-[15.5px] leading-[1.9] text-ink-600 md:text-base dark:text-ink-300">
                    {block.p}
                  </p>
                </section>
              </Reveal>
            ))}

            <Reveal>
              <div className="flex flex-wrap items-center gap-2 border-t border-ink-200 pt-8 dark:border-white/10">
                <span className="text-xs font-bold uppercase tracking-wider text-ink-400">
                  Tagged
                </span>
                {post.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-10">
              <div className="surface flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-bold">Working on something similar?</p>
                  <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
                    We are happy to review your approach - no pitch attached.
                  </p>
                </div>
                <Link to="/contact" className="btn-primary shrink-0">
                  Talk to an engineer <ArrowRight size={15} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </article>

      <section className="section">
        <div className="container">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Keep reading</h2>
            <Link to="/blog" className="btn-ghost btn-sm">
              <ArrowLeft size={14} /> All insights
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {more.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
