import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import CountUp from '../components/CountUp';
import { CtaBand, TestimonialsSection } from '../sections/Closing';
import { WhyUs } from '../sections/TechStackSection';
import { site, stats, timeline } from '../data/site';
import { team } from '../data/team';

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="DevTech Solutions is a 28-person product engineering team in Sambhajinagar building software for clients across 14 countries."
      />

      <PageHeader
        eyebrow={`Est. ${site.founded}`}
        title="A team that would rather"
        highlight="be useful than impressive"
        description="We started in 2019 building internal tools for local manufacturers. Seven years later we ship products used by hospitals, lenders and logistics networks - with the same obsession about whether the thing actually works."
        crumbs={[{ label: 'About' }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn-primary">
            Talk to our team <ArrowRight size={16} />
          </Link>
          <Link to="/work" className="btn-ghost">
            See our work
          </Link>
        </div>
      </PageHeader>

      {/* stats */}
      <section className="pb-6">
        <div className="container">
          <Reveal>
            <div className="surface grid grid-cols-2 divide-ink-200 overflow-hidden md:grid-cols-4 md:divide-x dark:divide-white/10">
              {stats.map((s) => (
                <div key={s.label} className="px-6 py-7 text-center">
                  <p className="gradient-text font-display text-3xl font-extrabold md:text-4xl">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1.5 text-[13px] text-ink-500 dark:text-ink-400">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* story + timeline */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="Seven years,"
              highlight="one principle"
              description="Build the thing the client actually needs, say so when they are asking for the wrong thing, and hand over something they can run without us."
            />
            <Reveal delay={0.1} className="mt-8">
              <div className="surface p-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-ink-700 dark:text-ink-200">
                  <MapPin size={15} className="text-brand-500" /> Headquarters
                </p>
                <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">{site.location}</p>
                <p className="mt-4 text-sm text-ink-500 dark:text-ink-400">{site.hours}</p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="relative space-y-8 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-brand-500 before:via-accent-green before:to-transparent">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.07} direction="left">
                  <div className="relative flex gap-6">
                    <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-[11px] font-extrabold text-white shadow-glow">
                      {item.year.slice(2)}
                    </span>
                    <div className="surface flex-1 p-5">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-500">
                        {item.year}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WhyUs />

      {/* team */}
      <section className="section bg-ink-50/60 dark:bg-white/[0.02]">
        <div className="container">
          <SectionHeading
            eyebrow="The people"
            title="Senior engineers who"
            highlight="stay on your project"
            description="The person who scopes your build is the person who reviews the code. No bait and switch between pitch and delivery."
          />

          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <RevealItem key={member.name}>
                <div className="surface card-hover group h-full overflow-hidden p-6 text-center">
                  <span
                    className={`mx-auto inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${member.accent} font-display text-2xl font-extrabold text-white shadow-glow transition-transform duration-300 group-hover:scale-105`}
                  >
                    {member.initials}
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{member.name}</h3>
                  <p className="mt-0.5 text-[13px] font-semibold text-brand-500">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                    {member.bio}
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                    {member.focus.map((f) => (
                      <span key={f} className="chip">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <TestimonialsSection />
      <CtaBand />
    </>
  );
}
