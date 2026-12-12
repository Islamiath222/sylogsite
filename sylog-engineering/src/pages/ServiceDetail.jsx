import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import Seo, { breadcrumbLd, serviceLd } from '../lib/Seo.jsx';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import ServiceCard from '../components/services/ServiceCard.jsx';
import CTASection from '../components/common/CTASection.jsx';
import Img from '../lib/Img.jsx';
import NotFound from './NotFound.jsx';
import { getService, services } from '../data/services.js';
import { markets } from '../data/markets.js';
import { reveal } from '../lib/motion.js';

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = getService(slug);
  if (!s) return <NotFound />;
  const idx = services.findIndex((x) => x.slug === slug);
  const flip = idx % 2 === 1;
  const trail = [{ label: 'Home', to: '/' }, { label: 'Our Services', to: '/services' }, { label: s.navTitle, to: `/services/${s.slug}` }];
  const related = s.related.map(getService).filter(Boolean);
  const sectors = markets.filter((m) => m.services.includes(s.slug));
  const half = Math.ceil(s.offerings.length / 2);

  return (
    <>
      <Seo path={`/services/${s.slug}`} jsonLd={[breadcrumbLd(trail), serviceLd(s)]} />
      <PageHero trail={trail} eyebrow={s.flagship ? 'Flagship service' : 'Service'} title={s.title} lede={s.subtitle} image={s.heroImage} />

      <section className="section">
        <div className={`container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16`}>
          <motion.div {...reveal} className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
            <p className="eyebrow mb-4">Overview</p>
            <p className="text-xl font-medium leading-relaxed text-navy">{s.intro}</p>
            {s.closing && <p className="mt-6">{s.closing}</p>}
          </motion.div>
          <motion.div {...reveal} className={`relative lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
            <div aria-hidden="true" className={`absolute -top-4 h-2/3 w-2/3 border border-innov/60 ${flip ? '-right-4' : '-left-4'}`} />
            <Img name={s.secondaryImage.src} alt={s.secondaryImage.alt} sizes="(min-width:1024px) 40vw, 100vw" className="relative aspect-[4/3] w-full object-cover" />
          </motion.div>
        </div>
      </section>

      <section aria-labelledby="offerings" className="section bg-corp-light pt-16 sm:pt-20">
        <div className="container-site">
          <SectionHeading id="offerings" eyebrow="What we deliver" title="Detailed service offerings" />
          <div className="mt-10 border-t-4 border-navy bg-white p-6 sm:p-10">
            <div className="grid gap-x-12 md:grid-cols-2">
              {[s.offerings.slice(0, half), s.offerings.slice(half)].map((col, c) => (
                <ul key={c}>
                  {col.map((o) => (
                    <li key={o} className="flex items-start gap-4 border-b border-corp-line py-4 text-navy">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-innov-soft text-eng"><FiCheck aria-hidden="true" size={13} strokeWidth={3} /></span>
                      <span className="font-medium">{o}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          {s.closing && (
            <motion.blockquote {...reveal} className="mt-10 max-w-3xl border-l-4 border-innov pl-6 font-display text-xl font-semibold leading-snug text-navy">
              {s.closing}
            </motion.blockquote>
          )}
        </div>
      </section>

      {sectors.length > 0 && (
        <section aria-labelledby="sectors" className="section pb-0 sm:pb-0 lg:pb-0">
          <div className="container-site">
            <p id="sectors" className="eyebrow mb-4">Markets this service supports</p>
            <ul className="flex flex-wrap gap-3">
              {sectors.map((m) => (
                <li key={m.slug}>
                  <Link to={`/markets/${m.slug}`} className="inline-block border border-navy/20 px-4 py-2.5 font-display text-sm font-bold text-navy transition-colors hover:border-eng hover:text-eng">{m.navTitle}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="related" className="section">
        <div className="container-site">
          <SectionHeading id="related" eyebrow="Related services" title="Connected capabilities" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((r, i) => <ServiceCard key={r.slug} service={r} index={i} />)}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
