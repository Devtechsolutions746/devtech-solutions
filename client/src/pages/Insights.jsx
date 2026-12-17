import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import InsightCard from '../components/InsightCard';
import { CtaBand } from '../sections/Closing';
import { insights } from '../data/insights';

export default function Insights() {
  return (
    <>
      <Seo
        title="Insights"
        description="Practical notes on healthcare software workflows, product scoping and API integrations from DevTech Solutions."
      />

      <PageHeader
        eyebrow="Insights"
        title="Practical notes for"
        highlight="building software"
        description="Short, useful guides on planning, integrating and supporting digital products."
        crumbs={[{ label: 'Insights' }]}
      />

      <section className="pb-12">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight) => (
            <InsightCard key={insight.slug} insight={insight} />
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
