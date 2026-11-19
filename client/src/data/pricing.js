export const packages = [
  {
    name: 'Launchpad',
    tagline: 'Validate an idea with a real, usable product',
    monthly: 125000,
    project: 350000,
    popular: false,
    bestFor: 'Founders and small teams taking a first product to market',
    accent: 'from-brand-500 to-accent-blue',
    features: [
      'Discovery workshop and scoped BRD',
      'UI/UX design for up to 15 screens',
      'Responsive web application',
      'Up to 4 third-party integrations',
      'Basic analytics and SEO setup',
      'Cloud deployment and CI/CD',
      '60 days of warranty support',
    ],
    excluded: ['Mobile applications', 'AI / ML modules', 'Dedicated QA engineer'],
  },
  {
    name: 'Growth',
    tagline: 'Scale a product that already has users',
    monthly: 285000,
    project: 850000,
    popular: true,
    bestFor: 'Funded startups and mid-size businesses scaling an existing product',
    accent: 'from-accent-blue to-accent-green',
    features: [
      'Everything in Launchpad',
      'Full design system and prototype',
      'Web app plus React Native mobile app',
      'Role-based access and admin console',
      'Unlimited integrations within scope',
      'Dedicated QA with automated test suite',
      'Performance and security hardening',
      '90 days of warranty support',
      'Fortnightly sprint demos with your team',
    ],
    excluded: ['Custom ML model training'],
  },
  {
    name: 'Enterprise',
    tagline: 'Mission-critical platforms with AI and compliance',
    monthly: 560000,
    project: 2200000,
    popular: false,
    bestFor: 'Hospitals, financial institutions and multi-branch enterprises',
    accent: 'from-accent-green to-accent-lime',
    features: [
      'Everything in Growth',
      'Multi-tenant and multi-branch architecture',
      'Custom AI / ML model development',
      'Finance, HR and supply chain modules',
      'HIPAA / GDPR / ABDM readiness',
      'VAPT security audit and remediation',
      'High availability and disaster recovery',
      'Dedicated solution architect',
      '120 days warranty plus on-site hypercare',
      'Quarterly architecture review',
    ],
    excluded: [],
  },
];

export const engagementModels = [
  {
    title: 'Fixed Scope, Fixed Price',
    icon: 'FileCheck2',
    body: 'Best when requirements are clear and stable. We scope in discovery, quote a fixed price with a milestone schedule, and absorb the estimation risk.',
    good: ['Defined requirements', 'Fixed budget approvals', 'Clear launch date'],
  },
  {
    title: 'Dedicated Team',
    icon: 'Users',
    body: 'A ring-fenced squad billed monthly. You set priorities sprint by sprint while we handle hiring, management and delivery discipline.',
    good: ['Evolving roadmap', 'Long-term products', 'In-house team extension'],
  },
  {
    title: 'Time & Material',
    icon: 'Timer',
    body: 'Pay for what you use against an agreed hourly rate and a monthly cap. Ideal for support work, experiments and ongoing enhancements.',
    good: ['Uncertain scope', 'Short interventions', 'Support and maintenance'],
  },
];

export const addOns = [
  { name: 'Dedicated QA engineer', price: 'INR 65,000 / month' },
  { name: 'Managed cloud operations', price: 'INR 45,000 / month' },
  { name: 'Security audit & VAPT', price: 'From INR 1,20,000' },
  { name: 'Additional language localisation', price: 'INR 60,000 per language' },
  { name: 'Priority 24x7 support SLA', price: 'INR 85,000 / month' },
  { name: 'Data migration (per system)', price: 'From INR 90,000' },
];

/* Inputs for the interactive estimate calculator */
export const quoteOptions = {
  projectTypes: [
    { id: 'web', label: 'Web Application', base: 350000, weeks: 10, icon: 'Monitor' },
    { id: 'mobile', label: 'Mobile App', base: 300000, weeks: 10, icon: 'Smartphone' },
    { id: 'saas', label: 'SaaS Platform', base: 650000, weeks: 16, icon: 'Layers' },
    { id: 'erp', label: 'ERP / Internal System', base: 900000, weeks: 22, icon: 'Building2' },
    { id: 'ai', label: 'AI Product', base: 500000, weeks: 12, icon: 'BrainCircuit' },
    { id: 'ecommerce', label: 'E-commerce', base: 420000, weeks: 12, icon: 'ShoppingCart' },
  ],
  scale: [
    { id: 'mvp', label: 'MVP', note: 'Core flows only', multiplier: 0.75, weeks: -2 },
    { id: 'standard', label: 'Standard', note: 'Full first release', multiplier: 1, weeks: 0 },
    { id: 'advanced', label: 'Advanced', note: 'Multi-role, multi-module', multiplier: 1.45, weeks: 5 },
  ],
  features: [
    { id: 'auth', label: 'Authentication & roles', cost: 45000, weeks: 1 },
    { id: 'payments', label: 'Payments & subscriptions', cost: 70000, weeks: 1.5 },
    { id: 'dashboard', label: 'Analytics dashboard', cost: 85000, weeks: 2 },
    { id: 'chat', label: 'Realtime chat / notifications', cost: 65000, weeks: 1.5 },
    { id: 'ai', label: 'AI assistant or ML model', cost: 180000, weeks: 4 },
    { id: 'mobileapp', label: 'Companion mobile app', cost: 200000, weeks: 4 },
    { id: 'cms', label: 'Content management', cost: 55000, weeks: 1 },
    { id: 'integrations', label: 'Third-party integrations', cost: 60000, weeks: 1.5 },
    { id: 'multilang', label: 'Multi-language support', cost: 50000, weeks: 1 },
    { id: 'offline', label: 'Offline-first sync', cost: 95000, weeks: 2 },
  ],
  designLevels: [
    { id: 'template', label: 'Template-based', multiplier: 0.9 },
    { id: 'custom', label: 'Custom UI design', multiplier: 1 },
    { id: 'premium', label: 'Premium with motion & design system', multiplier: 1.2 },
  ],
  timelines: [
    { id: 'relaxed', label: 'Flexible', note: 'Standard pace', multiplier: 0.95 },
    { id: 'normal', label: 'Planned', note: 'Agreed deadline', multiplier: 1 },
    { id: 'rush', label: 'Accelerated', note: 'Expanded team', multiplier: 1.3 },
  ],
  supportPlans: [
    { id: 'none', label: 'Warranty only', cost: 0 },
    { id: 'standard', label: 'Standard AMC (annual)', cost: 180000 },
    { id: 'premium', label: 'Premium AMC (annual)', cost: 320000 },
  ],
};
