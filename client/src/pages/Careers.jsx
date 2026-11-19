import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Banknote, Briefcase, Check, ChevronDown, MapPin, Upload,
} from 'lucide-react';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import SectionHeading from '../components/SectionHeading';
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal';
import Modal from '../components/Modal';
import Icon from '../components/Icon';
import { CtaBand } from '../sections/Closing';
import { jobs, perks } from '../data/team';
import { useToast } from '../context/ToastContext';
import { formatDate, isEmail, isPhone } from '../lib/utils';
import { useCreateApplicationMutation } from '../store/api';

const departments = ['All', ...new Set(jobs.map((j) => j.department))];

function ApplyForm({ job, onDone }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', portfolio: '', note: '' });
  const [errors, setErrors] = useState({});
  const [fileName, setFileName] = useState('');
  const [createApplication, { isLoading: submitting }] = useCreateApplicationMutation();
  const toast = useToast();

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name';
    if (!isEmail(form.email)) next.email = 'Enter a valid email address';
    if (!isPhone(form.phone)) next.phone = 'Enter a valid phone number';
    if (!fileName) next.resume = 'Attach your resume';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await createApplication({ ...form, resume: fileName, job: job.id }).unwrap();
      toast(`Application received for ${job.title}. We reply to every applicant within 5 working days.`, {
        type: 'success',
        title: 'Application sent',
      });
      onDone();
    } catch {
      toast('We could not submit your application. Please try again.', {
        type: 'error',
        title: 'Something went wrong',
      });
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="ap-name">Full name *</label>
          <input id="ap-name" className="field" value={form.name} onChange={set('name')} placeholder="Your name" />
          {errors.name && <p className="mt-1 text-xs text-accent-rose">{errors.name}</p>}
        </div>
        <div>
          <label className="label" htmlFor="ap-email">Email *</label>
          <input id="ap-email" className="field" value={form.email} onChange={set('email')} placeholder="you@email.com" />
          {errors.email && <p className="mt-1 text-xs text-accent-rose">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="ap-phone">Phone *</label>
          <input id="ap-phone" className="field" value={form.phone} onChange={set('phone')} placeholder="+91 ..." />
          {errors.phone && <p className="mt-1 text-xs text-accent-rose">{errors.phone}</p>}
        </div>
        <div>
          <label className="label" htmlFor="ap-portfolio">Portfolio / GitHub</label>
          <input id="ap-portfolio" className="field" value={form.portfolio} onChange={set('portfolio')} placeholder="https://..." />
        </div>
      </div>

      <div>
        <span className="label">Resume *</span>
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-ink-300 bg-ink-50 px-4 py-4 transition hover:border-brand-400 dark:border-white/15 dark:bg-white/[0.03]">
          <Upload size={18} className="text-brand-500" />
          <span className="text-sm text-ink-600 dark:text-ink-300">
            {fileName || 'Click to attach PDF or DOCX (max 5 MB)'}
          </span>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              if (file.size > 5 * 1024 * 1024) {
                toast('That file is larger than 5 MB.', { type: 'error', title: 'File too large' });
                return;
              }
              setFileName(file.name);
              setErrors((prev) => ({ ...prev, resume: undefined }));
            }}
          />
        </label>
        {errors.resume && <p className="mt-1 text-xs text-accent-rose">{errors.resume}</p>}
      </div>

      <div>
        <label className="label" htmlFor="ap-note">Why this role?</label>
        <textarea id="ap-note" rows={4} className="field resize-none" value={form.note} onChange={set('note')} placeholder="A short paragraph is plenty." />
      </div>

      <button type="submit" className="btn-primary w-full" disabled={submitting}>
        {submitting ? 'Sending...' : 'Submit application'}
      </button>
      <p className="text-center text-xs text-ink-400">
        We reply to every applicant, including the ones we do not move forward with.
      </p>
    </form>
  );
}

export default function Careers() {
  const [department, setDepartment] = useState('All');
  const [expanded, setExpanded] = useState(null);
  const [applyFor, setApplyFor] = useState(null);

  const filtered = useMemo(
    () => (department === 'All' ? jobs : jobs.filter((j) => j.department === department)),
    [department],
  );

  return (
    <>
      <Seo
        title="Careers"
        description="Open roles at DevTech Solutions - engineering, AI, design, cloud, QA and growth. Remote-first across India."
      />

      <PageHeader
        eyebrow="Careers"
        title="Build things that"
        highlight="actually get used"
        description="No bench, no timesheet theatre, no five-layer approval chain. You own features end to end and present them to the client yourself."
        crumbs={[{ label: 'Careers' }]}
      />

      {/* perks */}
      <section className="pb-8">
        <div className="container">
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((perk) => (
              <RevealItem key={perk.title}>
                <div className="surface card-hover flex h-full gap-4 p-5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
                    <Icon name={perk.icon} size={19} />
                  </span>
                  <span>
                    <span className="block font-bold">{perk.title}</span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-ink-500 dark:text-ink-400">
                      {perk.body}
                    </span>
                  </span>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* openings */}
      <section className="section">
        <div className="container">
          <SectionHeading
            align="left"
            eyebrow={`${jobs.length} open roles`}
            title="Current"
            highlight="openings"
            description="Do not match every requirement? Apply anyway and tell us what you would need to get there."
          />

          <Reveal className="mt-10">
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDepartment(dept)}
                  className={`relative shrink-0 rounded-lg px-4 py-2 text-[13px] font-semibold transition ${
                    dept === department
                      ? 'text-white'
                      : 'text-ink-500 hover:text-ink-900 dark:text-ink-400 dark:hover:text-white'
                  }`}
                >
                  {dept === department && (
                    <motion.span
                      layoutId="dept-pill"
                      className="absolute inset-0 rounded-lg bg-brand-gradient"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{dept}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-8 space-y-4">
            {filtered.map((job, i) => {
              const open = expanded === job.id;
              return (
                <Reveal key={job.id} delay={Math.min(i * 0.05, 0.25)}>
                  <div className="surface overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setExpanded(open ? null : job.id)}
                      aria-expanded={open}
                      className="flex w-full flex-col gap-4 p-6 text-left transition hover:bg-ink-50/70 md:flex-row md:items-center md:justify-between dark:hover:bg-white/[0.03]"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold">{job.title}</h3>
                          <span className="chip">{job.type}</span>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] text-ink-500 dark:text-ink-400">
                          <span className="flex items-center gap-1.5">
                            <Briefcase size={13} /> {job.department} · {job.experience}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin size={13} /> {job.location}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Banknote size={13} /> {job.salary}
                          </span>
                        </div>
                      </div>

                      <span className="flex shrink-0 items-center gap-3">
                        <span className="hidden text-xs text-ink-400 sm:block">
                          Posted {formatDate(job.posted)}
                        </span>
                        <span
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-ink-100 text-ink-500 transition-transform dark:bg-white/5 ${
                            open ? 'rotate-180' : ''
                          }`}
                        >
                          <ChevronDown size={16} />
                        </span>
                      </span>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-ink-200 p-6 dark:border-white/10">
                        <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                          {job.about}
                        </p>

                        <div className="mt-6 grid gap-8 md:grid-cols-2">
                          <div>
                            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-400">
                              What you will do
                            </p>
                            <ul className="space-y-2">
                              {job.responsibilities.map((r) => (
                                <li key={r} className="flex items-start gap-2.5 text-sm text-ink-600 dark:text-ink-300">
                                  <Check size={14} className="mt-0.5 shrink-0 text-accent-green" />
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-400">
                              What we are looking for
                            </p>
                            <ul className="space-y-2">
                              {job.requirements.map((r) => (
                                <li key={r} className="flex items-start gap-2.5 text-sm text-ink-600 dark:text-ink-300">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gradient" />
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setApplyFor(job)}
                          className="btn-primary mt-7"
                        >
                          Apply for this role
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Modal
        open={Boolean(applyFor)}
        onClose={() => setApplyFor(null)}
        title={applyFor ? `Apply: ${applyFor.title}` : ''}
        subtitle={applyFor ? `${applyFor.department} · ${applyFor.location}` : ''}
        size="lg"
      >
        {applyFor && <ApplyForm job={applyFor} onDone={() => setApplyFor(null)} />}
      </Modal>

      <CtaBand />
    </>
  );
}
