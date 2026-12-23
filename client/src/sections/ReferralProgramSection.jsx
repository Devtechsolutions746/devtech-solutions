import { ArrowRight, Handshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

export default function ReferralProgramSection() {
  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className="surface grid gap-8 p-6 md:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-300">
                <Handshake size={21} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-2xl font-extrabold">DevTech Referral Partner Program</h2>
              <p className="mt-3 text-sm leading-6 text-ink-600 dark:text-ink-300">
                Referral commission is based on the project value. It is typically 10%, or may
                follow another rate agreed for the project and applicable market standards.
                Eligibility and payment terms are confirmed in writing before a referral is accepted.
              </p>
              <Link to="/contact?service=referral-partner" className="btn-primary mt-5">
                Ask about referrals <ArrowRight size={15} />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <p className="rounded-2xl border border-ink-200 bg-ink-50 p-5 text-sm leading-6 text-ink-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-ink-300">
                The commission is agreed according to the value and scope of each project. Ask us
                about the terms before introducing a client.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
