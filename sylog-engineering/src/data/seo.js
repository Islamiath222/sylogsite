import { services } from './services.js';
import { markets } from './markets.js';

// Page-level SEO. Titles marked "approved" come directly from the SYLOG document;
// the rest follow the same pattern and should be confirmed by the owner.
export const defaultOgImage = '/images/og-default.jpg';

export const seo = {
  '/': {
    title: 'SYLOG Engineering – Infrastructure Condition Assessment & Asset Management', // approved
    description:
      'SYLOG Engineering specializes in infrastructure condition assessment, asset management, field investigations, infrastructure analytics, rehabilitation engineering, and capital improvement planning.', // approved
  },
  '/about': {
    title: 'About SYLOG Engineering – Infrastructure Engineering Consultants', // approved
    description:
      'A specialized engineering and infrastructure consulting firm and member of SYLOG Group, dedicated to improving the performance, reliability, resilience and sustainability of infrastructure.',
  },
  '/services': {
    title: 'Infrastructure Engineering Services – Assessment, Asset Management & Rehabilitation',
    description:
      'Eight integrated services: condition assessment, asset management, field inspection, flow monitoring, GIS analytics, hydraulic modeling, rehabilitation engineering and capital planning.',
  },
  '/markets': {
    title: 'Markets We Serve – Wastewater, Stormwater, Water, Transportation & Municipal',
    description:
      'SYLOG Engineering supports wastewater, stormwater, water distribution, transportation and municipal infrastructure owners with condition assessment and asset management.',
  },
  '/technology': {
    title: 'GIS, Infrastructure Analytics and Digital Asset Management', // approved (Technology)
    description:
      'Engineering intelligence for smarter infrastructure: inspection technologies, GIS, digital asset inventories, predictive analytics and risk-based decision support.',
  },
  '/contact': {
    title: 'Contact SYLOG Engineering – Discuss Your Infrastructure Project',
    description:
      'Contact SYLOG Engineering to discuss infrastructure condition assessment, asset management, rehabilitation planning or capital improvement programs.',
  },
  '/experience': { title: 'Experience & Insight – SYLOG Engineering', description: 'Representative infrastructure experience and engineering insights from SYLOG Engineering.' },
};

services.forEach((s) => {
  seo[`/services/${s.slug}`] = { title: s.seoTitle, description: s.seoDescription };
});
markets.forEach((m) => {
  seo[`/markets/${m.slug}`] = { title: m.seoTitle, description: m.seoDescription };
});
