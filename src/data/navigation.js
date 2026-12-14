import { services } from './services.js';
import { markets } from './markets.js';

export const buildNav = () => [
  { label: 'About Us', to: '/about' },
  {
    label: 'Our Services',
    to: '/services',
    children: services.map((s) => ({ label: s.navTitle, to: `/services/${s.slug}` })),
  },
  {
    label: 'Markets We Serve',
    to: '/markets',
    children: markets.map((m) => ({ label: m.navTitle, to: `/markets/${m.slug}` })),
  },
  { label: 'Technology & Innovation', to: '/technology' },
  { label: 'Experience & Insight', to: '/experience' },
];

export const contactLink = { label: 'Contact Us', to: '/contact' };
