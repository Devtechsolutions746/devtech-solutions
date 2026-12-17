import { ArrowRight, Check, Code2, Globe2, PenTool, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { CtaBand } from '../sections/Closing';
import { site } from '../data/site';

const websitePackages = [
  {
    name: 'Launch website',
    price: '₹5,999',
    detail: 'One-time starting price',
    description: 'For a small business that needs a clear, mobile-ready web presence.',
    icon: Globe2,
    features: [
      'Up to 5 pages',
      'Responsive layout for phone, tablet and desktop',
      'Contact or WhatsApp enquiry path',
      'Basic page titles and search metadata',
    ],
  },
  {
    name: 'Business website',
    price: '₹9,999',
    detail: 'One-time starting price',
    description: 'For a growing business that needs more pages and a stronger enquiry flow.',
    icon: Code2,
    features: [
      'Up to 10 pages',
      'Custom page sections and navigation',
      'Enquiry form and agreed integrations',
      'Basic SEO setup and launch checks',
    ],
    featured: true,
  },
  {
    name: 'Store or booking site',
    price: '₹19,999+',
    detail: 'Scoped to features',
    description: 'For product listings, appointment requests or a simple online transaction flow.',
    icon: ShoppingBag,
    features: [
      'Product or service listing flow',
      'Booking or payment integration, if required',
      'Admin tools and data needs reviewed first',
      'Third-party and transaction fees are separate',
    ],
  },
];

export default function Pricing() {
  return (
    <>
      <Seo
        title="Pricing"
        description="Website projects start at ₹5,999 in Chhatrapati Sambhajinagar. Packages are scoped around pages, features and integrations."
      />

      <PageHeader
        eyebrow="Pricing · Chhatrapati Sambhajinagar"
        title="Straightforward starting"
        highlight="prices"
        description="Local, clearly scoped website options. The final quote is agreed before work begins and depends on content, features and integrations."
        crumbs={[{ label: 'Pricing' }]}
      />

      <section className="pb-12">
        <div className="container">
          <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
            {websitePackages.map(({ name, price, detail, description, icon: Icon, features, featured }) => (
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
                  <Link to="/contact" className="btn-primary mt-7 w-full">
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
                  Starting prices assume the page limits shown and an agreed feature list. Domain
                  registration, hosting, copywriting, paid tools and external service fees are
                  separate unless included in your written quote.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  Based in {site.location}. Work can be discussed remotely with businesses anywhere.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <aside className="mt-8 rounded-2xl border border-ink-200 bg-ink-50 p-5 text-xs leading-relaxed text-ink-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-ink-300">
              <p className="font-bold text-ink-800 dark:text-white">Local price references</p>
              <p className="mt-2">
                Public listings reviewed include a Chhatrapati Sambhajinagar business-site offer
                at ₹8,000 for up to five pages, Nagpur packages from ₹4,999 to ₹19,999, and a
                budget custom-site offer from ₹999 to ₹4,999 with hosting and domain supplied by
                the client. These are comparison points, not like-for-like quotes; inclusions,
                support and third-party costs differ.
              </p>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                <a
                  href="https://www.indiamart.com/proddetail/business-website-design-2860204855233.html"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline font-semibold text-brand-600 dark:text-brand-300"
                >
                  Chhatrapati Sambhajinagar listing
                </a>
                <a
                  href="https://nagpurwebdesign.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline font-semibold text-brand-600 dark:text-brand-300"
                >
                  Nagpur package prices
                </a>
                <a
                  href="https://websiteunder999.com/website-design-nagpur"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline font-semibold text-brand-600 dark:text-brand-300"
                >
                  Budget custom-site listing
                </a>
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
