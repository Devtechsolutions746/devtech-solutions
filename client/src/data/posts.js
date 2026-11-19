export const postCategories = ['All', 'Engineering', 'AI', 'Design', 'Business'];

export const posts = [
  {
    slug: 'why-fixed-price-projects-fail',
    title: 'Why most fixed-price software projects fail (and how to fix the estimate)',
    category: 'Business',
    date: '2026-09-18',
    readTime: 8,
    author: 'Pramod Kanchole',
    excerpt:
      'Fixed-price does not fail because estimating is impossible. It fails because the estimate is produced before anyone understands the problem.',
    cover: 'from-brand-500 to-accent-blue',
    tags: ['Estimation', 'Delivery', 'Contracts'],
    body: [
      {
        h: 'The estimate is written at the point of maximum ignorance',
        p: 'A vendor is asked to quote after a 45-minute call. At that moment nobody knows the approval hierarchy, the edge cases in the existing data, or that three departments disagree about what "active customer" means. The number produced is not an estimate; it is a guess with a decimal point.',
      },
      {
        h: 'Padding is not the answer',
        p: 'The usual response is to inflate the figure. This punishes clients on straightforward projects, loses you the honest ones, and still fails on genuinely complex work because the padding was arbitrary rather than tied to specific unknowns.',
      },
      {
        h: 'Separate discovery from delivery',
        p: 'Charge a small, fixed fee for a two-week discovery. Deliver a written requirement document, a clickable prototype of the riskiest flow, and an itemised estimate per module. The client can take that document to any vendor - which is exactly why they trust it.',
      },
      {
        h: 'Quote in modules, not in totals',
        p: 'A single number invites haggling over the number. A breakdown by module with effort in person-days invites a conversation about scope. "Can we drop the insurance claims module in phase one?" is a far better discussion than "can you do it for twenty percent less?".',
      },
      {
        h: 'Name your assumptions in writing',
        p: 'Every estimate rests on assumptions: data will arrive clean, one round of migration, the client provides tariff masters. Write them down. When an assumption breaks, you have a factual conversation about a change request instead of an argument about intent.',
      },
    ],
  },
  {
    slug: 'rag-systems-that-survive-production',
    title: 'Building RAG systems that survive contact with production',
    category: 'AI',
    date: '2026-08-30',
    readTime: 11,
    author: 'Aditya Rane',
    excerpt:
      'Retrieval-augmented generation demos in an afternoon and breaks in a month. Here is what actually has to be engineered.',
    cover: 'from-accent-blue to-accent-green',
    tags: ['LLM', 'RAG', 'Architecture'],
    body: [
      {
        h: 'Retrieval quality is the whole game',
        p: 'Teams spend weeks on prompt wording and minutes on chunking strategy. It should be the reverse. If the right passage is not in the context window, no prompt will save you. Measure retrieval recall separately from answer quality - they are different failure modes with different fixes.',
      },
      {
        h: 'Chunk on structure, not character count',
        p: 'Splitting every 500 characters shreds tables, separates headings from their content, and cuts clauses in half. Parse the document structure first and chunk on semantic boundaries - sections, clauses, rows - then attach the parent heading to every chunk as metadata.',
      },
      {
        h: 'Hybrid search beats pure vectors',
        p: 'Embeddings are weak at exact identifiers: invoice numbers, SKUs, drug names, policy codes. Run keyword search alongside vector search and fuse the rankings. The lift is usually larger than any embedding model upgrade.',
      },
      {
        h: 'Build the evaluation harness before the feature',
        p: 'Write 80 to 150 real questions with expected answers before you build. Every change - new model, new chunker, new prompt - runs against that set. Without it you are shipping on vibes, and the first regression will be reported by a user.',
      },
      {
        h: 'Design the refusal path',
        p: 'The most valuable behaviour in an enterprise assistant is saying "I could not find that in the documents." Force citations, verify them programmatically, and return a clean refusal when confidence is low. Users forgive a decline; they do not forgive confident fiction.',
      },
    ],
  },
  {
    slug: 'design-systems-for-small-teams',
    title: 'Design systems for teams of five, not fifty',
    category: 'Design',
    date: '2026-08-12',
    readTime: 7,
    author: 'Nikita Sharma',
    excerpt:
      'You do not need a 400-component library. You need twelve components, honest tokens and someone who enforces them.',
    cover: 'from-accent-rose to-accent-amber',
    tags: ['Design systems', 'Figma', 'Process'],
    body: [
      {
        h: 'Start with tokens, not components',
        p: 'Colour, spacing, radius, type scale and elevation. Five token sets cover most visual decisions. Lock them before anyone designs a screen and inconsistency largely stops happening on its own.',
      },
      {
        h: 'Twelve components cover 80% of screens',
        p: 'Button, input, select, checkbox, card, modal, table, tabs, toast, badge, avatar, empty state. Build those properly - every state, every size, keyboard accessible - before adding anything exotic.',
      },
      {
        h: 'Document states, not appearance',
        p: 'A screenshot tells an engineer what it looks like. It does not tell them what happens on hover with a long label in a narrow container while loading. Document behaviour and the implementation stops drifting.',
      },
      {
        h: 'One owner, reviewed weekly',
        p: 'Systems rot when everyone owns them. Name one person who reviews additions each week and has the authority to say "use the existing component". Thirty minutes a week prevents a six-month cleanup.',
      },
    ],
  },
  {
    slug: 'react-performance-checklist',
    title: 'A practical React performance checklist for real applications',
    category: 'Engineering',
    date: '2026-07-24',
    readTime: 9,
    author: 'Meera Joshi',
    excerpt:
      'Before you reach for memo, measure. Most React performance problems are architectural, not algorithmic.',
    cover: 'from-accent-green to-accent-lime',
    tags: ['React', 'Performance', 'Frontend'],
    body: [
      {
        h: 'Measure first, always',
        p: 'Open the profiler and record the interaction that feels slow. Nine times out of ten the cause is not what the team assumed. Optimising unmeasured code is how you add complexity without adding speed.',
      },
      {
        h: 'Fix the waterfall before the render',
        p: 'A component that renders in 4ms but waits 900ms for a request that waits on another request is not a rendering problem. Parallelise requests, move data fetching up, and prefetch on intent - hover or route transition.',
      },
      {
        h: 'Virtualise long lists, do not paginate around them',
        p: 'Rendering 5,000 rows is slow regardless of how well memoised each row is. Virtualisation keeps the DOM at a few dozen nodes and makes list performance independent of dataset size.',
      },
      {
        h: 'Split on routes, then on weight',
        p: 'Route-level code splitting is the cheapest win available. After that, lazily load the heavy outliers - rich text editors, chart libraries, PDF viewers, map SDKs - which often outweigh the entire rest of the bundle.',
      },
      {
        h: 'Set a budget and enforce it in CI',
        p: 'Performance without a number regresses silently. Fail the build when the main bundle exceeds its budget. It is far easier to defend 20KB today than to run a performance sprint in six months.',
      },
    ],
  },
  {
    slug: 'hospital-software-integration-reality',
    title: 'What nobody tells you about integrating hospital software',
    category: 'Engineering',
    date: '2026-07-02',
    readTime: 10,
    author: 'Pramod Kanchole',
    excerpt:
      'HL7, analyser interfaces and the politics of a patient identifier. Lessons from shipping a hospital ERP.',
    cover: 'from-brand-500 to-accent-green',
    tags: ['Healthcare', 'Integration', 'HL7'],
    body: [
      {
        h: 'The patient identifier is a political problem',
        p: 'Technically, merging duplicate records is straightforward. Organisationally it is not: registration, billing and records each believe they own the identity, and each has a legitimate reason. Resolve ownership in week one or you will rebuild the module in month six.',
      },
      {
        h: 'Analyser integration is a hardware negotiation',
        p: 'Lab analysers speak ASTM or HL7 over serial or TCP, and the vendor may charge for the interface licence. Confirm the protocol, the licence and the physical port availability before you quote the integration, not after.',
      },
      {
        h: 'Legacy data is never clean',
        p: 'Assume dates in four formats, names in mixed case with trailing spaces, and phone numbers with embedded notes. Budget a migration pass purely for profiling the data before any transformation is written.',
      },
      {
        h: 'Go live department by department',
        p: 'A big-bang cutover across a working hospital is an avoidable risk. Start with the least critical department, learn, fix, then move. Clinical staff will forgive a rough edge in stores; they will not forgive one in the emergency room.',
      },
    ],
  },
  {
    slug: 'choosing-a-development-partner',
    title: 'Twelve questions to ask before you sign with a development partner',
    category: 'Business',
    date: '2026-06-15',
    readTime: 6,
    author: 'Nikita Sharma',
    excerpt:
      'Most procurement conversations focus on price and timeline. These questions tell you far more about what delivery will feel like.',
    cover: 'from-accent-amber to-accent-rose',
    tags: ['Procurement', 'Vendors', 'Process'],
    body: [
      {
        h: 'Who exactly will write the code?',
        p: 'Ask for named profiles and their allocation percentage. Agencies routinely pitch with senior staff and deliver with juniors. Put the named team into the contract.',
      },
      {
        h: 'Show me a project that went badly',
        p: 'Every firm with real history has one. A vendor who cannot describe a failure and what changed afterwards is either inexperienced or not being candid with you.',
      },
      {
        h: 'What happens to the code if we stop working together?',
        p: 'The answer should be immediate and unambiguous: you own it, here is the repository, here are the credentials. Any hesitation is a lock-in risk worth pricing into the decision.',
      },
      {
        h: 'How will I see progress between invoices?',
        p: 'The correct answer involves a demo on a fixed cadence and access to a staging environment - not a status spreadsheet emailed on Fridays.',
      },
    ],
  },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug);
