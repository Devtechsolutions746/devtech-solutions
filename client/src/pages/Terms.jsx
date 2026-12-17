import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import { site } from '../data/site';

const sections = [
  {
    title: 'Website information',
    body: 'This website describes DevTech Solutions and its services. The information is general and does not create a service agreement, guarantee a particular outcome or replace a written project scope.',
  },
  {
    title: 'Project work',
    body: 'Before paid work begins, the parties should agree in writing on the scope, deliverables, fees, schedule, responsibilities, payment terms and any support arrangements. The signed or otherwise accepted project agreement governs that work if it differs from this website.',
  },
  {
    title: 'Use of the website',
    body: 'Use the website lawfully and do not interfere with its operation or attempt to access systems or information you are not authorized to use. Project names and links are provided to describe selected work; linked sites are operated by their respective owners.',
  },
  {
    title: 'Updates and questions',
    body: 'Website content may change as services and information are updated. If you have a question about a service or these terms, contact DevTech Solutions before relying on website information for a project decision.',
  },
];

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Service"
        description="General terms for using the DevTech Solutions website and discussing project work."
      />
      <PageHeader
        eyebrow="Terms"
        title="Terms of"
        highlight="service"
        description="General terms for this website. Project-specific agreements define the details of paid work."
        crumbs={[{ label: 'Terms of Service' }]}
      />
      <section className="pb-12">
        <div className="container max-w-3xl space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink-600 dark:text-ink-300">
                {section.body}
              </p>
            </section>
          ))}
          <p className="border-t border-ink-200 pt-6 text-sm text-ink-600 dark:border-white/10 dark:text-ink-300">
            Questions: <a className="link-underline text-brand-600 dark:text-brand-300" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
