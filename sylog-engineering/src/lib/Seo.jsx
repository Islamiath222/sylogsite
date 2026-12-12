import { Helmet } from 'react-helmet-async';
import { company } from '../data/company.js';
import { seo } from '../data/seo.js';

const abs = (p) => (p.startsWith('http') ? p : `${company.siteUrl}${p}`);

export default function Seo({ path, title, description, image = '/images/og-default.jpg', noindex = false, jsonLd = [] }) {
  const meta = seo[path] || {};
  const t = title || meta.title || company.name;
  const d = description || meta.description || company.description;
  const canonical = abs(path === '/' ? '/' : path);
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: company.siteUrl,
    logo: abs('/images/sylog-engineering-logo.png'),
    description: company.description,
    parentOrganization: { '@type': 'Organization', name: company.parent },
    slogan: company.tagline,
    ...(company.social.length ? { sameAs: company.social.map((s) => s.href) } : {}),
    ...(company.contact.email ? { email: company.contact.email } : {}),
    ...(company.contact.phone ? { telephone: company.contact.phone } : {}),
  };
  const graph = [org, ...jsonLd];
  return (
    <Helmet>
      <title>{t}</title>
      <meta name="description" content={d} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={company.name} />
      <meta property="og:title" content={t} />
      <meta property="og:description" content={d} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={abs(image)} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={t} />
      <meta name="twitter:description" content={d} />
      <meta name="twitter:image" content={abs(image)} />
      <script type="application/ld+json">{JSON.stringify(graph.length === 1 ? graph[0] : graph)}</script>
    </Helmet>
  );
}

export const breadcrumbLd = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.label,
    item: abs(c.to),
  })),
});
export const serviceLd = (s) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.title,
  description: s.intro,
  provider: { '@type': 'Organization', name: company.name, url: company.siteUrl },
});
