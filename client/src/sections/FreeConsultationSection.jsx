import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const reviewPoints = [
  'Review a website or existing software at a high level',
  'Identify a manual workflow or follow-up challenge',
  'Discuss practical automation and next steps',
];

export default function FreeConsultationSection() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className="surface grid gap-8 overflow-hidden p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
            <div className="lg:col-span-7">
              <span className="eyebrow">Free 30-minute consultation</span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                Find a useful next step before you invest in a build.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-ink-600 dark:text-ink-300">
                Talk through your business goals, existing tools and the problem you want to solve.
                We&apos;ll help outline possible scope and what to investigate next.
              </p>
            </div>
            <div className="lg:col-span-5">
              <ul className="space-y-3">
                {reviewPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-6 text-ink-700 dark:text-ink-200">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-accent-green" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact?service=free-consultation"
                className="btn-primary mt-6 w-full sm:w-auto"
              >
                Request your free consultation <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <p className="mt-3 text-xs leading-5 text-ink-600 dark:text-ink-300">
                This is an initial discussion, not a security, legal or compliance audit. We&apos;ll
                coordinate a suitable time after you get in touch.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
