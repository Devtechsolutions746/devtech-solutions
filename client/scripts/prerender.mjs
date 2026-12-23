import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';
import { insights } from '../src/data/insights.js';

const pages = [
  {
    path: '/',
    title: 'Digital Transformation & Software Solutions',
    description:
      'Build. Automate. Scale. DevTech Solutions helps businesses grow through intelligent software, AI automation, digital transformation and scalable cloud solutions in Chhatrapati Sambhajinagar, Maharashtra.',
  },
  {
    path: '/services',
    title: 'Services',
    description:
      'Digital transformation and software solutions: custom ERP/CRM, AI automation, Excel conversion, SaaS MVPs, modernization, cloud deployment and support.',
  },
  {
    path: '/services/custom-software',
    title: 'Custom Software Development',
    description: 'Healthcare software, hospital management systems and custom web applications.',
  },
  {
    path: '/services/ai-machine-learning',
    title: 'WhatsApp & AI Automation',
    description: 'AI integrations and workflow automation scoped around practical business needs.',
  },
  {
    path: '/services/cloud-devops',
    title: 'Cloud Deployment',
    description: 'Cloud deployment, hosting setup and release process support for web applications.',
  },
  {
    path: '/services/ui-ux-design',
    title: 'UI/UX Design',
    description: 'UI/UX design starts at ₹8,000. Scope and deliverables are agreed before work begins.',
  },
  {
    path: '/services/maintenance-support',
    title: 'Software Maintenance & Rescue',
    description: 'Maintenance, production bug fixes and performance optimization for live applications.',
  },
  {
    path: '/work',
    title: 'Selected Work',
    description: 'Explore selected live products and project work by DevTech Solutions.',
  },
  {
    path: '/work/medisync-hospital-erp',
    title: 'MediSync Hospital Management System',
    description: 'A hospital management product designed to bring clinical and administrative workflows into one software experience.',
  },
  {
    path: '/work/devpulse-github-analytics',
    title: 'DevPulse GitHub Analytics',
    description: 'A DevTech demo product for exploring public GitHub profile activity.',
  },
  {
    path: '/work/manjeet-pride-group',
    title: 'Manjeet Pride Group API Integration',
    description: 'API and database integration work for Manjeet Pride Group’s live real-estate website.',
  },
  {
    path: '/work/buizz-platform-development',
    title: 'Buizz.com Backend & API Development',
    description:
      'Backend API development, payment integration, role-based access and deployment for Buizz.com. Frontend development was outside DevTech Solutions’ scope.',
  },
  {
    path: '/insights',
    title: 'Insights',
    description: 'Practical notes on healthcare software workflows, product scoping and API integrations from DevTech Solutions.',
  },
  ...insights.map((insight) => ({
    path: `/insights/${insight.slug}`,
    title: insight.title,
    description: insight.excerpt,
  })),
  {
    path: '/about',
    title: 'About',
    description:
      'Learn about DevTech Solutions: developer-led software development with 4+ years of experience in deployment, AI automation, maintenance and performance optimization.',
  },
  {
    path: '/pricing',
    title: 'Pricing',
    description:
      'Suggested business software package starting prices and monthly maintenance options from DevTech Solutions in Chhatrapati Sambhajinagar.',
  },
  {
    path: '/contact',
    title: 'Contact',
    description:
      'Contact DevTech Solutions about healthcare software, web development, AI automation, deployment or maintenance.',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy',
    description: 'Learn what information DevTech Solutions collects through website enquiries and how it is used.',
  },
  {
    path: '/terms',
    title: 'Terms of Service',
    description: 'General terms for using the DevTech Solutions website and discussing project work.',
  },
];

const escapeAttribute = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

const replaceMeta = (html, name, content) => {
  const tag = `<meta name="${name}" content="${escapeAttribute(content)}" />`;
  const pattern = new RegExp(`<meta\\s+name="${name}"[^>]*>`, 'i');
  return html.replace(pattern, tag);
};

const server = await createServer({
  configFile: path.resolve('vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { render } = await server.ssrLoadModule('/src/entry-server.jsx');
  const template = await readFile(path.resolve('dist/index.html'), 'utf8');

  for (const page of pages) {
    const body = await render(page.path);
    if (!/<main\b/.test(body) || !/<h1\b/.test(body) || body.includes('Loading…')) {
      throw new Error(`Could not prerender complete page content for ${page.path}`);
    }

    let html = template.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    html = html.replace(/<title>.*?<\/title>/i, `<title>${page.title} | DevTech Solutions</title>`);
    html = replaceMeta(html, 'description', page.description);
    html = html.replace(
      /<meta property="og:title"[^>]*>/i,
      `<meta property="og:title" content="${escapeAttribute(`${page.title} | DevTech Solutions`)}" />`,
    );
    html = html.replace(
      /<meta property="og:description"[^>]*>/i,
      `<meta property="og:description" content="${escapeAttribute(page.description)}" />`,
    );

    const directory = path.resolve('dist', `.${page.path}`);
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, 'index.html'), html);
  }
} finally {
  await server.close();
}
