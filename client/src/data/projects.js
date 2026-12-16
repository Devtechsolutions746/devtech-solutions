const allProjects = [
  {
    slug: 'medisync-hospital-erp',
    title: 'MediSync Hospital ERP',
    client: 'MediSync Healthcare',
    category: 'Healthcare',
    year: 2026,
    featured: true,
    liveUrl: 'https://medisync-app-theta.vercel.app/',
    tagline: 'Fifteen hospital departments on one platform',
    cover: 'from-brand-500 via-accent-blue to-accent-green',
    summary:
      'An end-to-end hospital management ERP unifying clinical care, pharmacy, diagnostics, finance, HR and supply chain with a twelve-model AI suite.',
    challenge:
      'The group ran nine disconnected systems across three units. Billing reconciliation took eleven days a month, stock-outs were discovered only at the counter, and management had no consolidated view of occupancy or margin.',
    approach:
      'We mapped every cross-department handoff first, then built a single operational core where a clinical event automatically drives inventory consumption, revenue recognition and cost-centre allocation. AI models were layered on top only where a measurable decision existed - bed demand, claim denial risk and expiry loss.',
    outcome:
      'Month-end close dropped from eleven days to two. Stock-outs fell by 71% in the first quarter and the executive dashboard gave leadership daily visibility into occupancy, payer mix and department profitability for the first time.',
    services: ['Custom Software Development', 'AI & Machine Learning', 'Cloud & DevOps'],
    stack: ['React', 'Node.js', 'MongoDB', 'PostgreSQL', 'Python', 'FastAPI', 'Docker', 'AWS'],
    metrics: [
      { value: '2 days', label: 'month-end close, down from 11' },
      { value: '71%', label: 'fewer pharmacy stock-outs' },
      { value: '15', label: 'departments on one system' },
      { value: '12', label: 'AI models in production' },
    ],
    duration: '9 months',
    team: '11 specialists',
  },
  {
    slug: 'orbit-social',
    title: 'Orbit Social',
    client: 'Orbit Labs',
    category: 'SaaS',
    year: 2026,
    featured: true,
    tagline: 'A social platform built for 100k concurrent users',
    cover: 'from-accent-blue via-brand-500 to-accent-lime',
    summary:
      'A real-time social network with feeds, stories, messaging and moderation tooling, engineered for scale from day one.',
    challenge:
      'The founding team had a prototype that collapsed above 2,000 concurrent users. Feed generation was synchronous, media was served unoptimised, and moderation was entirely manual.',
    approach:
      'We rebuilt the feed as a fan-out-on-write pipeline backed by Redis, moved media to an edge-cached pipeline with on-the-fly transforms, and introduced an ML moderation queue that auto-resolves 80% of reports before a human sees them.',
    outcome:
      'The platform now sustains 100k concurrent sessions at a p95 feed latency of 180ms, with infrastructure cost per active user down 44% versus the prototype.',
    services: ['Custom Software Development', 'Cloud & DevOps', 'UI/UX & Product Design'],
    stack: ['React', 'Node.js', 'Socket.IO', 'Redis', 'PostgreSQL', 'Kubernetes', 'CloudFront'],
    metrics: [
      { value: '100k', label: 'concurrent sessions sustained' },
      { value: '180ms', label: 'p95 feed latency' },
      { value: '80%', label: 'reports auto-moderated' },
      { value: '44%', label: 'lower cost per active user' },
    ],
    duration: '7 months',
    team: '8 specialists',
  },
  {
    slug: 'linklift-logistics',
    title: 'LinkLift Freight Cloud',
    client: 'LinkLift Logistics',
    category: 'Logistics',
    year: 2025,
    featured: true,
    tagline: 'Live visibility across 40,000 shipments a month',
    cover: 'from-accent-amber via-accent-rose to-brand-500',
    summary:
      'A multi-tenant freight management platform with live tracking, automated dispatch and carrier settlement.',
    challenge:
      'Dispatch ran on spreadsheets and phone calls. Customers had no visibility after pickup, and carrier settlement disputes consumed two full-time staff every month.',
    approach:
      'We built a dispatch engine that scores carriers on cost, capacity and historic on-time performance, paired with GPS ingestion for live ETAs and an automated settlement ledger that reconciles proof-of-delivery against contracted rates.',
    outcome:
      'Dispatch time per load fell from 18 minutes to under 3. Settlement disputes dropped 86% and the customer tracking portal removed roughly 400 support calls a week.',
    services: ['Custom Software Development', 'Mobile App Development', 'Cloud & DevOps'],
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'React Native', 'Mapbox', 'AWS'],
    metrics: [
      { value: '3 min', label: 'to dispatch a load, down from 18' },
      { value: '86%', label: 'fewer settlement disputes' },
      { value: '40k', label: 'shipments handled monthly' },
      { value: '400', label: 'support calls avoided weekly' },
    ],
    duration: '6 months',
    team: '7 specialists',
  },
  {
    slug: 'vaultpay-lending',
    title: 'VaultPay Lending Suite',
    client: 'Twelve Vaults Capital',
    category: 'Fintech',
    year: 2025,
    featured: false,
    tagline: 'Loan origination from application to disbursal in 9 minutes',
    cover: 'from-accent-green via-brand-500 to-accent-blue',
    summary:
      'A digital lending platform covering origination, underwriting, KYC, disbursal and collections with an ML risk engine.',
    challenge:
      'Manual underwriting took four days per application, drop-off after document upload was 61%, and the collections team worked from a static list with no prioritisation.',
    approach:
      'We rebuilt onboarding around progressive disclosure and automated KYC, trained a risk model on three years of repayment history, and gave collections a daily queue ranked by predicted recovery value.',
    outcome:
      'Time to decision fell from four days to nine minutes for 72% of applications. Application drop-off halved and early-bucket recovery improved 23%.',
    services: ['Custom Software Development', 'AI & Machine Learning'],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Python', 'XGBoost', 'Azure'],
    metrics: [
      { value: '9 min', label: 'application to decision' },
      { value: '72%', label: 'auto-decisioned applications' },
      { value: '-50%', label: 'onboarding drop-off' },
      { value: '+23%', label: 'early-bucket recovery' },
    ],
    duration: '5 months',
    team: '6 specialists',
  },
  {
    slug: 'scanwise-document-ai',
    title: 'ScanWise Document AI',
    client: 'Nimbus BPO',
    category: 'AI',
    year: 2025,
    featured: false,
    tagline: '1.2 million pages processed without a data-entry team',
    cover: 'from-accent-blue via-accent-green to-accent-lime',
    summary:
      'A document intelligence pipeline that reads, classifies and validates scanned business documents at scale.',
    challenge:
      'A 40-person data entry team keyed invoices, delivery notes and claim forms by hand, with a 6% error rate and a three-day backlog during peak periods.',
    approach:
      'We built a layout-aware extraction pipeline with per-field confidence scoring. Anything above threshold posts automatically; the rest routes to a review UI designed for keyboard-only correction in under ten seconds per document.',
    outcome:
      'The pipeline now processes 1.2 million pages a year at 92% straight-through posting. The remaining review work is handled by four people instead of forty.',
    services: ['AI & Machine Learning', 'Cloud & DevOps'],
    stack: ['Python', 'FastAPI', 'PyTorch', 'Tesseract', 'Redis', 'AWS'],
    metrics: [
      { value: '92%', label: 'straight-through processing' },
      { value: '1.2M', label: 'pages processed yearly' },
      { value: '0.4%', label: 'error rate, down from 6%' },
      { value: '10s', label: 'median review time' },
    ],
    duration: '4 months',
    team: '5 specialists',
  },
  {
    slug: 'taskflow-mobile',
    title: 'TaskFlow Field Ops',
    client: 'TaskFlow',
    category: 'Mobile',
    year: 2024,
    featured: false,
    tagline: 'Offline-first field operations for 2,000 technicians',
    cover: 'from-accent-rose via-accent-amber to-accent-lime',
    summary:
      'A React Native field-service app with offline job capture, photo evidence, signatures and route optimisation.',
    challenge:
      'Technicians worked in basements and rural sites with no signal. The existing web tool lost job data constantly, and paperwork reached the office up to a week late.',
    approach:
      'We designed an offline-first data layer with deterministic conflict resolution, compressed media queuing and background sync, plus a route optimiser that sequences each day of jobs by travel time and SLA.',
    outcome:
      'Job data now reaches the office in near real time, zero records lost in twelve months of operation, and average travel time per technician is down 22%.',
    services: ['Mobile App Development', 'UI/UX & Product Design'],
    stack: ['React Native', 'Expo', 'SQLite', 'Node.js', 'PostgreSQL'],
    metrics: [
      { value: '0', label: 'job records lost in 12 months' },
      { value: '2,000', label: 'technicians on the platform' },
      { value: '-22%', label: 'travel time per technician' },
      { value: '4.7★', label: 'internal app rating' },
    ],
    duration: '5 months',
    team: '6 specialists',
  },
  {
    slug: 'echoboard-analytics',
    title: 'EchoBoard Analytics',
    client: 'EchoBoard',
    category: 'SaaS',
    year: 2024,
    featured: false,
    tagline: 'Self-serve dashboards for non-technical teams',
    cover: 'from-brand-500 via-accent-lime to-accent-green',
    summary:
      'An embedded analytics product with a drag-and-drop report builder and natural-language querying.',
    challenge:
      'Every customer report request went through the vendor engineering team, creating a two-week queue and a constant drag on the roadmap.',
    approach:
      'We built a semantic layer over the warehouse so business users compose reports from governed metrics, backed by an LLM query interface that translates plain English into validated queries - never raw SQL against production.',
    outcome:
      'Customer report requests to engineering fell by 94%, and dashboard creation became a self-serve feature cited in a third of new deals.',
    services: ['Custom Software Development', 'AI & Machine Learning', 'UI/UX & Product Design'],
    stack: ['React', 'TypeScript', 'Node.js', 'ClickHouse', 'LangChain', 'Docker'],
    metrics: [
      { value: '-94%', label: 'report requests to engineering' },
      { value: '33%', label: 'of new deals cite the feature' },
      { value: '< 2s', label: 'median dashboard load' },
      { value: '60+', label: 'governed metrics modelled' },
    ],
    duration: '6 months',
    team: '7 specialists',
  },
  {
    slug: 'resumeforge',
    title: 'ResumeForge',
    client: 'ResumeForge',
    category: 'AI',
    year: 2024,
    featured: false,
    tagline: 'AI resume tailoring with a 3x interview lift',
    cover: 'from-accent-amber via-accent-green to-brand-500',
    summary:
      'A consumer AI product that rewrites resumes against a specific job description and scores ATS compatibility.',
    challenge:
      'Generic AI resume tools produced fluent but irrelevant output, and users could not tell whether an applicant tracking system would even parse the result.',
    approach:
      'We built a two-stage pipeline: a parser that rebuilds the resume into structured data, then a generation step constrained to the candidate\'s real experience, scored against extracted job requirements and ATS parsing rules.',
    outcome:
      'Users reported a threefold increase in interview callbacks, and the ATS score became the product\'s primary conversion driver on the pricing page.',
    services: ['AI & Machine Learning', 'UI/UX & Product Design'],
    stack: ['Next.js', 'Node.js', 'OpenAI', 'PostgreSQL', 'Stripe', 'Vercel'],
    metrics: [
      { value: '3x', label: 'reported interview callbacks' },
      { value: '48k', label: 'resumes processed' },
      { value: '91%', label: 'ATS parse success' },
      { value: '11%', label: 'free-to-paid conversion' },
    ],
    duration: '3 months',
    team: '4 specialists',
  },
  {
    slug: 'devpulse-github-analytics',
    title: 'DevPulse GitHub Analytics',
    client: 'DevPulse',
    category: 'Developer Tools',
    year: 2026,
    featured: false,
    tagline: 'A live view of any developer’s GitHub activity',
    cover: 'from-accent-blue via-brand-500 to-accent-green',
    liveUrl: 'https://devpulse-two-kappa.vercel.app/',
    summary:
      'A GitHub analytics dashboard that brings profile statistics, language mix, repository history, top repositories and recent public activity into one view, with a mode for comparing developers.',
    challenge:
      'Reviewing a developer’s public GitHub profile means piecing together repository, language and activity information. DevPulse brings these signals together in one dashboard.',
    approach:
      'Users can look up a GitHub username and explore profile statistics, language distribution, repository activity over time, top repositories and recent public activity using live GitHub data.',
    outcome:
      'Developers can explore and compare public GitHub profiles from a single analytics dashboard.',
    services: ['Developer analytics', 'GitHub API integration', 'Data visualization'],
    stack: ['GitHub API', 'Data visualization'],
    metrics: [],
  },
  {
    slug: 'manjeet-pride-group',
    title: 'Manjeet Pride Group Website',
    client: 'Manjeet Pride Group',
    category: 'Real Estate',
    year: 2026,
    featured: false,
    tagline: 'Backend integration and production delivery for a live real-estate website',
    cover: 'from-accent-amber via-brand-500 to-accent-blue',
    liveUrl: 'https://manjeetpridegroup.com/',
    summary:
      'Backend-to-frontend API integration and database connectivity for Manjeet Pride Group’s live public website.',
    challenge:
      'Connect the public-facing website to backend services and stored data so the experience works end to end.',
    approach:
      'Integrated frontend flows with backend APIs and the database, then deployed the site and addressed production issues found during validation.',
    outcome:
      'The live website is available with the requested API and database integrations in place.',
    services: [
      'Frontend and backend API integration',
      'Database integration',
      'Live deployment and production bug fixes',
    ],
    stack: ['Frontend', 'Backend APIs', 'Database'],
    metrics: [],
  },
];

const visibleProjectSlugs = new Set([
  'medisync-hospital-erp',
  'devpulse-github-analytics',
  'manjeet-pride-group',
]);

export const projects = allProjects.filter((project) => visibleProjectSlugs.has(project.slug));
export const categories = ['All', ...new Set(projects.map((project) => project.category))];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
