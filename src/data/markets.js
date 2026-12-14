// Approved market content. Source: SYLOG_Engineering_Website_Info.docx, section 6.

export const markets = [
  {
    slug: 'wastewater',
    title: 'Wastewater Infrastructure',
    navTitle: 'Wastewater',
    summary:
      'Aging wastewater infrastructure, increasing operational demands, and regulatory requirements present significant challenges.',
    description:
      'Aging wastewater infrastructure, increasing operational demands, and regulatory requirements present significant challenges. SYLOG Engineering helps utilities evaluate collection system conditions, identify structural and hydraulic deficiencies, reduce inflow and infiltration, and develop targeted rehabilitation programs.',
    servicesIntro:
      'Services include pipeline and manhole assessments, flow monitoring, sanitary sewer evaluation surveys, hydraulic modeling, asset management and rehabilitation engineering.',
    highlights: [
      'Pipeline and manhole assessments',
      'Flow monitoring',
      'Sanitary sewer evaluation surveys',
      'Hydraulic modeling',
      'Asset management',
      'Rehabilitation engineering',
    ],
    services: ['condition-assessment', 'flow-monitoring', 'field-inspection', 'hydraulic-modeling', 'asset-management', 'rehabilitation-engineering'],
    image: { src: 'pipe-lining-before-after', alt: 'Sewer pipe interior shown before and after rehabilitation lining' },
    heroImage: { src: 'cctv-crawler-pipe-interior', alt: 'CCTV inspection crawler inside a sewer pipe' },
    seoTitle: 'Wastewater Collection System Assessment and Rehabilitation',
    seoDescription:
      'SYLOG Engineering helps utilities evaluate collection system condition, reduce inflow and infiltration and develop targeted wastewater rehabilitation programs.',
  },
  {
    slug: 'stormwater',
    title: 'Stormwater and Drainage Infrastructure',
    navTitle: 'Stormwater & Drainage',
    summary:
      'Stormwater infrastructure plays a critical role in protecting communities, transportation networks, properties, and the environment.',
    description:
      'Stormwater infrastructure plays a critical role in protecting communities, transportation networks, properties, and the environment. We assist owners in understanding condition, capacity and performance through assessments, engineering analysis and strategic asset management.',
    servicesIntro:
      'We provide solutions for storm sewers, corrugated metal pipes, culverts, drainage structures, outfalls and related facilities.',
    highlights: ['Storm sewers', 'Corrugated metal pipes', 'Culverts', 'Drainage structures', 'Outfalls and related facilities'],
    services: ['condition-assessment', 'field-inspection', 'hydraulic-modeling', 'rehabilitation-engineering', 'asset-management'],
    image: { src: 'culvert-outfall-flow', alt: 'Stormwater discharging from a bank of culverts' },
    heroImage: { src: 'cmp-rehabilitation-crew', alt: 'Crew working inside a corrugated metal pipe culvert' },
    seoTitle: 'Stormwater Infrastructure Assessment and Asset Management',
    seoDescription:
      'Condition, capacity and performance assessment for storm sewers, corrugated metal pipes, culverts, drainage structures and outfalls from SYLOG Engineering.',
  },
  {
    slug: 'water',
    title: 'Water Distribution Infrastructure',
    navTitle: 'Water Distribution',
    summary:
      'Reliable water distribution infrastructure is fundamental to public health, economic development, and community sustainability.',
    description:
      'Reliable water distribution infrastructure is fundamental to public health, economic development, and community sustainability. We support water utilities in evaluating asset condition, identifying risks, improving performance and developing long-term maintenance and replacement strategies.',
    servicesIntro: null,
    highlights: ['Asset condition evaluation', 'Risk identification', 'Performance improvement', 'Long-term maintenance and replacement strategies'],
    services: ['condition-assessment', 'flow-monitoring', 'hydraulic-modeling', 'asset-management', 'master-planning'],
    image: { src: 'water-main-excavation', alt: 'Excavation exposing a water main and fittings' },
    heroImage: { src: 'water-main-excavation', alt: 'Excavation exposing a water main and fittings' },
    seoTitle: 'Water Distribution Infrastructure Condition Assessment',
    seoDescription:
      'SYLOG Engineering supports water utilities in evaluating asset condition, identifying risks and developing long-term maintenance and replacement strategies.',
  },
  {
    slug: 'transportation',
    title: 'Transportation and Pavement Infrastructure',
    navTitle: 'Transportation & Pavement',
    summary:
      'Transportation agencies face the challenge of maintaining roadway networks while balancing competing needs and limited resources.',
    description:
      'Transportation agencies face the challenge of maintaining roadway networks while balancing competing needs and limited resources. Our approach integrates pavement condition data, deterioration modeling, treatment selection, lifecycle costs, and funding scenarios to support optimized investments.',
    servicesIntro: 'Transportation services',
    highlights: [
      'Pavement condition assessment',
      'Pavement management system development',
      'Pavement Condition Index (PCI) evaluations',
      'Pavement deterioration modeling',
      'Maintenance and rehabilitation decision frameworks',
      'Treatment selection and prioritization',
      'Pavement lifecycle cost analysis',
      'Network-level pavement performance forecasting',
      'Roadway asset inventory development',
      'Sidewalk and pedestrian infrastructure assessments',
      'Capital improvement program development',
      'Transportation infrastructure investment optimization',
    ],
    services: ['condition-assessment', 'field-inspection', 'asset-management', 'gis-analytics', 'master-planning'],
    image: { src: 'roadway-intersection-aerial', alt: 'Aerial view of a roadway intersection' },
    heroImage: { src: 'roadway-intersection-aerial', alt: 'Aerial view of a roadway intersection' },
    seoTitle: 'Pavement Management and Transportation Asset Management',
    seoDescription:
      'Pavement condition assessment, deterioration modeling, treatment selection and investment optimization for transportation agencies from SYLOG Engineering.',
  },
  {
    slug: 'municipal',
    title: 'Municipal and Public Infrastructure',
    navTitle: 'Municipal & Public',
    summary:
      'Integrated infrastructure asset management programs for cities, counties, public works departments and government agencies.',
    description:
      'Integrated infrastructure asset management programs for cities, counties, public works departments and government agencies.',
    servicesIntro: null,
    highlights: ['Cities and counties', 'Public works departments', 'Government agencies'],
    services: ['asset-management', 'condition-assessment', 'gis-analytics', 'master-planning'],
    image: { src: 'municipal-corridor-aerial', alt: 'Aerial view of a municipal roadway and waterway corridor' },
    heroImage: { src: 'municipal-corridor-aerial', alt: 'Aerial view of a municipal roadway and waterway corridor' },
    seoTitle: 'Municipal and Public Infrastructure Asset Management',
    seoDescription:
      'Integrated infrastructure asset management programs for cities, counties, public works departments and government agencies from SYLOG Engineering.',
  },
];

export const getMarket = (slug) => markets.find((m) => m.slug === slug);
