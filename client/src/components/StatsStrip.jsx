import { companyStats } from '../data/site';

export default function StatsStrip() {
  return (
    <section aria-label="Company metrics" className="pb-8">
      <div className="container">
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {companyStats.map((stat) => (
            <div
              key={stat.label}
              className="surface px-3 py-5 text-center sm:px-5"
            >
              <dt className="gradient-text font-display text-2xl font-extrabold sm:text-3xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-xs leading-snug text-ink-600 dark:text-ink-300 sm:text-sm">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
