import { Service, Project, Product, BlogPost, JobOpening, Testimonial, FAQ } from './types';

export const services: Service[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description: 'Bespoke enterprise applications engineered to solve complex business bottlenecks. We translate your unique operational workflows into secure, scalable, and high-performance software systems.',
    icon: 'Cpu',
    features: [
      'Tailored business logic integration',
      'High-throughput architecture design',
      'Legacy system modernization',
      'Cross-platform system compatibility'
    ],
    benefits: [
      '100% customized to your precise operations',
      'Zero dependency on restrictive licensing',
      'Enhanced enterprise data security',
      'Seamless scaling as your business expands'
    ]
  },
  {
    id: 'pos-solutions',
    title: 'Advanced POS Software',
    description: 'Our flagship POS engine built for modern retailers, supermarkets, and restaurants. Features real-time multi-branch synchronization, barcode processing, offline billing, and deep sales intelligence.',
    icon: 'ReceiptText',
    features: [
      'Instant billing & receipt generation',
      'Advanced barcode & SKU management',
      'Automated batch and inventory alerts',
      'Multi-branch cloud data synchronization'
    ],
    benefits: [
      'Reduces checkout time by up to 45%',
      'Eliminates inventory leakage & stock errors',
      'Provides daily automated financial statements',
      'Fully operational offline, syncs when ready'
    ]
  },
  {
    id: 'web-development',
    title: 'Enterprise Web Development',
    description: 'Immersive, highly secure, and lightning-fast web applications. We design high-conversion portals, client dashboards, SaaS platforms, and digital storefronts optimized for global scaling.',
    icon: 'Globe',
    features: [
      'SEO & Speed-optimized React architecture',
      'Responsive interface across all device aspect ratios',
      'Robust security protocols and TLS setups',
      'Custom Content Management (CMS) hubs'
    ],
    benefits: [
      'Sub-second page load times for low bounce rates',
      'Search engine optimized structure out of the box',
      'Intuitive user experiences leading to higher conversions',
      'Secure transaction processing and data handling'
    ]
  },
  {
    id: 'mobile-apps',
    title: 'Native Mobile App Development',
    description: 'Premium iOS and Android mobile solutions. From interactive consumer apps to complex field-service tools, we deliver sleek experiences that leverage full native hardware capabilities.',
    icon: 'Smartphone',
    features: [
      'High-performance iOS & Android systems',
      'Offline-first architecture with background sync',
      'Seamless push notifications & user engagement hooks',
      'Biometric authentication & secure localized storage'
    ],
    benefits: [
      'Deep engagement with your customer base',
      'Fluid animations and native UI responsiveness',
      'Direct access to camera, location, and sensors',
      'Fully published and compliant with App Store & Google Play'
    ]
  },
  {
    id: 'erp-crm',
    title: 'Enterprise ERP & CRM Systems',
    description: 'Unify your business operations. Our unified ERP/CRM platforms manage human resources, financial accounting, procurement pipelines, and customer relationship life cycles under a single pane of glass.',
    icon: 'Layers',
    features: [
      'End-to-end sales pipeline tracking',
      'Automated accounting and tax ledger generation',
      'Supply chain and vendor management matrices',
      'Comprehensive customer communication history logs'
    ],
    benefits: [
      'Eliminates data silos between departments',
      'Boosts sales conversion rates via automated follow-ups',
      'Reduces operational overhead and human entry error',
      'Empowers executives with real-time consolidated reports'
    ]
  },
  {
    id: 'ai-automation',
    title: 'AI Solutions & Business Automation',
    description: 'Deploy next-generation intelligent agents. We integrate Gemini and LLM workflows, automated data modeling pipelines, and predictive analytics engines to eliminate manual workflows.',
    icon: 'Bot',
    features: [
      'Natural language processing & support agents',
      'Automated document parsing & data extraction',
      'Predictive consumer & sales trend forecasting',
      'Intelligent robotic process automation (RPA)'
    ],
    benefits: [
      'Automates up to 80% of repetitive workflows',
      '24/7 instant client support without human burnout',
      'Data-driven decision making based on patterns',
      'Massive reductions in operational cycle times'
    ]
  }
];

export const products: Product[] = [
  {
    id: 'nexus-pos',
    title: 'NexusPOS Professional',
    tagline: 'Modern, Lightning-Fast Point of Sale and Inventory Hub',
    description: 'A cloud-native, offline-ready POS solution designed to power retail outlets, chain stores, and high-volume supermarkets. Built with extreme attention to billing speed and inventory accuracy.',
    features: [
      'Interactive visual billing dashboard',
      'Intelligent real-time stock alert thresholds',
      'Dynamic barcode scanning & customized label design',
      'Integrated customer loyalty program matrices',
      'Complete cloud replication & offline data safety'
    ],
    icon: 'ReceiptText',
    demoUrl: 'pos-demo'
  },
  {
    id: 'nexus-erp',
    title: 'NexusERP Enterprise',
    tagline: 'The Ultimate Enterprise Resource Planning Ecosystem',
    description: 'An all-inclusive ERP solution managing finance, manufacturing, human resources, procurement, and supply chains. Ideal for medium to large enterprises seeking unified operations.',
    features: [
      'Multi-entity financial ledger consolidation',
      'Automated payroll, tax, and HR matrices',
      'Real-time material requirements planning (MRP)',
      'Warehouse spatial management with bin tracking',
      'Configurable executive business intelligence (BI) hubs'
    ],
    icon: 'Layers'
  },
  {
    id: 'nexus-crm',
    title: 'NexusCRM Suite',
    tagline: 'Strengthen Client Relationships & Drive Growth',
    description: 'Supercharge your sales force with automated leads scoring, task pipelines, customer profiling, email campaign builders, and seamless cross-channel conversation mapping.',
    features: [
      'Visual Kanban deal progression board',
      'Omnichannel inbox: Email, WhatsApp, SMS integration',
      'AI-powered follow-up prompts and auto-summaries',
      'Accurate monthly and quarterly revenue forecasts',
      'Interactive customer portal for support tickets'
    ],
    icon: 'Users'
  }
];

export const projects: Project[] = [
  {
    id: 'proj-1',
    title: 'AeroStock Multi-Warehouse Inventory',
    category: 'Logistics & Supply Chain',
    description: 'Designed and engineered a high-throughput multi-location inventory system handling over 250,000 SKUs. Featuring 3D warehouse maps, barcode-directed pick/pack lanes, and automatic reorder triggers.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
    technologies: ['React', 'ASP.NET Core', 'SQL Server', 'D3.js', 'Redis'],
    metrics: '99.98% inventory accuracy rate achieved',
    client: 'AeroGroup Global'
  },
  {
    id: 'proj-2',
    title: 'MedScribe Hospital ERP',
    category: 'Healthcare Enterprise',
    description: 'A unified healthcare system connecting patient electronic health records (EHR), automated billing systems, lab queue management, and pharmacy stock control under a single compliant framework.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'JWT Auth'],
    metrics: 'Patient wait times decreased by 34%',
    client: 'MedScribe Healthcare Group'
  },
  {
    id: 'proj-3',
    title: 'Veloce Retail POS & E-Commerce',
    category: 'Retail & POS Systems',
    description: 'A hybrid cloud retail platform that synchronizes 15 brick-and-mortar storefronts with a central Shopify warehouse. Features instant offline backup and advanced custom loyalty rewards.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop',
    technologies: ['React Native', 'Vite', 'Express', 'SQL Server', 'WebSockets'],
    metrics: 'Processed $45M+ transactions in 2025',
    client: 'Veloce Apparel Co.'
  },
  {
    id: 'proj-4',
    title: 'SmartCity IoT Command Center',
    category: 'IoT & Automation',
    description: 'Developed an interactive smart city command console mapping public utility statuses, transit networks, and environmental sensors in real-time. Created for government monitoring hubs.',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop',
    technologies: ['React', 'D3.js', 'Mqtt', 'Node.js', 'TimescaleDB'],
    metrics: 'Reduced city energy overhead by 12%',
    client: 'Municipal Dev Corp'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Why Cloud-Native ERPs are Crucial for Medium Enterprises in 2026',
    excerpt: 'Explore how migrating to unified Cloud-Native ERP systems reduces licensing costs, breaks department silos, and accelerates automation.',
    content: 'The digital landscaping of 2026 demands ultimate agility. For medium enterprises, legacy on-premise ERP configurations have morphed into structural bottlenecks. Modern, cloud-native ERP suites offer sub-second syncing, flexible access privileges, and deep API automation that scales instantly.\n\n### The Direct Cost of Legacy Silos\nHistorically, businesses handled accounting in one application, customer interactions in another, and logistics in spreadsheets. This fragmented matrix creates data mismatching, slow reconciliation periods, and blind decision-making. By consolidating into a single web-accessible system, teams can instantly view real-time margins, accurate dispatch schedules, and targeted CRM trends.\n\n### Security Standards in 2026\nMigrating to cloud environments often causes security concerns. However, modern Cloud ERP frameworks run on secured enterprise container environments, guarded by JWT-based identity providers, strict TLS 1.3 encryption, and automated database replication across distinct failure zones. This results in standard 99.99% system availability, ensuring your vital operations remain uninterrupted.',
    category: 'Enterprise Tech',
    date: 'June 14, 2026',
    author: 'M. Umair',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    tags: ['ERP', 'Cloud Solutions', 'Digital Transformation']
  },
  {
    id: 'blog-2',
    title: 'Optimizing POS Checkout Speeds: UI Patterns and Local Databases',
    excerpt: 'An in-depth technical analysis on how hybrid local state architectures keep checkout queues moving even during network blackouts.',
    content: 'In high-volume retail or busy supermarket systems, a delay of two seconds per transaction creates long checkout lines and directly harms brand loyalty. To combat this, modern retail POS systems require local-first database caching combined with optimized keyboard-centric interfaces.\n\n### Designing for Zero Interruption\nOur design patterns leverage optimized client-side state machine pipelines. Product catalogs are stored locally in IndexDB or local memory storage. When a cashier scans a barcode, the system performs a sub-millisecond local hash index search. The UI updates instantly, bypassing any slow network requests.\n\n### Smart Transaction Queues\nOnce a sale is completed, the invoice payload is queued locally in memory. An automated background sync process monitors network pings. When the network is healthy, transactions are securely synchronized with the central SQL databases using intelligent reconciliation logic to resolve any timing conflicts.',
    category: 'POS Systems',
    date: 'July 05, 2026',
    author: 'M. Umair',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=800&auto=format&fit=crop',
    tags: ['POS Software', 'React', 'Local Cache', 'Performance']
  },
  {
    id: 'blog-3',
    title: 'The AI Revolution in Business Automation: Moving Beyond Simple Chatbots',
    excerpt: 'How intelligent LLM integration with backend databases optimizes document parsing, sales forecasting, and active ticket resolutions.',
    content: 'Business automation has matured. Simply offering a button-driven chatbot on a landing page is no longer competitive. In 2026, companies are integrating advanced language model capabilities directly into their operational databases to execute smart workflows, extract data, and deliver automated support.\n\n### Automated Document Extraction\nWith advanced model processing, custom software can automatically parse incoming emails, vendor bills, and purchase orders. PDF metadata is extracted and entered directly into the CRM database automatically, completely eliminating manual billing inputs and ensuring zero transcription errors.\n\n### Predictive Forecasting\nBy connecting historical sales databases to intelligent modeling pipelines, executives can analyze complex historical patterns and receive real-time product demand recommendations, letting procurement teams pre-purchase inventory cycles ahead of seasonal rushes.',
    category: 'AI Solutions',
    date: 'July 12, 2026',
    author: 'M. Umair',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=800&auto=format&fit=crop',
    tags: ['Artificial Intelligence', 'Automation', 'Gemini API']
  }
];

export const jobOpenings: JobOpening[] = [
  {
    id: 'job-1',
    title: 'Senior Full-Stack Developer (React / .NET Core)',
    department: 'Engineering',
    location: 'Remote / Office (Lahore)',
    type: 'Full-time',
    salary: '$2,500 - $4,000 / mo',
    description: 'We are seeking a senior technical developer to lead our enterprise applications team. You will oversee architecture decisions, orchestrate React web designs, and maintain high-speed RESTful Web APIs on .NET Core with SQL Server.',
    requirements: [
      '5+ years professional full-stack development experience',
      'Strong expertise in React, TypeScript, and modern CSS frameworks like Tailwind',
      'Deep hands-on experience in C#, ASP.NET Core Web API, and Entity Framework Core',
      'Excellent understanding of SQL Server database modeling, performance indexing, and raw query optimization',
      'Solid architectural principles (Clean Architecture, CQRS, Domain-Driven Design)'
    ],
    responsibilities: [
      'Design, build, and optimize enterprise-grade ERP/CRM features and core APIs',
      'Code review team pull-requests and enforce robust security and test-coverage protocols',
      'Collaborate with product designers to map fluid UX flows into highly responsive client views',
      'Diagnose and resolve performance bottlenecks across server resources and database layers'
    ]
  },
  {
    id: 'job-2',
    title: 'Senior UI/UX Designer',
    department: 'Design',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    salary: '$1,800 - $3,000 / mo',
    description: 'Join our brand strategy team to craft interactive digital solutions. You will lead the aesthetics of NexusDev custom clients, designing gorgeous dashboards, layout blueprints, and high-conversion landing assets.',
    requirements: [
      '4+ years UX/UI design experience in B2B software, SaaS, or agency environments',
      'Highly expert in Figma, prototyping tools, wireframing, and custom style guide design',
      'Strong portfolio displaying mastery in typography, negative space, color theories, and micro-interactions',
      'Deep knowledge of user research, card sorting, and building structural application hierarchies',
      'Familiarity with HTML/CSS and Tailwind principles is a major advantage'
    ],
    responsibilities: [
      'Orchestrate intuitive desktop and mobile layouts for POS and custom client platforms',
      'Create unified design systems, brand guidelines, and vector visual kits',
      'Conduct usability interviews and translate data findings into product refinements',
      'Work side-by-side with frontend engineers to ensure high-fidelity UI conversions'
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't-1',
    name: 'Sohail Ahmad',
    role: 'Managing Director',
    company: 'Apex Supermarkets',
    content: 'NexusDev transformed our retail operations. Their NexusPOS system is ridiculously fast. Barcode processing works instantly, and we can manage all seven branches from a single dashboard. Our checkout times dropped by 40% in weeks.',
    rating: 5,
    image: 'https://ui-avatars.com/api/?name=Sohail+Ahmad&background=2563eb&color=fff&bold=true&size=128'
  },
  {
    id: 't-2',
    name: 'Aisha Malik',
    role: 'Operations Lead',
    company: 'Veloce Logistics',
    content: 'The custom inventory portal engineered by M. Umair and his team is world-class. It integrates with our transport sensors flawlessly, and alerts our procurement team before any SKU runs dry. The interface is clean, minimal, and highly professional.',
    rating: 5,
    image: 'https://ui-avatars.com/api/?name=Aisha+Malik&background=06b6d4&color=fff&bold=true&size=128'
  },
  {
    id: 't-3',
    name: 'Khurram Shahzad',
    role: 'Chief Financial Officer',
    company: 'Indus Manufacturing',
    content: 'The ERP platform designed by NexusDev successfully unified our payroll, spatial warehouse monitoring, and custom billing ledgers. We eliminated three disconnected licensing tools, saving over $24,000 in monthly operations overhead.',
    rating: 5,
    image: 'https://ui-avatars.com/api/?name=Khurram+Shahzad&background=4f46e5&color=fff&bold=true&size=128'
  }
];

export const faqs: FAQ[] = [
  {
    id: 'faq-1',
    question: 'What is your software development process?',
    answer: 'We follow a highly cooperative four-stage development cycle: Discovery & Blueprints (mapping your exact user requirements and wireframing layouts), Engineering (sprinting core codebase in agile phases with test cases), Quality Assurance (auditing security, testing speeds under load), and seamless Deployment (launching cloud architectures and training team operations).'
  },
  {
    id: 'faq-2',
    question: 'Can NexusPOS operate without an active internet connection?',
    answer: 'Absolutely. NexusPOS is engineered with a local-first cache database architecture. It can process items, scan barcodes, update inventory quantities, and print physical receipts completely offline. When a local network connects, it syncs transaction data to your central database automatically with Zero downtime.'
  },
  {
    id: 'faq-3',
    question: 'How long does it take to deliver a custom ERP or CRM solution?',
    answer: 'Timelines vary based on specific workflow counts, API integration requirements, and security levels. Simple, customized portals are delivered within 4 to 6 weeks, while expansive, multi-branch enterprise ERP ecosystems require 10 to 16 weeks of end-to-end development.'
  },
  {
    id: 'faq-4',
    question: 'Do you offer ongoing technical maintenance and security support?',
    answer: 'Yes, we provide flexible, tiered support agreements. This guarantees priority bug resolution, secure database backup monitoring, monthly server updates, and instant emergency troubleshooting lines to ensure your operations are consistently running at 100% capacity.'
  }
];
