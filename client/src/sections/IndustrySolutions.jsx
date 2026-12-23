import SectionHeading from '../components/SectionHeading';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import Icon from '../components/Icon';
import { industries } from '../data/site';

export default function IndustrySolutions() {
  return (
    <section className="section bg-ink-50/60 dark:bg-white/[0.02]">
      <div className="container">
        <SectionHeading
          eyebrow="Industry solutions"
          title="Software for the way"
          highlight="your industry works"
          description="Start with the process you want to improve. These are example workflows to explore together, not claims of delivered client projects."
        />

        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <RevealItem key={industry.name}>
              <article className="surface card-hover h-full p-5 sm:p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-300">
                  <Icon name={industry.icon} size={21} />
                </span>
                <h3 className="mt-4 text-lg font-bold">{industry.name}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-600 dark:text-ink-300">
                  {industry.description}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
