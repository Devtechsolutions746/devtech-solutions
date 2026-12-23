import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight, Check, Mail, MapPin, MessageCircle, Phone, Send,
} from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Accordion from '../components/Accordion';
import { services, specialistServices } from '../data/services';
import { site } from '../data/site';
import { faqs } from '../data/faqs';
import { useToast } from '../context/ToastContext';
import { isEmail, isPhone } from '../lib/utils';
import { useCreateEnquiryMutation } from '../store/api';

const BUDGETS = ['Under ₹8,000', '₹8,000 - ₹20,000', '₹20,000 - ₹50,000', '₹50,000 - ₹1L', '₹1L+', 'Not sure yet'];
const TIMELINES = ['ASAP', '1 - 3 months', '3 - 6 months', '6+ months', 'Exploring'];
const contactSpecialties = specialistServices.filter(
  (specialty) => !services.some((service) => service.title === specialty.title),
);

const EMPTY = {
  name: '', email: '', phone: '', company: '',
  service: '', budget: '', timeline: '', message: '',
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [createEnquiry, { isLoading: sending }] = useCreateEnquiryMutation();
  const [sent, setSent] = useState(false);
  const toast = useToast();

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    const packageLabels = {
      'business-starter': 'Business Starter',
      'business-growth': 'Business Growth',
      'business-automation': 'Business Automation',
      'enterprise-transformation': 'Enterprise Digital Transformation',
    };
    const packageLabel = packageLabels[searchParams.get('package')];
    const service =
      serviceParam === 'free-consultation'
        ? 'Free 30-minute consultation'
        : serviceParam === 'maintenance-plan'
          ? 'Monthly maintenance plan'
          : serviceParam === 'referral-partner'
            ? 'Referral Partner Program'
            : '';
    const specialty = specialistServices.find(
      (item) => item.slug === searchParams.get('specialty'),
    );

    if (service || packageLabel || specialty) {
      setForm((current) => ({
        ...current,
        service: current.service || service || specialty?.title || (packageLabel ? 'Package enquiry' : ''),
        message:
          current.message ||
          (packageLabel || specialty
            ? `I'm interested in ${specialty?.title || packageLabel}. Please contact me to discuss the scope.`
            : current.message),
      }));
    }
  }, [searchParams]);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please tell us your name';
    if (!isEmail(form.email)) next.email = 'Enter a valid email address';
    if (form.phone && !isPhone(form.phone)) next.phone = 'Enter a valid phone number';
    if (!form.service) next.service = 'Select what you need';
    if (form.message.trim().length < 20) next.message = 'A couple of sentences helps us respond properly';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast('Please fix the highlighted fields.', { type: 'error', title: 'Almost there' });
      return;
    }

    try {
      await createEnquiry(form).unwrap();
      setSent(true);
      setForm(EMPTY);
      toast('Thanks for getting in touch. Your message has been received.', {
        type: 'success',
        title: 'Message sent',
      });
    } catch {
      toast('We could not send your message. Please try again or email us directly.', {
        type: 'error',
        title: 'Something went wrong',
      });
    }
  };

  const channels = [
    {
      icon: Mail, label: 'Email us', value: site.email,
      href: `mailto:${site.email}`, note: 'For project and support enquiries',
    },
    {
      icon: Phone, label: 'Call us', value: site.phone,
      href: `tel:${site.phone.replace(/\s/g, '')}`, note: 'Call to discuss your project',
    },
    {
      icon: MessageCircle, label: 'WhatsApp', value: 'Quick questions',
      href: `https://wa.me/${site.whatsapp}`, note: 'For a quick enquiry',
    },
  ];

  return (
    <>
      <Seo
        title="Contact"
        description="Contact DevTech Solutions in Chhatrapati Sambhajinagar about healthcare software, web development, AI automation, deployment or maintenance."
      />

      <PageHeader
        eyebrow="Contact"
        title="Tell us what you need"
        highlight="built or improved"
        description="Share the product, workflow or issue you want help with. We can discuss possible scope, deliverables and pricing before work begins."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="pb-6">
        <div className="container grid gap-8 lg:grid-cols-12">
          {/* form */}
          <Reveal className="lg:col-span-7">
            <div className="surface p-6 md:p-8">
              {sent ? (
                <div className="flex flex-col items-center py-14 text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-green/15 text-accent-green">
                    <Check size={28} />
                  </span>
                  <h2 className="mt-6 text-2xl font-extrabold">Message received</h2>
                  <p className="mt-3 max-w-md text-sm text-ink-500 dark:text-ink-400">
                    Thanks for reaching out. If you need to add information, email us at {site.email}.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <button type="button" className="btn-ghost" onClick={() => setSent(false)}>
                      Send another message
                    </button>
                    <Link to="/work" className="btn-primary">
                      Browse our work
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="c-name">Full name *</label>
                      <input id="c-name" className="field" value={form.name} onChange={set('name')} placeholder="Your name" />
                      {errors.name && <p className="mt-1.5 text-xs text-accent-rose">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="label" htmlFor="c-company">Company</label>
                      <input id="c-company" className="field" value={form.company} onChange={set('company')} placeholder="Company name" />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="c-email">Work email *</label>
                      <input id="c-email" type="email" className="field" value={form.email} onChange={set('email')} placeholder="you@company.com" />
                      {errors.email && <p className="mt-1.5 text-xs text-accent-rose">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="label" htmlFor="c-phone">Phone</label>
                      <input id="c-phone" className="field" value={form.phone} onChange={set('phone')} placeholder="+91 ..." />
                      {errors.phone && <p className="mt-1.5 text-xs text-accent-rose">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="label" htmlFor="c-service">What do you need? *</label>
                    <select id="c-service" className="field" value={form.service} onChange={set('service')}>
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.title}>{s.title}</option>
                      ))}
                      {contactSpecialties.map((s) => (
                        <option key={s.slug} value={s.title}>{s.title}</option>
                      ))}
                      <option value="Free 30-minute consultation">Free 30-minute consultation</option>
                      <option value="Monthly maintenance plan">Monthly maintenance plan</option>
                      <option value="Package enquiry">Package enquiry</option>
                      <option value="Referral Partner Program">Referral Partner Program</option>
                      <option value="Not sure yet">Not sure yet - help me decide</option>
                    </select>
                    {errors.service && <p className="mt-1.5 text-xs text-accent-rose">{errors.service}</p>}
                  </div>

                  <div>
                    <span className="label">Indicative budget</span>
                    <div className="flex flex-wrap gap-2">
                      {BUDGETS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, budget: b }))}
                          className={`min-h-11 rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition ${
                            form.budget === b
                              ? 'border-brand-400 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                              : 'border-ink-200 text-ink-500 hover:border-brand-300 dark:border-white/10 dark:text-ink-400'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="label">Timeline</span>
                    <div className="flex flex-wrap gap-2">
                      {TIMELINES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, timeline: t }))}
                          className={`min-h-11 rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition ${
                            form.timeline === t
                              ? 'border-brand-400 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                              : 'border-ink-200 text-ink-500 hover:border-brand-300 dark:border-white/10 dark:text-ink-400'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="label" htmlFor="c-message">Tell us about the project *</label>
                    <textarea
                      id="c-message"
                      rows={5}
                      className="field resize-none"
                      value={form.message}
                      onChange={set('message')}
                      placeholder="What are you building? Who will use it? What would a successful outcome look like?"
                    />
                    <div className="mt-1.5 flex items-center justify-between">
                      {errors.message ? (
                        <p className="text-xs text-accent-rose">{errors.message}</p>
                      ) : (
                        <span />
                      )}
                      <span className="text-xs text-ink-400">{form.message.length} characters</span>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary w-full" disabled={sending}>
                    {sending ? 'Sending...' : (<><Send size={16} /> Send message</>)}
                  </button>

                  <p className="text-center text-xs text-ink-500 dark:text-ink-300">
                    We use your details to respond to your enquiry. Read our{' '}
                    <Link to="/privacy" className="link-underline text-brand-600 dark:text-brand-300">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* side */}
          <div className="space-y-5 lg:col-span-5">
            <Reveal direction="left">
              <div className="surface p-6">
                <h3 className="text-lg font-bold">Choose how to get in touch</h3>
                <div className="mt-5 space-y-3">
                  {channels.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="group flex items-start gap-4 rounded-xl border border-ink-200 p-4 transition hover:-translate-y-0.5 hover:border-brand-400/60 dark:border-white/10"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500 transition group-hover:bg-brand-gradient group-hover:text-white">
                        <c.icon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-ink-400">
                          {c.label}
                        </span>
                        <span className="mt-0.5 block truncate font-semibold text-ink-800 dark:text-ink-100">
                          {c.value}
                        </span>
                        <span className="mt-0.5 block text-xs text-ink-400">{c.note}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.08}>
              <div className="surface p-6">
                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <MapPin size={18} className="text-brand-500" /> Location
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500 dark:text-ink-400">
                  {site.location}
                </p>
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-ink-200 bg-ink-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-300" />
                  <div>
                    <p className="font-semibold text-ink-800 dark:text-ink-100">{site.location}</p>
                    <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">Based in Maharashtra, India.</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.14}>
              <div className="surface bg-brand-gradient p-[1.5px]">
                <div className="rounded-[calc(1rem-1px)] bg-white p-6 dark:bg-ink-900">
                  <h3 className="flex items-center gap-2 text-lg font-bold">
                    <Phone size={18} className="text-brand-500" /> Prefer a call?
                  </h3>
                  <p className="mt-3 text-sm text-ink-500 dark:text-ink-400">
                    Call to discuss your project or ask a question.
                  </p>
                  <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="btn-primary mt-5 w-full">
                    Call {site.phone} <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-3xl">
          <h2 className="text-center text-3xl font-extrabold sm:text-4xl">
            Before you <span className="gradient-text">write to us</span>
          </h2>
          <div className="mt-10">
            <Accordion items={faqs.slice(0, 5)} />
          </div>
        </div>
      </section>
    </>
  );
}
