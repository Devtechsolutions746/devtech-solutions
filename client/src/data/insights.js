export const insights = [
  {
    slug: 'planning-hospital-software-workflows',
    title: 'Plan hospital software around real workflows',
    category: 'Healthcare software',
    excerpt:
      'A practical way to scope a hospital management system: start with users, handoffs and the work that needs to be easier.',
    image: '/images/insights/hospital-workflows.svg',
    imageAlt: 'Illustration of a healthcare team workflow moving through request, review and completion',
    sections: [
      {
        heading: 'Start with one workflow',
        paragraphs: [
          'List the people involved, what information each person needs, and how work moves from one role to another. Choose a recurring workflow that is small enough to observe and specific enough to improve.',
          'Avoid starting with a long feature list. A clear workflow helps decide which screens, permissions and integrations are actually needed for the first release.',
        ],
      },
      {
        heading: 'Make handoffs and ownership explicit',
        paragraphs: [
          'For each step, agree who can create, view, update or approve information. Document what should happen when a task is incomplete, duplicated or assigned to the wrong person.',
          'Healthcare teams should involve the people responsible for privacy, security and clinical governance when defining data access and retention requirements.',
        ],
      },
      {
        heading: 'Test with realistic, non-sensitive examples',
        paragraphs: [
          'Walk through the proposed screens with representative users before building every workflow. Use synthetic or de-identified examples during design and testing, and confirm any regulatory requirements with qualified advisors.',
        ],
      },
    ],
  },
  {
    slug: 'scope-a-small-software-mvp',
    title: 'Scope a software MVP without overbuilding',
    category: 'Product planning',
    excerpt:
      'Keep an early release focused by choosing one user problem, agreeing what is out of scope and validating the flow before adding extras.',
    image: '/images/insights/mvp-scope.svg',
    imageAlt: 'Illustration separating a first software release, measurement and later improvements',
    sections: [
      {
        heading: 'Define the problem and first user',
        paragraphs: [
          'Write down who the first user is, what they are trying to complete and how they handle it today. A narrow, observable problem gives the project a useful boundary.',
        ],
      },
      {
        heading: 'Separate essentials from later ideas',
        paragraphs: [
          'For each requested feature, ask whether the first user needs it to complete the core task. Record optional reports, roles and automations in a later phase instead of quietly adding them to the initial estimate.',
          'Agree the number of screens, data fields, integrations, review rounds and handover items in writing. These details make a quote easier to understand and compare.',
        ],
      },
      {
        heading: 'Plan a validation loop',
        paragraphs: [
          'Decide what you will observe after launch: task completion, support questions, or where users pause. Use that feedback to prioritize the next change rather than guessing at a large roadmap up front.',
        ],
      },
    ],
  },
  {
    slug: 'api-integration-launch-checklist',
    title: 'A practical checklist for API integrations',
    category: 'Engineering',
    excerpt:
      'Before connecting two systems, document data ownership, permissions, failure cases and how you will verify the integration after release.',
    image: '/images/insights/api-integration.svg',
    imageAlt: 'Illustration showing a source system connected through an API layer to a user interface',
    sections: [
      {
        heading: 'Agree on the source of truth',
        paragraphs: [
          'For each field, record which system owns it, how it is formatted and which system is allowed to change it. Decide how records are matched and how conflicts are resolved.',
        ],
      },
      {
        heading: 'Design for failure, not only the happy path',
        paragraphs: [
          'Check what happens when the network is unavailable, an API returns an error, a request is duplicated or a response arrives late. Use bounded retries and clear logs so a temporary fault does not create silent data loss.',
          'Keep credentials out of the browser and restrict access to the minimum needed. Review what data is sent and where it is stored before moving real user information.',
        ],
      },
      {
        heading: 'Verify the complete flow',
        paragraphs: [
          'Test valid and invalid data in a staging environment, confirm that users see helpful status messages, and document who receives alerts when the connection stops working.',
          'After deployment, monitor the integration and keep a rollback or recovery plan for changes to either system.',
        ],
      },
    ],
  },
];

export const getInsight = (slug) => insights.find((insight) => insight.slug === slug);
