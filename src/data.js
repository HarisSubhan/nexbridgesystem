export const services = [
  {
    slug: 'software-development', title: 'Custom Software Development', category: 'Software & systems',
    short: 'Tools built around your operations, workflows, and growth.',
    summary: 'Build a dependable software system designed around the way your business actually works.',
    deliverables: [['Business platforms','Custom portals, dashboards and administrative systems.'], ['SaaS applications','Product architecture, multi-user workflows and web experiences.'], ['Business automation','Streamline recurring tasks and manual handoffs.'], ['API development','Reliable integrations with your existing tools.']]
  },
  {
    slug: 'web-development', title: 'Website Development', category: 'Digital products',
    short: 'Modern, responsive experiences designed to turn visitors into customers.',
    summary: 'A website should communicate your value, be easy to use, and perform reliably on any device.',
    deliverables: [['Business websites','Professional, multi-page websites with a clear customer journey.'], ['Web applications','Interactive interfaces and customer-facing platforms.'], ['WordPress','Flexible content-managed websites and custom implementations.'], ['Performance','Responsive layouts, accessibility and technical SEO foundations.']]
  },
  {
    slug: 'mobile-development', title: 'Mobile App Development', category: 'Digital products',
    short: 'Intuitive, cross-platform applications for the people who use them.',
    summary: 'Bring your business to iOS and Android with a thoughtfully designed, reliable mobile experience.',
    deliverables: [['React Native apps','Cross-platform application development.'], ['Mobile interfaces','User-focused flows and intuitive navigation.'], ['Backend connection','API, account access, and data integrations.'], ['Launch readiness','Testing and release preparation.']]
  },
  {
    slug: 'e-commerce', title: 'E-commerce Solutions', category: 'Digital commerce',
    short: 'Online stores built for a simple, trustworthy shopping journey.',
    summary: 'Connect your products, customers and daily operations in a digital commerce experience built for your business.',
    deliverables: [['Online stores','Product catalog, collections and responsive storefronts.'], ['Checkout experience','Clear purchase journeys and payment integration planning.'], ['Commerce operations','Inventory and order-management workflows.'], ['Performance & SEO','Technical improvements that support discovery and sales.']]
  },
  {
    slug: 'system-integration', title: 'API & System Integrations', category: 'Software & systems',
    short: 'Bring separate tools together and reduce repetitive workflows.',
    summary: 'Connect your existing technology so that information reaches the right place at the right time.',
    deliverables: [['REST & GraphQL APIs','Well-structured interfaces across applications.'], ['Platform integrations','Connect third-party services and business software.'], ['Workflow automation','Reduce duplicated manual tasks.'], ['Data synchronization','Design reliable exchanges and error handling.']]
  },
  {
    slug: 'seo-digital-growth', title: 'SEO & Digital Growth', category: 'Digital commerce',
    short: 'Improve search discoverability, site quality and the customer journey.',
    summary: 'Build a sustainable foundation for visibility through useful content, strong technical fundamentals, and measurable improvements.',
    deliverables: [['Technical SEO','Site health, indexing foundations and performance checks.'], ['On-page optimization','Clear content structure and search-focused improvements.'], ['Local SEO','Business information and local visibility foundations.'], ['Digital strategy','Identify practical priorities and track meaningful outcomes.']]
  }
];
export const solutions = [
  {title:'Business operations', text:'Build internal platforms, simplify manual workflows, and connect systems so your business can operate more efficiently.', services:['software-development','system-integration']},
  {title:'Customer experiences', text:'Create accessible, responsive web and mobile products that give customers a better experience with your business.', services:['web-development','mobile-development']},
  {title:'Digital commerce', text:'Deliver an online shopping experience designed around discovery, conversion, and smooth day-to-day operations.', services:['e-commerce','seo-digital-growth']},
  {title:'Product modernization', text:'Improve existing applications and infrastructure through focused, practical engineering rather than unnecessary rebuilding.', services:['software-development','system-integration']}
];
export const technologyGroups = [
  {title:'Frontend', description:'Responsive interfaces and maintainable frontend applications.', tools:['React','Next.js','TypeScript','JavaScript']},
  {title:'Backend & APIs', description:'Reliable server-side functionality and integrations.', tools:['Node.js','Express.js','REST APIs','GraphQL']},
  {title:'Data & storage', description:'Build a data foundation that fits your business requirements.', tools:['MongoDB','MySQL']},
  {title:'Mobile & content', description:'Reach people across devices and support content workflows.', tools:['React Native','Expo','WordPress']}
];
