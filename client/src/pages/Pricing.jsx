import { ArrowRight, Check, Code2, Globe2, PenTool, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CtaBand } from '../sections/Closing';
import { site } from '../data/site';

const businessPackages = [
  {
    slug: 'business-starter',
    name: 'Business Starter',
    price: '₹14,999',
    detail: 'Suggested starting price',
    description: 'A focused online presence and enquiry path for a local or small business.',
    icon: Globe2,
    features: [
      'Up to 5 pages',
      'Responsive website design',
      'WhatsApp, Maps and contact enquiry path',
      'Foundational SEO setup',
      '30-day launch support, scope agreed in proposal',
    ],
  },
  {
    slug: 'business-growth',
    name: 'Business Growth',
    price: '₹39,999',
    detail: 'Suggested starting price',
    description: 'For a growing business that needs better lead visibility and follow-up.',
    icon: Code2,
    features: [
      'Custom business website',
      'Admin dashboard and lead management',
      'CRM integration and WhatsApp notifications, when supported',
      'Business reports and 60-day support, scoped in proposal',
    ],
    featured: true,
  },
  {
    slug: 'business-automation',
    name: 'Business Automation',
    price: '₹79,999+',
    detail: 'Suggested starting price',
    description: 'For teams replacing manual processes with connected business software.',
    icon: PenTool,
    features: [
      'Custom business software and workflows',
      'Employee access and role-based permissions',
      'Billing, reporting and agreed API integrations',
      'Cloud deployment scoped to the application',
    ],
  },
  {
    slug: 'enterprise-transformation',
    name: 'Enterprise Digital Transformation',
    price: '₹2,00,000+',
    detail: 'Discovery-led estimate',
    description: 'For hospitals and established businesses with multi-team operational needs.',
    icon: ShoppingBag,
    features: [
      'ERP scope for multiple departments',
      'Operational dashboards and data workflows',
      'Payment, AI or third-party integrations as scoped',
      'Cloud setup and support plan scoped in writing',
    ],
  },
];

export default function Pricing() {
  return (
    <>
      <Seo
        title="Pricing"
        description="Suggested software package prices and service ranges for DevTech Solutions in Chhatrapati Sambhajinagar. Final scope is agreed in writing."
      />

      <PageHeader
        eyebrow="Pricing · Chhatrapati Sambhajinagar"
        title="Packages to make"
        highlight="the next step clearer"
        description="Suggested starting prices for common website and software scopes. We confirm requirements and deliverables before sending a written quote."
        crumbs={[{ label: 'Pricing' }]}
      />

      <section className="pb-12">
        <div className="container">
          <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
            {businessPackages.map(({ name, price, detail, description, icon: Icon, features, featured, slug }) => (
              <Reveal key={name}>
                <article
                  className={`surface relative flex h-full flex-col p-6 md:p-7 ${
                    featured ? 'border-brand-400/60 shadow-lift' : ''
                  }`}
                >
                  {featured && (
                    <span className="absolute right-5 top-5 rounded-full bg-brand-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                      Popular
                    </span>
                  )}
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
                    <Icon size={20} />
                  </span>
                  <h2 className="mt-5 text-xl font-extrabold">{name}</h2>
                  <p className="mt-2 min-h-10 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                    {description}
                  </p>
                  <p className="mt-5 text-3xl font-extrabold">{price}</p>
                  <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">{detail}</p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-ink-200 pt-5 dark:border-white/10">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-ink-600 dark:text-ink-300">
                        <Check size={16} className="mt-0.5 shrink-0 text-accent-green" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/contact?package=${slug}`} className="btn-primary mt-7 w-full">
                    Discuss this scope <ArrowRight size={15} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="surface mt-6 grid gap-5 p-6 md:grid-cols-2 md:items-center md:p-8">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                  UI/UX design
                </p>
                <h2 className="mt-2 text-2xl font-extrabold">Starts at ₹8,000</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  Final price depends on screen count, research and handoff requirements.
                </p>
              </div>
              <div className="md:justify-self-end">
                <Link to="/contact" className="btn-ghost">
                  Ask about design <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="surface mt-6 grid gap-5 p-6 md:grid-cols-12 md:items-center md:p-8">
              <div className="md:col-span-8">
                <p className="text-sm font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                  Monthly maintenance &amp; cloud support
                </p>
                <h2 className="mt-2 text-2xl font-extrabold">Suggested plans: ₹5,000–₹30,000/month</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  Bug fixes, application updates, deployment help, performance work and monitoring
                  can be combined to fit your product. Monthly hours, response times, backup
                  responsibilities and included work are agreed in the plan before it starts.
                </p>
              </div>
              <div className="md:col-span-4 md:justify-self-end">
                <Link to="/contact?service=maintenance-plan" className="btn-primary">
                  Discuss a maintenance plan <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="surface h-full p-6">
                <div className="flex items-center gap-3">
                  <Code2 size={19} className="text-brand-500" />
                  <h2 className="text-lg font-bold">Custom software, APIs and healthcare products</h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  These projects are quoted after reviewing roles, workflows, data, integrations and
                  deployment needs. They are not priced like a brochure website.
                </p>
                <Link to="/contact" className="link-underline mt-4 inline-flex text-sm font-semibold text-brand-600 dark:text-brand-300">
                  Request a scoped estimate <ArrowRight size={14} className="ml-1" />
                </Link>
              </div>
            </Reveal>

            <Reveal>
              <div className="surface h-full p-6">
                <h2 className="text-lg font-bold">What the starting prices cover</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  Package prices are suggested starting points, not verified market averages.
                  The exact scope, support period and deliverables are confirmed in writing.
                  Domain registration, hosting, paid tools and external service fees are separate
                  unless included in your quote.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  Based in {site.location}. Work can be discussed remotely with businesses anywhere.
                </p>
              </div>
            </Reveal>
          </div>

        </div>
      </section>

      <CtaBand />
    </>
  );
}
