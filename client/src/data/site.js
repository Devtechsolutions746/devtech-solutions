export const site = {
  name: 'DevTech Solutions',
  tagline: 'Engineering Intelligent Software',
  description:
    'We design, build and scale custom software, AI products and cloud platforms for teams that need results, not slideware.',
  founded: 2019,
  email: 'devtechsolutions746@gmail.com',
  phone: '+91 98904 68430',
  whatsapp: '919890468430',
  address: 'Jawahar Colony, Chh. Sambhajinagar, Maharashtra 431001, India',
  hours: 'Mon - Sat, 10:00 - 19:00 IST',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'Linkedin' },
    { label: 'GitHub', href: 'https://github.com/', icon: 'Github' },
    { label: 'X', href: 'https://x.com/', icon: 'Twitter' },
    { label: 'Instagram', href: 'https://instagram.com/', icon: 'Instagram' },
  ],
};

export const navLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/blog' },
  { label: 'Careers', to: '/careers' },
];

export const stats = [
  { value: 120, suffix: '+', label: 'Products shipped' },
  { value: 38, suffix: '+', label: 'Active clients' },
  { value: 14, suffix: '', label: 'Countries served' },
  { value: 98, suffix: '%', label: 'Client retention' },
];

export const industries = [
  'Healthcare & HealthTech',
  'Fintech & Lending',
  'Logistics & Mobility',
  'Retail & D2C',
  'EdTech',
  'Manufacturing & IoT',
  'Real Estate',
  'SaaS Startups',
];

export const clientLogos = [
  'MediSync', 'Orbit Social', 'LinkLift', 'TaskFlow', 'EchoBoard',
  'DevPulse', 'ResumeForge', 'Twelve Vaults', 'BuizzOne', 'CargoRoute',
];

export const process = [
  {
    step: '01',
    title: 'Discover & Define',
    duration: '1 - 2 weeks',
    body: 'Stakeholder workshops, process mapping and a written problem statement. You leave with a scoped BRD, success metrics and a realistic budget - before a line of code is written.',
    deliverables: ['Requirement workshop', 'BRD & SRS', 'Success metrics', 'Effort estimate'],
  },
  {
    step: '02',
    title: 'Design & Prototype',
    duration: '2 - 4 weeks',
    body: 'Information architecture, wireframes and a clickable high-fidelity prototype. Real users test it before engineering starts, so expensive assumptions die early.',
    deliverables: ['User flows', 'Design system', 'Clickable prototype', 'Usability test'],
  },
  {
    step: '03',
    title: 'Build & Integrate',
    duration: '6 - 20 weeks',
    body: 'Two-week sprints with demo-able output every fortnight. Code review, automated tests and CI/CD from sprint one - not bolted on at the end.',
    deliverables: ['Sprint demos', 'Code reviews', 'Automated tests', 'Staging releases'],
  },
  {
    step: '04',
    title: 'Launch & Scale',
    duration: 'Ongoing',
    body: 'Performance budgets, security hardening, observability and a documented runbook. We stay on through hypercare and keep iterating against product metrics.',
    deliverables: ['Security audit', 'Monitoring & alerts', 'Runbook & training', 'Growth roadmap'],
  },
];

export const values = [
  {
    title: 'Senior-only delivery',
    body: 'Every engagement is staffed with engineers who have shipped production systems. No learning on your budget.',
    icon: 'Award',
  },
  {
    title: 'Fixed scope, honest scope',
    body: 'We quote what we can defend. If something is uncertain we say so, timebox it, and show you the numbers.',
    icon: 'Scale',
  },
  {
    title: 'You own everything',
    body: 'Source code, infrastructure, documentation and credentials transfer to you. No vendor lock-in, ever.',
    icon: 'KeyRound',
  },
  {
    title: 'Ship every two weeks',
    body: 'A working increment every sprint. You see progress continuously instead of a big reveal at the end.',
    icon: 'Rocket',
  },
];

export const timeline = [
  { year: '2019', title: 'Founded in Sambhajinagar', body: 'Started as a three-person team building internal tools for local manufacturers.' },
  { year: '2021', title: 'First product at scale', body: 'Shipped a multi-tenant logistics platform handling 40k shipments a month.' },
  { year: '2023', title: 'AI practice launched', body: 'Added an applied-ML team delivering OCR, forecasting and conversational AI in production.' },
  { year: '2024', title: 'Healthcare specialisation', body: 'Built MediSync - a hospital management and ERP suite now deployed across multiple units.' },
  { year: '2026', title: '120+ products shipped', body: 'A 28-person team serving clients across 14 countries with a 98% retention rate.' },
];
