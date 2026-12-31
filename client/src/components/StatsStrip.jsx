import { companyStats } from '../data/site';

export default function StatsStrip() {
  return (
    <section aria-label="DevTech at a glance" className="pb-12 lg:pb-16">
      <div className="container">
        <dl className="grid gap-3 rounded-2xl border border-white/70 bg-white/60 py-6 shadow-card backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-3 sm:gap-6 sm:py-8">
          {companyStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-center px-2 py-2 text-center sm:px-4"
            >
              <dt
                className={`font-display font-bold tracking-tight text-ink-950 dark:text-white ${
                  stat.value.length > 10 ? 'text-lg sm:text-xl' : 'text-3xl sm:text-4xl'
                }`}
              >
                {stat.value}
              </dt>
              <dd className="mt-2 text-sm leading-snug text-ink-600 dark:text-ink-300">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
