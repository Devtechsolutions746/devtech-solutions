import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { posts } from '../data/posts';
import { formatDate } from '../lib/utils';

export function PostCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="surface card-hover group flex h-full flex-col overflow-hidden">
      <div className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${post.cover}`}>
        <div className="absolute inset-0 bg-grid bg-grid opacity-25" />
        <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-ink-400">
          <span>{formatDate(post.date)}</span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> {post.readTime} min
          </span>
        </div>

        <h3 className="mt-3 text-[17px] font-bold leading-snug transition-colors group-hover:text-brand-600 dark:group-hover:text-brand-300">
          {post.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-ink-200 pt-4 text-xs dark:border-white/10">
          <span className="font-semibold text-ink-600 dark:text-ink-300">{post.author}</span>
          <span className="inline-flex items-center gap-1 font-bold text-brand-500">
            Read <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function BlogTeaser() {
  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Insights"
            title="Notes from"
            highlight="the delivery floor"
            description="Written by the people doing the work - on estimation, AI in production, design systems and performance."
            className="md:max-w-2xl"
          />
          <Reveal>
            <Link to="/blog" className="btn-ghost shrink-0">
              All insights <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
