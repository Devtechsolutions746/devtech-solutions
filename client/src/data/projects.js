export const projects = [
  {
    slug: 'medisync-hospital-erp',
    title: 'MediSync Hospital Management System',
    client: 'MediSync',
    category: 'Healthcare',
    featured: true,
    tagline: 'Hospital management software',
    cover: 'from-brand-500 via-accent-blue to-accent-green',
    image: '/images/projects/medisync.svg',
    imageAlt: 'Illustrative hospital operations dashboard artwork for MediSync',
    imageLabel: 'Illustrative visual',
    liveUrl: 'https://medisync-app-theta.vercel.app/',
    summary:
      'A hospital management product designed to bring clinical and administrative workflows into one software experience.',
    challenge:
      'Hospital teams need software that supports day-to-day clinical and administrative work without adding unnecessary complexity.',
    approach:
      'Developed a hospital management application with a focus on bringing key workflows and operational information into a connected interface.',
    outcome:
      'The live application provides a unified starting point for hospital management workflows. Visit the project to explore the current experience.',
    services: ['Custom Software Development'],
    stack: [],
    metrics: [],
  },
  {
    slug: 'devpulse-github-analytics',
    title: 'DevPulse GitHub Analytics',
    client: 'DevTech demo product',
    category: 'Developer Tools',
    featured: false,
    tagline: 'A demo product for exploring public GitHub activity',
    cover: 'from-accent-blue via-brand-500 to-accent-green',
    image: '/images/projects/devpulse.svg',
    imageAlt: 'Illustrative public GitHub analytics dashboard artwork for DevPulse',
    imageLabel: 'Illustrative demo visual',
    liveUrl: 'https://devpulse-two-kappa.vercel.app/',
    summary:
      'A GitHub analytics dashboard that brings profile statistics, language mix, repository history, top repositories and recent public activity into one view.',
    challenge:
      'Reviewing a developer’s public GitHub profile means piecing together repository, language and activity information.',
    approach:
      'DevPulse presents these public GitHub signals together in a dashboard and lets users compare profiles.',
    outcome:
      'This DevTech demo product lets visitors explore and compare public GitHub profiles from one dashboard.',
    services: ['Custom Software Development'],
    stack: ['GitHub API'],
    metrics: [],
  },
  {
    slug: 'buizz-platform-development',
    title: 'Buizz.com Backend & API Development',
    client: 'Buizz',
    category: 'Web Platform',
    featured: false,
    tagline: 'Backend APIs, payments, access control and deployment',
    cover: 'from-brand-500 via-accent-blue to-accent-green',
    image: '/images/projects/buizz-platform.svg',
    imageAlt: 'Illustrative backend services dashboard for Buizz',
    imageLabel: 'Illustrative visual',
    liveUrl: 'https://buizz.com/',
    summary:
      'Backend API development, payment integration, role-based access and deployment for Buizz.com. Frontend development was outside DevTech Solutions’ scope.',
    challenge:
      'Develop backend capabilities to support a separately developed frontend, including APIs, payment processing and role-based permissions.',
    approach:
      'Developed backend APIs, integrated payment processing, implemented role-based access controls and handled deployment. Frontend development was outside DevTech Solutions’ scope.',
    outcome:
      'Delivered backend API development, payment integration, role-based access and deployment. The frontend was developed separately.',
    services: ['Backend API Development', 'Payment Integration', 'Role-Based Access', 'Deployment'],
    stack: [],
    metrics: [],
  },
  {
    slug: 'manjeet-pride-group',
    title: 'Manjeet Pride Group API Integration',
    client: 'Manjeet Pride Group',
    category: 'Real Estate',
    featured: false,
    tagline: 'Backend-to-frontend integration and production support',
    cover: 'from-accent-amber via-brand-500 to-accent-blue',
    image: '/images/projects/manjeet-pride-live.jpg',
    imageAlt: 'One World residential development page on the live Manjeet Pride Group website',
    imageLabel: 'Live website screenshot',
    liveUrl: 'https://manjeetpridegroup.com/',
    summary:
      'API and database integration work for Manjeet Pride Group’s live real-estate website.',
    challenge:
      'Connect frontend experiences with backend APIs and database-backed features.',
    approach:
      'Worked on frontend-to-backend API integration, database connectivity, live deployment and production bug fixes.',
    outcome:
      'The public website is live. The project work covered API and database integration, deployment and resolving production issues.',
    services: ['Custom Software Development', 'Cloud & DevOps'],
    stack: ['Frontend', 'Backend APIs', 'Database'],
    metrics: [],
  },
];

export const categories = ['All', ...new Set(projects.map((project) => project.category))];

export const getProject = (slug) => projects.find((project) => project.slug === slug);
export const featuredProjects = projects.filter((project) => project.featured);
