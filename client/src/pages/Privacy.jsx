import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import { site } from '../data/site';

const sections = [
  {
    title: 'Information you provide',
    body: `When you send an enquiry, we receive the details you submit, such as your name, email address, optional phone number and company, the service you are asking about, and your message. Please do not include sensitive personal or medical information in a general enquiry.`,
  },
  {
    title: 'How information is used',
    body: 'We use enquiry information to respond to you, discuss requested services and maintain relevant business records. The website backend stores submissions using Cloudflare D1 and may send the submitted details to our configured business inbox using Cloudflare Email.',
  },
  {
    title: 'Service providers and storage',
    body: 'The website and its submission service run on Cloudflare. Information is handled to operate the site and respond to enquiries. Service providers may process information under their own privacy terms.',
  },
  {
    title: 'Browser preferences',
    body: 'The site stores your selected display theme in your browser’s local storage so it can remember that preference.',
  },
  {
    title: 'Retention and your requests',
    body: 'We retain information for as long as it is needed to handle the enquiry and maintain business records, or as required by law. To request access, correction or deletion of information you submitted, contact us by email. Requests may be subject to applicable legal requirements.',
  },
  {
    title: 'External websites and changes',
    body: 'This site links to third-party websites that have their own privacy practices. We may update this notice when our data practices change; the version published on this page is the current notice.',
  },
];

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Learn what information DevTech Solutions collects through website enquiries and how it is used."
      />
      <PageHeader
        eyebrow="Privacy"
        title="Privacy"
        highlight="policy"
        description="How DevTech Solutions handles information submitted through this website."
        crumbs={[{ label: 'Privacy Policy' }]}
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
            Privacy questions or requests: <a className="link-underline text-brand-600 dark:text-brand-300" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
