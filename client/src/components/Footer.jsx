import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import Icon from './Icon';
import { site } from '../data/site';
import { services } from '../data/services';

const companyLinks = [
  { label: 'About us', to: '/about' },
  { label: 'Our work', to: '/work' },
  { label: 'Insights', to: '/insights' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="relative mt-12 overflow-hidden border-t border-ink-200 bg-ink-50 pb-24 dark:border-white/10 dark:bg-ink-950 md:pb-0">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-accent-green/10 blur-3xl" />

      <div className="container relative">
        <div className="mb-16 overflow-hidden rounded-3xl bg-brand-gradient p-[1.5px] shadow-lift">
          <div className="flex flex-col items-center gap-6 rounded-[calc(1.5rem-1px)] bg-white/80 px-7 py-9 text-center backdrop-blur-xl backdrop-saturate-150 md:flex-row md:justify-between md:text-left dark:bg-ink-900/80">
            <div>
              <h3 className="text-2xl font-extrabold md:text-[1.75rem]">
                Have a project in mind?
              </h3>
              <p className="mt-2 max-w-xl text-sm text-ink-600 dark:text-ink-300">
                Share what you are building or where you need help. We can discuss scope and
                pricing before work begins.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn-primary">
                Discuss a project <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-ghost">
                Request a quote
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo height={96} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-600 dark:text-ink-300">
              {site.description}
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3 text-ink-600 dark:text-ink-300">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-500" />
                <span>{site.location}</span>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 text-ink-600 transition hover:text-brand-600 dark:text-ink-300 dark:hover:text-white"
                >
                  <Mail size={16} className="shrink-0 text-brand-500" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-ink-600 transition hover:text-brand-600 dark:text-ink-300 dark:hover:text-white"
                >
                  <Phone size={16} className="shrink-0 text-brand-500" />
                  {site.phone}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex gap-2">
              {site.social.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-600 transition hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-300 dark:hover:text-white"
                >
                  <Icon name={social.icon} size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-white">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="link-underline text-ink-600 transition hover:text-brand-600 dark:text-ink-300 dark:hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-white">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="link-underline text-ink-600 transition hover:text-brand-600 dark:text-ink-300 dark:hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-white">
              Start a conversation
            </h4>
            <p className="mb-5 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
              Tell us about your product, integration or support needs. We will discuss next steps
              and a scope that fits.
            </p>
            <Link to="/contact" className="btn-primary w-full">
              Contact DevTech <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-ink-200 py-6 text-xs text-ink-600 md:flex-row md:pr-20 dark:border-white/10 dark:text-ink-300">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-brand-600 dark:hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-brand-600 dark:hover:text-white">
              Terms of Service
            </Link>
            <span className="hidden sm:inline">Built in India</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
