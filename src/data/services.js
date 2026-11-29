import {
  BrainCircuit, Bot, Building2, Cloud, Code2, Cpu, Database, Globe, Layers,
  LineChart, RefreshCcw, ShieldCheck, Sparkles, Workflow,
} from 'lucide-react';

/**
 * Service catalogue — single source of truth.
 * Add a new object here and it appears on the homepage, the Services page,
 * the footer and gets its own /services/:slug page.
 *
 * Per service:
 *  slug, icon, title, shortTitle, summary, intro, capabilities, outcomes  (existing)
 *  heroLabel  – text after "Our Services /" in the detail-page eyebrow
 *  heroLines  – hero headline, one entry per line (heroTitle is derived from it)
 *  heroDescription – optional; the hero falls back to `summary`
 *  visual.icons – icons placed around the service icon in the hero composition
 */
const RAW_SERVICES = [
  {
    slug: 'artificial-intelligence',
    icon: BrainCircuit,
    title: 'Artificial Intelligence Solutions',
    shortTitle: 'AI Solutions',
    summary:
      'AI applications, agents and automation that turn your data and documents into faster decisions and less manual work.',
    intro:
      'We design and build practical AI systems that fit how your business already works, from intelligent assistants grounded in your own knowledge to agents that carry out multi-step processes. Every solution is built around a measurable business outcome, not technology for its own sake.',
    heroLabel: 'Artificial Intelligence',
    heroLines: ['Intelligence That Works', 'With Your Business.'],
    visual: { icons: [Cpu, Database, Workflow, Bot, Sparkles, ShieldCheck] },
    capabilities: [
      { title: 'AI-powered applications', text: 'Web and internal tools with AI features built in from the start.' },
      { title: 'AI agents and multi-agent systems', text: 'Agents that plan, use tools and coordinate to complete business tasks.' },
      { title: 'Machine learning solutions', text: 'Forecasting, classification and recommendation models trained on your data.' },
      { title: 'Generative AI integration', text: 'Large language models integrated safely into products and workflows.' },
      { title: 'Retrieval-Augmented Generation (RAG)', text: 'Assistants that answer from your documents and policies, with sources.' },
      { title: 'Intelligent document processing', text: 'Extract, classify and validate data from invoices, forms and contracts.' },
      { title: 'Business process automation', text: 'Automate repetitive, rules-based work across your systems.' },
      { title: 'AI consulting and integration', text: 'Identify where AI creates value and plan a responsible rollout.' },
    ],
    outcomes: ['Less time spent on repetitive tasks', 'Faster, better-informed decisions', 'Knowledge that is easy to find and use'],
  },
  {
    slug: 'business-software',
    icon: Building2,
    title: 'Business and Financial Software',
    shortTitle: 'Business Software',
    summary:
      'Business management, finance, accounting and inventory systems built around the way your organisation actually operates.',
    intro:
      'Off-the-shelf tools rarely match local regulations, workflows and reporting needs. We build business and financial software that gives you accurate numbers, clear control over operations and room to grow.',
    heroLabel: 'Business Software',
    heroLines: ['Better Control.', 'Smarter Business Operations.'],
    visual: { icons: [LineChart, Database, Workflow, Layers, ShieldCheck, Cloud] },
    capabilities: [
      { title: 'Business management systems', text: 'Centralise sales, purchasing, customers and operations in one place.' },
      { title: 'Financial management applications', text: 'Track cash flow, budgets, receivables and payables with confidence.' },
      { title: 'Accounting and reporting solutions', text: 'Reliable ledgers and reports designed for decision-makers and auditors.' },
      { title: 'Inventory management software', text: 'Real-time stock visibility across locations, with alerts and valuation.' },
      { title: 'Workflow automation', text: 'Approvals, notifications and hand-offs that run without chasing.' },
      { title: 'Custom enterprise software', text: 'Purpose-built systems for processes no generic product handles well.' },
    ],
    outcomes: ['One reliable source of business data', 'Fewer spreadsheet errors', 'Reporting that is ready when you need it'],
  },
  {
    slug: 'web-development',
    icon: Code2,
    title: 'Web and Software Development',
    shortTitle: 'Web Development',
    summary:
      'Corporate websites, custom web applications and robust APIs engineered for performance, security and maintainability.',
    intro:
      'From a fast corporate website to a complex web platform, we engineer software with clean architecture, modern tooling and long-term maintainability in mind.',
    heroLabel: 'Web Development',
    heroLines: ['Software Built Around', 'Your Ambition.'],
    visual: { icons: [Globe, Database, Cloud, Layers, ShieldCheck, Workflow] },
    capabilities: [
      { title: 'Corporate website development', text: 'Fast, accessible and search-friendly websites that represent your brand.' },
      { title: 'Custom web applications', text: 'Secure, responsive applications tailored to your users and processes.' },
      { title: 'Backend and API development', text: 'Well-documented APIs and services built with Python and FastAPI.' },
      { title: 'E-commerce solutions', text: 'Online stores and ordering systems integrated with your operations.' },
      { title: 'Database design', text: 'Reliable PostgreSQL data models designed for integrity and scale.' },
      { title: 'Third-party integrations', text: 'Connect payment gateways, messaging, accounting and other services.' },
      { title: 'Software maintenance', text: 'Updates, monitoring, fixes and improvements after launch.' },
    ],
    outcomes: ['A professional online presence', 'Software that scales with demand', 'Lower long-term maintenance cost'],
  },
  {
    slug: 'digital-transformation',
    icon: RefreshCcw,
    title: 'Digital Transformation',
    shortTitle: 'Digital Transformation',
    summary:
      'Move from paper, spreadsheets and legacy systems to connected, cloud-ready digital operations at a pace that suits you.',
    intro:
      'Digital transformation is about people and processes as much as technology. We help organisations map how work happens today, choose the right improvements and introduce them step by step.',
    heroLabel: 'Digital Transformation',
    heroLines: ['Moving Business Beyond', 'Manual Processes.'],
    visual: { icons: [Cloud, Workflow, Database, Layers, LineChart, ShieldCheck] },
    capabilities: [
      { title: 'Business process digitisation', text: 'Replace paper forms and manual records with structured digital workflows.' },
      { title: 'Legacy software modernisation', text: 'Upgrade or rebuild ageing systems without disrupting the business.' },
      { title: 'Cloud-based solutions', text: 'Secure, accessible systems your team can use from anywhere.' },
      { title: 'Technology consulting', text: 'Independent advice on architecture, tooling and technology roadmaps.' },
      { title: 'System integration', text: 'Connect existing tools so data flows without re-entry.' },
    ],
    outcomes: ['Processes that are visible and measurable', 'Less duplicate data entry', 'A clear technology roadmap'],
  },
];

export const SERVICES = RAW_SERVICES.map((s) => ({
  ...s,
  heroTitle: s.heroLines.join(' '),
  heroDescription: s.heroDescription || s.summary,
}));

/** Copy for the /services overview hero. */
export const SERVICES_PAGE = {
  eyebrow: 'Services',
  heroLines: ['Technology That Moves', 'Business Forward.'],
  heroDescription:
    'We combine artificial intelligence, business software and modern engineering to help organisations solve problems, improve operations and create new opportunities.',
};

export const findService = (slug) => SERVICES.find((s) => s.slug === slug);