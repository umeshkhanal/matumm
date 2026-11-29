import {
  Boxes,
  BrainCircuit,
  Briefcase,
  Cloud,
  Compass,
  Cpu,
  Database,
  Factory,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  Layers,
  LifeBuoy,
  Network,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  Truck,
  Workflow,
  Wrench,
} from 'lucide-react';

export const DIVISIONS = [
  {
    name: 'Matumm Business Systems',
    icon: Layers,
    description:
      'Business management, financial and operational software that brings accuracy and control to everyday operations.',
    link: '/services/business-software',
    linkLabel: 'Explore business software',
  },
  {
    name: 'Matumm AI Labs',
    icon: BrainCircuit,
    description:
      'Applied AI research and engineering: intelligent agents, machine learning and generative AI built for real business use.',
    link: '/services/artificial-intelligence',
    linkLabel: 'Explore AI solutions',
  },
  {
    name: 'Matumm Digital',
    icon: Sparkles,
    description:
      'Websites, web applications and digital transformation services that modernise how organisations work and engage customers.',
    link: '/services/web-development',
    linkLabel: 'Explore digital services',
  },
];

export const STRENGTHS = [
  { icon: Cpu, title: 'AI-driven innovation', text: 'We apply modern AI where it creates real value, from automation to decision support.' },
  { icon: Target, title: 'Business-focused development', text: 'Every feature starts from a business need and a measurable outcome.' },
  { icon: Network, title: 'Scalable architecture', text: 'Clean, modular systems designed to grow with your users, data and team.' },
  { icon: Wrench, title: 'Custom-built solutions', text: 'Software shaped around your processes, rather than forcing you to change them.' },
  { icon: ShieldCheck, title: 'Security-conscious engineering', text: 'Secure defaults, careful data handling and protection built in from day one.' },
  { icon: LifeBuoy, title: 'Long-term technical support', text: 'We stay with you after launch to maintain, improve and extend what we build.' },
];

export const APPROACH = [
  {
    step: '01', icon: Search, title: 'Discover', text: 'Understand business needs and challenges.',
    detail: 'We learn how your business works today: the processes, the people involved, the data you hold and where time or money is being lost.',
    activities: ['Stakeholder conversations', 'Process and data review', 'Clear problem definition'],
    deliverable: 'A shared understanding of the problem and what success looks like.',
  },
  {
    step: '02', icon: Compass, title: 'Strategise', text: 'Design an appropriate technology solution.',
    detail: 'We design the simplest solution that delivers the outcome, choosing the right mix of software, automation and AI, and plan how it will be delivered.',
    activities: ['Solution architecture', 'Scope, priorities and phases', 'Timeline and cost estimate'],
    deliverable: 'A practical plan with scope, phases and estimates.',
  },
  {
    step: '03', icon: Rocket, title: 'Develop', text: 'Engineer, test and implement the solution.',
    detail: 'We build in short iterations so you see working software early, test thoroughly and roll out carefully with training for your team.',
    activities: ['Iterative development and demos', 'Automated and user testing', 'Deployment and team training'],
    deliverable: 'Working, tested software running in your business.',
  },
  {
    step: '04', icon: RefreshCw, title: 'Evolve', text: 'Maintain, optimise and improve the product.',
    detail: 'After launch we monitor, support and improve the system, adding automation and features as your business grows.',
    activities: ['Monitoring and support', 'Performance and cost optimisation', 'New features and automation'],
    deliverable: 'A system that keeps improving alongside your business.',
  },
];

export const TECHNOLOGIES = [
  { name: 'Python', group: 'Languages' },
  { name: 'JavaScript', group: 'Languages' },
  { name: 'React', group: 'Frontend' },
  { name: 'FastAPI', group: 'Backend' },
  { name: 'PostgreSQL', group: 'Data' },
  { name: 'Machine Learning', group: 'AI' },
  { name: 'Generative AI', group: 'AI' },
  { name: 'Cloud Computing', group: 'Infrastructure' },
  { name: 'API Integration', group: 'Integration' },
  { name: 'Automation', group: 'Integration' },
];

export const TECH_AREAS = [
  { icon: BrainCircuit, title: 'Artificial intelligence', items: ['Machine Learning', 'Generative AI', 'RAG & AI agents'] },
  { icon: Database, title: 'Data & backend', items: ['Python', 'FastAPI', 'PostgreSQL'] },
  { icon: Boxes, title: 'Frontend', items: ['React', 'JavaScript', 'Responsive UI'] },
  { icon: Cloud, title: 'Cloud & integration', items: ['Cloud Computing', 'API Integration', 'Automation'] },
];

export const INDUSTRIES = [
  {
    slug: 'retail-wholesale',
    tagline: 'Stock, sales and branches in one view',
    icon: ShoppingBag,
    name: 'Retail and wholesale',
    overview: 'Retailers and wholesalers manage high transaction volumes, many products and thin margins.',
    challenges: ['Stock-outs and overstock', 'Manual sales and purchase records', 'Slow, inaccurate reporting'],
    solutions: ['Inventory management', 'Point-of-sale and order systems', 'Sales analytics dashboards'],
    useCases: ['Real-time stock across branches', 'Automated reorder alerts', 'Daily sales summaries for owners'],
  },
  {
    slug: 'finance-accounting',
    tagline: 'Less data entry, faster close',
    icon: Landmark,
    name: 'Finance and accounting',
    overview: 'Finance teams and accounting firms depend on accuracy, auditability and timely reporting.',
    challenges: ['Repetitive data entry', 'Reconciliation effort', 'Document-heavy processes'],
    solutions: ['Financial management applications', 'Intelligent document processing', 'Reporting automation'],
    useCases: ['Invoice data extraction', 'Automated reconciliations', 'Client reporting portals'],
  },
  {
    slug: 'manufacturing',
    tagline: 'Plan materials and production with confidence',
    icon: Factory,
    name: 'Manufacturing',
    overview: 'Manufacturers coordinate materials, production schedules, quality and distribution.',
    challenges: ['Limited production visibility', 'Material planning on spreadsheets', 'Disconnected systems'],
    solutions: ['Production and inventory systems', 'Demand forecasting', 'System integration'],
    useCases: ['Raw material tracking', 'Production dashboards', 'Forecast-driven purchasing'],
  },
  {
    slug: 'education',
    tagline: 'Simpler administration, smarter learning',
    icon: GraduationCap,
    name: 'Education',
    overview: 'Schools, colleges and training providers manage students, fees, content and communication.',
    challenges: ['Manual administration', 'Scattered student records', 'Limited digital learning tools'],
    solutions: ['Administration systems', 'AI learning assistants', 'Web portals'],
    useCases: ['Fee and admission management', 'Course knowledge assistants', 'Parent and student portals'],
  },
  {
    slug: 'healthcare',
    tagline: 'Efficient operations, careful data handling',
    icon: HeartPulse,
    name: 'Healthcare',
    overview: 'Clinics and healthcare providers need efficient operations alongside careful handling of sensitive data.',
    challenges: ['Appointment and record management', 'Paper-based workflows', 'Data privacy requirements'],
    solutions: ['Secure management systems', 'Workflow digitisation', 'Document automation'],
    useCases: ['Appointment scheduling', 'Digital patient intake forms', 'Inventory for medical supplies'],
  },
  {
    slug: 'logistics-distribution',
    tagline: 'Track every order from warehouse to door',
    icon: Truck,
    name: 'Logistics and distribution',
    overview: 'Distributors and logistics operators coordinate orders, vehicles, warehouses and deliveries.',
    challenges: ['Order tracking gaps', 'Route and dispatch inefficiency', 'Warehouse visibility'],
    solutions: ['Order and dispatch systems', 'Warehouse management', 'Operational analytics'],
    useCases: ['Delivery status tracking', 'Warehouse stock control', 'Distributor order portals'],
  },
  {
    slug: 'professional-services',
    tagline: 'Put your knowledge to work',
    icon: Briefcase,
    name: 'Professional services',
    overview: 'Consultancies, agencies and firms run on knowledge, time and client relationships.',
    challenges: ['Knowledge locked in documents', 'Manual proposals and reporting', 'Time and billing tracking'],
    solutions: ['RAG knowledge assistants', 'Workflow automation', 'Client portals'],
    useCases: ['Internal knowledge search', 'Proposal drafting assistance', 'Project and billing tracking'],
  },
  {
    slug: 'hospitality',
    tagline: 'Better guest experience, tighter cost control',
    icon: Hotel,
    name: 'Hospitality',
    overview: 'Hotels, restaurants and travel businesses balance guest experience with efficient operations.',
    challenges: ['Reservation management', 'Inventory and cost control', 'Guest communication'],
    solutions: ['Booking and operations systems', 'AI customer support', 'Inventory management'],
    useCases: ['Online booking', 'Automated guest enquiries', 'Kitchen and bar stock control'],
  },
];

export const SOLUTIONS = [
  {
    icon: Workflow,
    title: 'Automating repetitive business operations',
    problem: 'Teams lose hours each week to copying data between systems, chasing approvals and producing routine documents.',
    solution: 'Workflow automation and AI agents that handle rules-based tasks, route approvals and generate documents automatically.',
    benefits: ['More time for high-value work', 'Fewer manual errors', 'Faster turnaround on routine requests'],
    service: 'artificial-intelligence',
  },
  {
    icon: Landmark,
    title: 'Developing intelligent financial management systems',
    problem: 'Financial data is spread across spreadsheets and tools, making cash flow and profitability hard to see.',
    solution: 'A financial management system that centralises transactions, automates reconciliations and adds forecasting.',
    benefits: ['A single source of financial truth', 'Earlier warning of cash-flow issues', 'Audit-ready records'],
    service: 'business-software',
  },
  {
    icon: Database,
    title: 'Improving business reporting and analytics',
    problem: 'Reports take days to assemble and are often out of date by the time decision-makers see them.',
    solution: 'Connected data pipelines and dashboards that update automatically, with AI-assisted insights.',
    benefits: ['Up-to-date numbers on demand', 'Clearer performance tracking', 'Less time building reports'],
    service: 'business-software',
  },
  {
    icon: BrainCircuit,
    title: 'Creating AI-powered customer support systems',
    problem: 'Customers wait for answers to common questions while support staff repeat the same responses.',
    solution: 'AI assistants grounded in your own documentation (RAG) that answer accurately and hand off to people when needed.',
    benefits: ['Faster responses, around the clock', 'Consistent, accurate answers', 'Support staff focused on complex cases'],
    service: 'artificial-intelligence',
  },
  {
    icon: Layers,
    title: 'Developing custom enterprise applications',
    problem: 'Generic software forces workarounds, and critical processes end up in emails and spreadsheets.',
    solution: 'Custom applications built around your processes, with secure APIs and integrations to existing tools.',
    benefits: ['Software that fits your processes', 'Better control and visibility', 'Room to extend as you grow'],
    service: 'web-development',
  },
  {
    icon: Network,
    title: 'Digitising manual workflows',
    problem: 'Paper forms and manual records slow work down and make information hard to find or audit.',
    solution: 'Digital forms, structured records and connected workflows introduced in stages to minimise disruption.',
    benefits: ['Information that is easy to search', 'Clear accountability and history', 'Foundation for future automation'],
    service: 'digital-transformation',
  },
];

export const CORE_VALUES = [
  { title: 'Innovation', text: 'We explore new ideas and apply them where they make a real difference.' },
  { title: 'Integrity', text: 'We are honest about what technology can and cannot do, and we keep our word.' },
  { title: 'Customer Focus', text: 'We measure success by the results our clients achieve.' },
  { title: 'Excellence', text: 'We hold our engineering, design and communication to a high standard.' },
  { title: 'Continuous Learning', text: 'We keep learning as technology, and our clients’ needs, evolve.' },
  { title: 'Responsible Technology', text: 'We build with privacy, security and fairness in mind.' },
];
