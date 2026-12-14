// Approved corporate content. Source: SYLOG_Engineering_Website_Info.docx
// Do NOT add contact details, addresses, founding dates or statistics until the owner approves them.

export const company = {
  name: 'SYLOG Engineering',
  parent: 'SYLOG Group',
  tagline: 'Assessing Infrastructure. Optimizing Performance.',
  domain: 'sylogengineering.com', // suggested only – confirm purchase/configuration before launch
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://sylogengineering.com',
  description:
    'SYLOG Engineering is a specialized infrastructure engineering and consulting firm focused on condition assessment, asset management, infrastructure analytics, and rehabilitation engineering.',
  positioning:
    'We integrate engineering expertise, advanced assessment technologies, and data-driven decision-making to help infrastructure owners understand asset conditions, manage risks, prioritize investments, extend service life, and optimize infrastructure performance. Our solutions support water, wastewater, stormwater, transportation, and municipal infrastructure systems, enabling communities to achieve reliable, resilient, and sustainable infrastructure.',
  // Verified contact details. Leave null until supplied by the owner.
  contact: {
    email: null,
    phone: null,
    address: null,
    mapEmbedUrl: null, // Google Maps embed URL, only once an approved address exists
  },
  // Official social profiles. Leave empty until supplied.
  social: [], // e.g. { label: 'LinkedIn', href: 'https://…', icon: 'linkedin' }
  legalEntityName: null, // confirm before publication
};

export const intro = {
  heading: 'Understanding Infrastructure. Engineering Better Outcomes.',
  paragraphs: [
    'SYLOG Engineering is an infrastructure-focused engineering and consulting firm specializing in condition assessment, asset management, infrastructure analytics, and rehabilitation engineering.',
    'We help municipalities, utilities, transportation agencies, and infrastructure owners understand the condition and performance of their assets, identify vulnerabilities, prioritize investments, and develop practical strategies to extend infrastructure service life.',
    'By integrating engineering expertise, field investigations, advanced assessment technologies, and data-driven decision-making, we transform complex infrastructure information into actionable solutions that improve reliability, reduce risk, and optimize lifecycle costs.',
    'Our approach connects infrastructure assessment with strategic planning and implementation, enabling our clients to make informed decisions that deliver lasting value to the communities they serve.',
  ],
  focus: ['Infrastructure condition assessment', 'Asset management', 'Infrastructure analytics', 'Rehabilitation engineering'],
};

export const challenge = {
  heading: 'Better Information. Better Decisions. Better Infrastructure.',
  body:
    'Infrastructure owners face increasing challenges associated with aging assets, limited funding, growing populations, regulatory requirements, and changing environmental conditions. At SYLOG Engineering, we believe effective infrastructure management begins with understanding what you own, how it performs, where vulnerabilities exist, and when intervention is necessary. We help our clients move from reactive maintenance toward proactive, risk-based infrastructure management.',
  pressures: [
    { key: 'aging', label: 'Aging infrastructure' },
    { key: 'funding', label: 'Limited funding' },
    { key: 'growth', label: 'Growing populations' },
    { key: 'regulation', label: 'Regulatory requirements' },
    { key: 'environment', label: 'Changing environmental conditions' },
  ],
  shift: { from: 'Reactive maintenance', to: 'Proactive, risk-based management' },
};

export const about = {
  who: [
    'SYLOG Engineering is a specialized engineering and infrastructure consulting firm dedicated to improving the performance, reliability, resilience, and sustainability of public and private infrastructure systems. Our core expertise centers on infrastructure condition assessment and asset management, supported by field investigations, engineering analysis, digital technologies, rehabilitation planning, and infrastructure improvement strategies.',
    'We recognize that infrastructure is fundamental to economic development, public health, environmental protection, and community well-being. Our purpose is to help infrastructure owners make informed decisions that preserve these essential assets and maximize the value of their investments. As part of SYLOG Group, our approach brings together engineering, technology, innovation, and strategic thinking to address complex infrastructure challenges.',
  ],
  mission:
    'To deliver innovative, practical, and data-driven engineering solutions that enable infrastructure owners to understand, manage, preserve, and optimize their assets throughout their service lives.',
  vision:
    'To become a trusted leader in infrastructure condition assessment and asset management, recognized for technical excellence, innovation, integrity, and measurable improvements in infrastructure performance.',
  purpose:
    'To help communities build a more reliable, resilient, and sustainable future through intelligent infrastructure management.',
};

export const values = [
  { icon: 'FiShield', title: 'Integrity', text: 'Professional ethics, transparency, accountability and engineering responsibility.' },
  { icon: 'FiTarget', title: 'Technical Excellence', text: 'Quality, accuracy and sound engineering judgment.' },
  { icon: 'FiCpu', title: 'Innovation', text: 'Emerging technologies, advanced analytics and innovative approaches.' },
  { icon: 'FiUsers', title: 'Client Partnership', text: 'Collaborative solutions aligned with operational and strategic objectives.' },
  { icon: 'FiGlobe', title: 'Sustainability', text: 'Responsible stewardship, lifecycle optimization and long-term planning.' },
  { icon: 'FiHeart', title: 'Safety', text: 'Health and safety of personnel, clients, contractors and communities.' },
  { icon: 'FiRefreshCw', title: 'Continuous Improvement', text: 'Better methods, technologies and processes.' },
];

export const lifecycle = [
  { n: '01', title: 'Inventory', text: 'Establish what assets exist, where they are located and their characteristics.' },
  { n: '02', title: 'Assess', text: 'Evaluate physical condition, structural integrity and operational performance.' },
  { n: '03', title: 'Analyze', text: 'Determine failure risks, deterioration trends, criticality and lifecycle implications.' },
  { n: '04', title: 'Prioritize', text: 'Identify interventions and optimize investment decisions.' },
  { n: '05', title: 'Implement', text: 'Develop engineering solutions and execute improvement strategies.' },
  { n: '06', title: 'Monitor', text: 'Track performance, update asset information and continuously improve management strategies.' },
];

export const why = {
  heading: 'Engineering Expertise. Data-Driven Decisions. Long-Term Value.',
  items: [
    { icon: 'FiCompass', title: 'Engineering-led assessments', text: 'Engineering interpretation and actionable recommendations rather than data collection alone.' },
    { icon: 'FiLink', title: 'Integrated infrastructure management', text: 'Connect assessment, risk analysis, rehabilitation and investment.' },
    { icon: 'FiCpu', title: 'Technology-driven solutions', text: 'Appropriate inspection technologies, digital tools, GIS and analytics.' },
    { icon: 'FiSliders', title: 'Practical and cost-conscious recommendations', text: 'Balance performance, operational needs, constructability and resources.' },
    { icon: 'FiUsers', title: 'Client-focused approach', text: 'Tailor solutions to each client’s objectives.' },
    { icon: 'FiTrendingUp', title: 'Long-term stewardship', text: 'Proactive maintenance, targeted rehabilitation and lifecycle optimization.' },
  ],
};

export const contactIntro =
  'Whether you are developing an infrastructure condition assessment program, evaluating aging assets, implementing an asset management system, or planning infrastructure rehabilitation, SYLOG Engineering is ready to help you identify practical solutions. We welcome opportunities to collaborate with municipalities, utilities, transportation agencies, engineering consultants, contractors, and infrastructure owners. Contact us to discuss your infrastructure challenges and explore how our engineering and asset management solutions can support your objectives.';

export const technology = {
  heading: 'Engineering Intelligence for Smarter Infrastructure',
  intro:
    'Technology is transforming how infrastructure is inspected, evaluated, maintained, and managed. SYLOG Engineering embraces innovative technologies and data-driven methodologies to improve infrastructure visibility, enhance engineering analysis, and support informed decision-making.',
  closing:
    'Our technology strategy is guided by practical engineering needs. We focus on solutions that improve data reliability, enhance operational efficiency, reduce uncertainty, and deliver measurable value.',
  // Grouping is presentational only; every item title is from the approved list.
  groups: [
    {
      title: 'Capture',
      subtitle: 'See what is really in the ground',
      items: [
        { icon: 'FiSearch', title: 'Advanced infrastructure inspection technologies' },
        { icon: 'FiRadio', title: 'Remote monitoring and sensor technologies' },
        { icon: 'FiDatabase', title: 'Digital asset inventories' },
        { icon: 'FiMap', title: 'Geographic information systems' },
      ],
    },
    {
      title: 'Analyze',
      subtitle: 'Turn data into engineering insight',
      items: [
        { icon: 'FiEye', title: 'Automated defect recognition' },
        { icon: 'FiCpu', title: 'Artificial intelligence applications in infrastructure assessment' },
        { icon: 'FiTrendingUp', title: 'Predictive analytics' },
        { icon: 'FiActivity', title: 'Infrastructure deterioration modeling' },
      ],
    },
    {
      title: 'Decide',
      subtitle: 'Support confident investment decisions',
      items: [
        { icon: 'FiBarChart2', title: 'Infrastructure data visualization' },
        { icon: 'FiLayers', title: 'Digital twins and infrastructure information models' },
        { icon: 'FiAlertTriangle', title: 'Risk-based decision-support systems' },
        { icon: 'FiDollarSign', title: 'Capital investment optimization' },
      ],
    },
  ],
};
