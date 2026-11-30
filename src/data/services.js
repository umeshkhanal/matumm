import {
  BrainCircuit,
  Bot,
  Building2,
  Cloud,
  CloudCog,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  LineChart,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Workflow,
  Blocks,
  Network,
} from 'lucide-react';

/**
 * Core service catalogue.
 * Single source of truth for all service-related pages.
 *
 * Five core services:
 * 1. AI Solutions
 * 2. Software Development
 * 3. ERP & Business Systems
 * 4. Automation
 * 5. Cloud & Integration
 */

const RAW_SERVICES = [
  // 01. ARTIFICIAL INTELLIGENCE
  {
    slug: 'artificial-intelligence',
    id: 'ai',
    icon: BrainCircuit,
    title: 'Artificial Intelligence Solutions',
    shortTitle: 'AI Solutions',

    summary:
      'Intelligent applications, AI agents and machine learning solutions that transform business data into actionable insights and smarter decisions.',

    intro:
      'We design and develop practical AI solutions that help businesses work smarter. From intelligent assistants and generative AI applications to custom machine learning models and multi-agent systems, we bring artificial intelligence into real business workflows.',

    heroLabel: 'AI Solutions',
    heroLines: ['Intelligence That Works', 'With Your Business.'],

    visual: {
      icons: [Cpu, Database, Workflow, Bot, Sparkles, ShieldCheck],
    },

    capabilities: [
      {
        title: 'AI-powered applications',
        text: 'Intelligent web applications with AI capabilities integrated into business operations.',
      },
      {
        title: 'AI agents and multi-agent systems',
        text: 'Autonomous agents that plan, use tools and coordinate to complete complex tasks.',
      },
      {
        title: 'Machine learning solutions',
        text: 'Predictive analytics, classification, recommendation and custom ML models.',
      },
      {
        title: 'Generative AI integration',
        text: 'Integrate modern language models into applications, products and workflows.',
      },
      {
        title: 'Retrieval-Augmented Generation',
        text: 'Knowledge assistants that retrieve accurate answers from your documents and business data.',
      },
      {
        title: 'Intelligent document processing',
        text: 'Extract, classify and validate information from invoices, forms and business documents.',
      },
      {
        title: 'Computer vision solutions',
        text: 'Image recognition, object detection and visual intelligence applications.',
      },
      {
        title: 'AI consulting and integration',
        text: 'Identify practical AI opportunities and implement solutions around measurable business goals.',
      },
    ],

    outcomes: [
      'Smarter and faster business decisions',
      'Reduced manual research and processing',
      'Better use of organisational knowledge',
    ],
  },

  // 02. SOFTWARE DEVELOPMENT
  {
    slug: 'software-development',
    id: 'software',
    icon: Code2,
    title: 'Web and Software Development',
    shortTitle: 'Software Development',

    summary:
      'Modern websites, custom applications and enterprise software engineered for performance, security and long-term scalability.',

    intro:
      'We build digital products that solve real business problems. From professional corporate websites to sophisticated web applications and enterprise platforms, our development approach focuses on clean architecture, reliable performance and maintainable technology.',

    heroLabel: 'Software Development',
    heroLines: ['Software Built Around', 'Your Ambition.'],

    visual: {
      icons: [Globe, Database, Cloud, Layers, ShieldCheck, Network],
    },

    capabilities: [
      {
        title: 'Corporate website development',
        text: 'Professional, responsive and search-friendly websites that strengthen your digital presence.',
      },
      {
        title: 'Custom web applications',
        text: 'Purpose-built applications designed around your business requirements and users.',
      },
      {
        title: 'Enterprise software development',
        text: 'Scalable software platforms for managing complex organisational operations.',
      },
      {
        title: 'Backend and API development',
        text: 'Secure backend systems, REST APIs and reliable application architecture.',
      },
      {
        title: 'E-commerce solutions',
        text: 'Online stores, ordering platforms and digital commerce experiences.',
      },
      {
        title: 'Database design',
        text: 'Structured and optimised databases designed for data integrity and scalability.',
      },
      {
        title: 'Third-party integrations',
        text: 'Connect payment gateways, communication tools and external business services.',
      },
      {
        title: 'Software maintenance',
        text: 'Ongoing updates, improvements, troubleshooting and technical support.',
      },
    ],

    outcomes: [
      'A stronger and more professional digital presence',
      'Software tailored to your business',
      'Reliable platforms built for future growth',
    ],
  },

  // 03. ERP & BUSINESS SYSTEMS
  {
    slug: 'erp-business-systems',
    id: 'erp',
    icon: Building2,
    title: 'ERP & Business Systems',
    shortTitle: 'ERP & Business Systems',

    summary:
      'Integrated business management, financial, accounting and inventory systems that bring your operations together.',

    intro:
      'Managing different business operations through disconnected tools creates unnecessary complexity. We develop and implement integrated business systems that connect finance, sales, purchasing, inventory and daily operations into one organised environment.',

    heroLabel: 'ERP & Business Systems',
    heroLines: ['One System.', 'Complete Business Control.'],

    visual: {
      icons: [Building2, Database, LineChart, Layers, ShieldCheck, Workflow],
    },

    capabilities: [
      {
        title: 'ERP solutions',
        text: 'Centralised enterprise resource planning systems for connected business operations.',
      },
      {
        title: 'Business management systems',
        text: 'Manage customers, sales, purchasing, employees and daily business activities.',
      },
      {
        title: 'Financial management',
        text: 'Monitor cash flow, budgets, receivables, payables and financial performance.',
      },
      {
        title: 'Accounting and reporting',
        text: 'Organised financial records, accounting workflows and management reports.',
      },
      {
        title: 'Inventory management',
        text: 'Track stock levels, warehouse operations, product movements and inventory valuation.',
      },
      {
        title: 'CRM solutions',
        text: 'Organise customer relationships, leads, communication and sales pipelines.',
      },
      {
        title: 'Custom enterprise systems',
        text: 'Purpose-built business platforms designed around your operational requirements.',
      },
      {
        title: 'ERP integration and customisation',
        text: 'Extend existing ERP platforms and connect them with your business applications.',
      },
    ],

    outcomes: [
      'Connected business operations',
      'Greater financial and operational visibility',
      'Better control over business resources',
    ],
  },

  // 04. AUTOMATION
  {
    slug: 'business-automation',
    id: 'automation',
    icon: Workflow,
    title: 'Business Process Automation',
    shortTitle: 'Automation',

    summary:
      'Automated workflows and connected processes that reduce repetitive work, minimise errors and improve operational efficiency.',

    intro:
      'Repetitive manual processes consume valuable time and create unnecessary bottlenecks. We help businesses streamline operations through intelligent automation, structured workflows and system-driven processes that make everyday work faster, more consistent and easier to manage.',

    heroLabel: 'Business Automation',
    heroLines: ['Less Manual Work.', 'More Business Momentum.'],

    visual: {
      icons: [Workflow, RefreshCcw, Bot, Database, Layers, ShieldCheck],
    },

    capabilities: [
      {
        title: 'Business workflow automation',
        text: 'Automate repetitive tasks and everyday operational processes.',
      },
      {
        title: 'AI-powered automation',
        text: 'Combine artificial intelligence with workflows to handle more complex tasks.',
      },
      {
        title: 'Approval and notification systems',
        text: 'Automate approvals, reminders, alerts and internal communication.',
      },
      {
        title: 'Document automation',
        text: 'Generate, process and organise business documents automatically.',
      },
      {
        title: 'Data synchronisation',
        text: 'Keep information consistent across applications and business platforms.',
      },
      {
        title: 'Business process digitisation',
        text: 'Replace paper-based activities and manual records with digital workflows.',
      },
      {
        title: 'Legacy process modernisation',
        text: 'Improve outdated operational processes through modern digital solutions.',
      },
    ],

    outcomes: [
      'Less repetitive administrative work',
      'Faster and more consistent processes',
      'Improved operational productivity',
    ],
  },

  // 05. CLOUD & INTEGRATION
  {
    slug: 'cloud-integration',
    id: 'cloud',
    icon: CloudCog,
    title: 'Cloud & System Integration',
    shortTitle: 'Cloud & Integration',

    summary:
      'Secure cloud infrastructure, application deployment and system integrations that keep your digital ecosystem connected and accessible.',

    intro:
      'Modern businesses need reliable infrastructure and systems that communicate seamlessly. We help organisations deploy applications, establish cloud-ready environments and connect existing platforms through secure integrations and well-designed APIs.',

    heroLabel: 'Cloud & Integration',
    heroLines: ['Connected Systems.', 'Built for What Comes Next.'],

    visual: {
      icons: [Cloud, CloudCog, Database, Network, ShieldCheck, Layers],
    },

    capabilities: [
      {
        title: 'Cloud infrastructure',
        text: 'Set up and configure cloud environments for business applications and services.',
      },
      {
        title: 'Application deployment',
        text: 'Deploy and configure web applications, backend services and production environments.',
      },
      {
        title: 'Cloud migration',
        text: 'Move applications and business systems towards modern cloud environments.',
      },
      {
        title: 'API integration',
        text: 'Connect internal applications, external services and third-party platforms.',
      },
      {
        title: 'System integration',
        text: 'Create seamless communication between disconnected business applications.',
      },
      {
        title: 'Infrastructure security',
        text: 'Implement secure configurations, access controls and SSL/TLS protection.',
      },
      {
        title: 'Database infrastructure',
        text: 'Configure and maintain reliable database environments and connections.',
      },
    ],

    outcomes: [
      'Reliable and accessible digital infrastructure',
      'Better connectivity between business systems',
      'A foundation ready for future growth',
    ],
  },
];

export const SERVICES = RAW_SERVICES.map((s) => ({
  ...s,
  heroTitle: s.heroLines.join(' '),
  heroDescription: s.heroDescription || s.summary,
}));

/** Services overview page */
export const SERVICES_PAGE = {
  eyebrow: 'Our Services',
  heroLines: ['Technology That Moves', 'Business Forward.'],
  heroDescription:
    'From artificial intelligence and custom software to connected business systems, automation and cloud infrastructure, we build technology that helps businesses operate smarter and grow with confidence.',
};

export const findService = (slug) =>
  SERVICES.find((s) => s.slug === slug);