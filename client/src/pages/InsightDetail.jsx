import { Navigate, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CtaBand } from '../sections/Closing';
import { getInsight } from '../data/insights';

export default function InsightDetail() {
  const { slug } = useParams();
  const insight = getInsight(slug);

  if (!insight) return <Navigate to="/insights" replace />;

  return (
    <>
      <Seo title={insight.title} description={insight.excerpt} />

      <PageHeader
        eyebrow={insight.category}
        title={insight.title}
        description={insight.excerpt}
        crumbs={[{ label: 'Insights', to: '/insights' }, { label: insight.title }]}
      />

      <section className="pb-10">
        <div className="container max-w-4xl">
          <Reveal>
            <figure className="overflow-hidden rounded-3xl border border-ink-200 dark:border-white/10">
              <img
                src={insight.image}
                alt={insight.imageAlt}
                className="aspect-[16/10] w-full object-cover sm:aspect-[16/8]"
              />
            </figure>
          </Reveal>

          <article className="mx-auto mt-10 max-w-3xl space-y-9">
            {insight.sections.map((section) => (
              <Reveal key={section.heading}>
                <section>
                  <h2 className="text-2xl font-extrabold sm:text-3xl">{section.heading}</h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-[15px] leading-[1.85] text-ink-600 dark:text-ink-300"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </article>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
