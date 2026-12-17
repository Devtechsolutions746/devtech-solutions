export const services = [
  {
    slug: 'custom-software',
    icon: 'Code2',
    title: 'Custom Software Development',
    tagline: 'Web software shaped around your workflow',
    summary:
      'For healthcare teams and businesses that need a web application, hospital management software or a custom workflow.',
    accent: 'from-brand-500 to-accent-blue',
    overview:
      'Discuss the users, day-to-day workflow and integrations you need. We agree on the scope and deliverables before developing the application.',
    offerings: [
      'Healthcare and hospital management software',
      'Web applications and internal tools',
      'Custom digital workflows',
      'API and third-party integrations',
    ],
    deliverables: ['Agreed requirements', 'Application development', 'Scoped integrations', 'Deployment and handover'],
    stack: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
    outcomes: [],
  },
  {
    slug: 'ai-machine-learning',
    icon: 'BrainCircuit',
    title: 'AI & Workflow Automation',
    tagline: 'Practical automation for repetitive work',
    summary:
      'For healthcare teams and businesses exploring AI automation or ways to simplify repetitive tasks.',
    accent: 'from-accent-blue to-accent-green',
    overview:
      'Start with the task you want to improve. We can review whether AI or workflow automation fits, then define an approach and deliverables for your requirements.',
    offerings: [
      'Review repetitive workflows for automation opportunities',
      'AI integrations for agreed use cases',
      'Automate selected business tasks',
      'Test the workflow against agreed requirements',
    ],
    deliverables: ['Workflow review', 'Agreed automation scope', 'Implementation', 'Handover'],
    stack: [],
    outcomes: [],
  },
  {
    slug: 'cloud-devops',
    icon: 'Cloud',
    title: 'Cloud Deployment',
    tagline: 'Get your application ready to go live',
    summary:
      'For teams that need help deploying a web application, configuring hosting or improving an existing release process.',
    accent: 'from-brand-500 to-accent-green',
    overview:
      'Review the application and hosting requirements, then agree on the deployment work, configuration and handover.',
    offerings: [
      'Cloud deployment and hosting setup',
      'Cloudflare Workers and D1 configuration',
      'Release and build workflow setup',
      'Deployment troubleshooting',
    ],
    deliverables: ['Deployment configuration', 'Release setup as scoped', 'Handover notes'],
    stack: ['Cloudflare Workers', 'Cloudflare D1', 'GitHub'],
    outcomes: [],
  },
  {
    slug: 'ui-ux-design',
    icon: 'PenTool',
    title: 'UI/UX Design',
    tagline: 'Product interfaces with a clear scope',
    summary:
      'For teams planning or improving a digital product. UI/UX design starts at ₹8,000; deliverables and scope are agreed before work begins.',
    accent: 'from-accent-amber to-accent-rose',
    overview:
      'Discuss the product, users and design needs. The project scope and handoff deliverables are agreed before design work begins.',
    offerings: [
      'User flows for agreed product journeys',
      'Wireframes and interface design',
      'Responsive design for web applications',
      'Design handoff for development',
    ],
    deliverables: ['Agreed design scope', 'Interface designs', 'Handoff deliverables'],
    stack: [],
    outcomes: [],
  },
  {
    slug: 'maintenance-support',
    icon: 'LifeBuoy',
    title: 'Maintenance & Performance',
    tagline: 'Help keep a live application running',
    summary:
      'For owners of live applications who need bug fixes, maintenance, monitoring or performance optimization.',
    accent: 'from-accent-blue to-brand-500',
    overview:
      'Review the live application and the issues you are seeing. Agree on the maintenance, bug-fix or performance work required.',
    offerings: [
      'Production bug fixes',
      'Application maintenance',
      'Performance optimization',
      'Monitoring and ongoing support by agreed scope',
    ],
    deliverables: ['Issue review', 'Agreed maintenance scope', 'Changes and handover notes'],
    stack: [],
    outcomes: [],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);

export const techStack = [
  {
    group: 'Web',
    items: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
  },
  {
    group: 'Cloud',
    items: ['Cloudflare Workers', 'Cloudflare D1', 'GitHub'],
  },
  {
    group: 'Healthcare',
    items: ['Hospital management software', 'Healthcare workflows'],
  },
  {
    group: 'Automation',
    items: ['AI integrations', 'Workflow automation'],
  },
];
