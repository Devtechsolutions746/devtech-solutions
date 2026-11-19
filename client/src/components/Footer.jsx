import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import Icon from './Icon';
import { site } from '../data/site';
import { services } from '../data/services';
import { useToast } from '../context/ToastContext';
import { isEmail } from '../lib/utils';
import { useSubscribeMutation } from '../store/api';

const companyLinks = [
  { label: 'About us', to: '/about' },
  { label: 'Our work', to: '/work' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Insights', to: '/blog' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [subscribeEmail, { isLoading }] = useSubscribeMutation();
  const toast = useToast();

  const subscribe = async (e) => {
    e.preventDefault();
    if (!isEmail(email)) {
      toast('Please enter a valid email address.', { type: 'error', title: 'Check your email' });
      return;
    }
    try {
      await subscribeEmail({ email }).unwrap();
      setDone(true);
      setEmail('');
      toast('You are on the list. We send one email a month, no spam.', {
        type: 'success',
        title: 'Subscribed',
      });
    } catch {
      toast('We could not subscribe you. Please try again.', { type: 'error', title: 'Something went wrong' });
    }
  };

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-ink-200 bg-ink-50 dark:border-white/10 dark:bg-ink-950">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-accent-green/10 blur-3xl" />

      <div className="container relative">
        {/* CTA strip */}
        <div className="-mt-14 mb-16 overflow-hidden rounded-3xl bg-brand-gradient p-[1.5px] shadow-lift">
          <div className="flex flex-col items-center gap-6 rounded-[calc(1.5rem-1px)] bg-white px-7 py-9 text-center md:flex-row md:justify-between md:text-left dark:bg-ink-900">
            <div>
              <h3 className="text-2xl font-extrabold md:text-[1.75rem]">
                Have a project in mind?
              </h3>
              <p className="mt-2 max-w-xl text-sm text-ink-500 dark:text-ink-400">
                Tell us the problem, not the solution. We will come back with scope, effort and a
                realistic number within two working days.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn-primary">
                Book a free consult <ArrowRight size={16} />
              </Link>
              <Link to="/quote" className="btn-ghost">
                Estimate your build
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo height={96} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-500 dark:text-ink-400">
              {site.description}
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3 text-ink-600 dark:text-ink-300">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-500" />
                <span>{site.address}</span>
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
              {site.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-ink-200
                    bg-white text-ink-500 transition hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-600
                    dark:border-white/10 dark:bg-white/5 dark:text-ink-400 dark:hover:text-white"
                >
                  <Icon name={s.icon} size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-white">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="link-underline text-ink-500 transition hover:text-brand-600 dark:text-ink-400 dark:hover:text-white"
                  >
                    {s.title}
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
              {companyLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="link-underline text-ink-500 transition hover:text-brand-600 dark:text-ink-400 dark:hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-900 dark:text-white">
              Monthly engineering notes
            </h4>
            <p className="mb-4 text-sm text-ink-500 dark:text-ink-400">
              One email a month on architecture, AI in production and delivery. No sales pitch.
            </p>

            <form onSubmit={subscribe} className="space-y-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setDone(false);
                }}
                placeholder="you@company.com"
                aria-label="Email address"
                className="field"
              />
              <button type="submit" className="btn-dark w-full" disabled={isLoading}>
                {done ? (
                  <>
                    <Check size={16} /> Subscribed
                  </>
                ) : (
                  <>
                    Subscribe <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>

            <p className="mt-3 text-xs text-ink-400">
              {site.hours}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-ink-200 py-6 text-xs text-ink-400 md:flex-row md:pr-20 dark:border-white/10">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span className="hidden sm:inline">Built in India</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
