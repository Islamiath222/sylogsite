import { services } from '../data/services.js';
import { markets } from '../data/markets.js';
import { articles } from '../data/articles.js';
import { company, intro, challenge, about } from '../data/company.js';

/** Build the searchable index from approved site data. */
function buildSearchItems() {
  const pages = [
    {
      id: 'page-home',
      type: 'Page',
      title: 'Home',
      to: '/',
      description: company.description,
      keywords: [company.tagline, intro.heading, ...intro.focus, challenge.heading],
    },
    {
      id: 'page-about',
      type: 'Page',
      title: 'About Us',
      to: '/about',
      description: about.mission,
      keywords: [about.vision, ...about.who],
    },
    {
      id: 'page-services',
      type: 'Page',
      title: 'Our Services',
      to: '/services',
      description: 'Infrastructure condition assessment, asset management, field inspection, modeling and rehabilitation engineering.',
      keywords: services.map((s) => s.title),
    },
    {
      id: 'page-markets',
      type: 'Page',
      title: 'Markets We Serve',
      to: '/markets',
      description: 'Wastewater, stormwater and drainage, water distribution, transportation and municipal infrastructure.',
      keywords: markets.map((m) => m.title),
    },
    {
      id: 'page-technology',
      type: 'Page',
      title: 'Technology & Innovation',
      to: '/technology',
      description: 'Digital asset management, GIS analytics, AI-assisted defect detection and sensor-driven diagnostics.',
      keywords: ['AI', 'GIS', 'CCTV', 'laser profiling', 'sensors', 'analytics', 'digital'],
    },
    {
      id: 'page-contact',
      type: 'Page',
      title: 'Contact Us',
      to: '/contact',
      description: 'Discuss your infrastructure condition assessment, asset management or rehabilitation project with SYLOG Engineering.',
      keywords: ['inquiry', 'project', 'consultation', 'email', 'get in touch'],
    },
    {
      id: 'page-experience',
      type: 'Page',
      title: 'Experience & Insight',
      to: '/experience',
      description: 'Representative infrastructure engineering projects, qualifications, and technical insights.',
      keywords: ['projects', 'case studies', 'portfolio', 'qualifications', 'articles', 'insights', 'publications'],
    },
  ];

  const serviceItems = services.map((s) => ({
    id: `service-${s.slug}`,
    type: 'Service',
    title: s.title,
    to: `/services/${s.slug}`,
    description: s.short,
    keywords: [s.navTitle, s.subtitle, s.intro, ...(s.offerings || [])],
    offerings: s.offerings || [],
  }));

  const marketItems = markets.map((m) => ({
    id: `market-${m.slug}`,
    type: 'Market',
    title: m.title,
    to: `/markets/${m.slug}`,
    description: m.summary,
    keywords: [m.navTitle, m.description, ...(m.highlights || [])],
    offerings: m.highlights || [],
  }));

  const articleItems = articles
    .filter((a) => a.published)
    .map((a) => ({
      id: `article-${a.slug}`,
      type: 'Insight',
      title: a.title,
      to: `/insights/${a.slug}`,
      description: a.summary,
      keywords: [a.author, ...(a.body || [])],
    }));

  return [...serviceItems, ...marketItems, ...pages, ...articleItems];
}

const searchItems = buildSearchItems();

/** Search site content by multi-term query, ranked by relevance. */
export function searchSite(rawQuery, limit = 8) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);

  const scored = [];
  for (const item of searchItems) {
    const titleLower = item.title.toLowerCase();
    const descLower = (item.description || '').toLowerCase();
    const kwText = (item.keywords || []).join(' ').toLowerCase();
    const fullText = `${titleLower} ${item.type.toLowerCase()} ${descLower} ${kwText}`;

    if (!terms.every((t) => fullText.includes(t))) continue;

    let score = 0;
    if (titleLower === q) score += 100;
    else if (titleLower.startsWith(q)) score += 60;
    else if (titleLower.includes(q)) score += 40;
    for (const t of terms) {
      if (titleLower.includes(t)) score += 20;
      if (descLower.includes(t)) score += 8;
    }

    const matchedOffering = (item.offerings || []).find((o) =>
      terms.some((t) => o.toLowerCase().includes(t))
    );

    scored.push({
      ...item,
      snippet: matchedOffering && !titleLower.includes(q) ? matchedOffering : item.description,
      score,
    });
  }

  scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  return scored.slice(0, limit);
}
