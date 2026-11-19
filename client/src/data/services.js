export const services = [
  {
    slug: 'custom-software',
    icon: 'Code2',
    title: 'Custom Software Development',
    tagline: 'Systems built around your process, not a template',
    summary:
      'Web platforms, internal tools and multi-tenant SaaS engineered for the way your business actually runs.',
    accent: 'from-brand-500 to-accent-blue',
    startingAt: 350000,
    duration: '8 - 20 weeks',
    overview:
      'Off-the-shelf software forces your team to work around its assumptions. We build the opposite: a system shaped by your workflow, your approvals and your reporting - with the flexibility to change when the business changes.',
    offerings: [
      'Enterprise web applications and portals',
      'Multi-tenant SaaS products with billing and roles',
      'Internal operations and admin tooling',
      'Legacy modernisation and re-platforming',
      'API design, versioning and third-party integrations',
      'Workflow automation and approval engines',
    ],
    deliverables: ['BRD & architecture', 'Design system', 'Production application', 'API docs', 'CI/CD pipeline', 'Handover & training'],
    stack: ['React', 'Next.js', 'Node.js', 'NestJS', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker'],
    outcomes: [
      { metric: '40%', label: 'average reduction in manual effort' },
      { metric: '3x', label: 'faster reporting cycles' },
      { metric: '99.9%', label: 'uptime on managed deployments' },
    ],
  },
  {
    slug: 'ai-machine-learning',
    icon: 'BrainCircuit',
    title: 'AI & Machine Learning',
    tagline: 'Models that earn their keep in production',
    summary:
      'Applied AI that plugs into your existing systems - forecasting, document intelligence, copilots and decision support.',
    accent: 'from-accent-blue to-accent-green',
    startingAt: 450000,
    duration: '6 - 16 weeks',
    overview:
      'Most AI projects stall at the demo. We start from a measurable business decision, prove the model against your data, then ship it behind an API with monitoring, fallbacks and a kill switch your team controls.',
    offerings: [
      'LLM copilots and retrieval-augmented assistants',
      'Document OCR, extraction and classification',
      'Demand, inventory and capacity forecasting',
      'Risk, churn and anomaly scoring',
      'Speech-to-text and conversation intelligence',
      'Computer vision for inspection and triage',
    ],
    deliverables: ['Feasibility study', 'Labelled dataset pipeline', 'Trained models', 'Inference API', 'Model governance console', 'Retraining playbook'],
    stack: ['Python', 'FastAPI', 'PyTorch', 'scikit-learn', 'XGBoost', 'LangChain', 'pgvector', 'MLflow'],
    outcomes: [
      { metric: '92%', label: 'extraction accuracy on scanned records' },
      { metric: '65%', label: 'less time spent on manual triage' },
      { metric: '7 days', label: 'typical time to a working pilot' },
    ],
  },
  {
    slug: 'mobile-apps',
    icon: 'Smartphone',
    title: 'Mobile App Development',
    tagline: 'One codebase, two stores, zero compromise',
    summary:
      'Cross-platform and native apps with offline support, push, payments and store release handled end to end.',
    accent: 'from-accent-green to-accent-lime',
    startingAt: 300000,
    duration: '8 - 16 weeks',
    overview:
      'We build apps people keep on the home screen: fast cold starts, offline-first data, honest permissions and a release pipeline that gets fixes to users the same week they are reported.',
    offerings: [
      'React Native apps for Android and iOS',
      'Native Kotlin and Swift modules where it matters',
      'Offline-first sync and conflict resolution',
      'Push notifications and in-app messaging',
      'Payments, subscriptions and in-app purchase',
      'Play Store and App Store release management',
    ],
    deliverables: ['Prototype build', 'Android & iOS binaries', 'Store listings', 'Crash & analytics setup', 'Release pipeline', 'Post-launch support'],
    stack: ['React Native', 'Expo', 'Kotlin', 'Swift', 'Firebase', 'Supabase', 'Fastlane'],
    outcomes: [
      { metric: '< 1.8s', label: 'median cold start' },
      { metric: '4.6★', label: 'average store rating across launches' },
      { metric: '2 weeks', label: 'from code freeze to store release' },
    ],
  },
  {
    slug: 'cloud-devops',
    icon: 'Cloud',
    title: 'Cloud & DevOps',
    tagline: 'Infrastructure that scales quietly',
    summary:
      'Containerised deployments, CI/CD, observability and cost control on AWS, Azure or GCP.',
    accent: 'from-brand-500 to-accent-green',
    startingAt: 180000,
    duration: '3 - 8 weeks',
    overview:
      'Good infrastructure is invisible. We containerise your workloads, automate releases, put real monitoring in place and then cut the bill - typically by a third - without touching reliability.',
    offerings: [
      'Cloud migration and landing zone setup',
      'Kubernetes and container orchestration',
      'CI/CD pipelines with automated rollback',
      'Infrastructure as code with Terraform',
      'Observability: logs, metrics, traces, alerts',
      'Cost optimisation and disaster recovery drills',
    ],
    deliverables: ['Architecture diagram', 'Terraform modules', 'CI/CD pipelines', 'Monitoring dashboards', 'DR plan', 'Runbook'],
    stack: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Grafana', 'Prometheus'],
    outcomes: [
      { metric: '34%', label: 'average cloud spend reduction' },
      { metric: '12x', label: 'more frequent releases' },
      { metric: '< 15 min', label: 'mean time to recovery' },
    ],
  },
  {
    slug: 'ui-ux-design',
    icon: 'PenTool',
    title: 'UI/UX & Product Design',
    tagline: 'Interfaces that reduce support tickets',
    summary:
      'Research-led product design, design systems and accessible interfaces validated with real users.',
    accent: 'from-accent-amber to-accent-rose',
    startingAt: 150000,
    duration: '3 - 8 weeks',
    overview:
      'Design is not decoration. We map the jobs your users are trying to finish, remove the steps that do not help, and hand engineering a system - tokens, components, states - instead of a pile of screens.',
    offerings: [
      'Discovery research and user interviews',
      'Information architecture and user flows',
      'Wireframes and high-fidelity UI design',
      'Design systems and component libraries',
      'Usability testing and iteration',
      'WCAG 2.2 AA accessibility audits',
    ],
    deliverables: ['Research report', 'User flows', 'Hi-fi designs', 'Clickable prototype', 'Design system', 'Handoff specs'],
    stack: ['Figma', 'FigJam', 'Storybook', 'Maze', 'Framer Motion'],
    outcomes: [
      { metric: '52%', label: 'drop in support tickets post-redesign' },
      { metric: '2.4x', label: 'improvement in task completion' },
      { metric: 'AA', label: 'accessibility conformance delivered' },
    ],
  },
  {
    slug: 'maintenance-support',
    icon: 'LifeBuoy',
    title: 'Maintenance & Support',
    tagline: 'A team on call, not a ticket black hole',
    summary:
      'Managed support with defined SLAs, proactive monitoring and a monthly enhancement budget.',
    accent: 'from-accent-blue to-brand-500',
    startingAt: 60000,
    duration: 'Monthly retainer',
    overview:
      'Software decays without attention: dependencies drift, certificates expire, usage patterns change. Our retainers cover the boring work that keeps systems healthy - plus a fixed pool of hours for improvements.',
    offerings: [
      'Defined response and resolution SLAs',
      'Proactive uptime and error monitoring',
      'Security patching and dependency upgrades',
      'Monthly enhancement hours',
      'Quarterly architecture and security review',
      'On-call escalation for critical incidents',
    ],
    deliverables: ['SLA agreement', 'Monitoring dashboard', 'Monthly report', 'Patch log', 'Quarterly review deck'],
    stack: ['Sentry', 'Grafana', 'PagerDuty', 'Dependabot', 'Jira'],
    outcomes: [
      { metric: '< 4 hrs', label: 'critical response time' },
      { metric: '99.95%', label: 'achieved availability' },
      { metric: '0', label: 'unpatched critical CVEs' },
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);

export const techStack = [
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'Vite'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'NestJS', 'Express', 'Python', 'FastAPI', 'GraphQL'],
  },
  {
    group: 'Data & AI',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'PyTorch', 'LangChain', 'pgvector'],
  },
  {
    group: 'Cloud & DevOps',
    items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
  },
  {
    group: 'Mobile',
    items: ['React Native', 'Expo', 'Kotlin', 'Swift', 'Firebase'],
  },
];
