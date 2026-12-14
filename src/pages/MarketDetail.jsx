import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import Seo, { breadcrumbLd } from '../lib/Seo.jsx';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import ServiceCard from '../components/services/ServiceCard.jsx';
import CTASection from '../components/common/CTASection.jsx';
import NotFound from './NotFound.jsx';
import { getMarket, markets } from '../data/markets.js';
import { getService } from '../data/services.js';
import { reveal } from '../lib/motion.js';

export default function MarketDetail() {
  const { slug } = useParams();
  const m = getMarket(slug);
  if (!m) return <NotFound />;
  const trail = [{ label: 'Home', to: '/' }, { label: 'Markets We Serve', to: '/markets' }, { label: m.navTitle, to: `/markets/${m.slug}` }];
  const related = m.services.map(getService).filter(Boolean);
  const others = markets.filter((x) => x.slug !== m.slug);
  const long = m.highlights.length > 8;

  return (
    <>
      <Seo path={`/markets/${m.slug}`} jsonLd={[breadcrumbLd(trail)]} />
      <PageHero trail={trail} eyebrow="Market" title={m.title} lede={m.summary} image={m.heroImage} />

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div {...reveal} className="lg:col-span-6">
            <p className="eyebrow mb-4">How we support this sector</p>
            <p className="text-xl font-medium leading-relaxed text-navy">{m.description}</p>
            {m.servicesIntro && m.servicesIntro !== 'Transportation services' && <p className="mt-6">{m.servicesIntro}</p>}
          </motion.div>
          <motion.div {...reveal} className="lg:col-span-6">
            <h2 className="!text-2xl">{m.servicesIntro === 'Transportation services' ? 'Transportation services' : 'Focus areas'}</h2>
            <ul className={`mt-5 border-t border-navy/15 ${long ? 'sm:columns-2 sm:gap-8' : ''}`}>
              {m.highlights.map((h) => (
                <li key={h} className="flex break-inside-avoid items-start gap-3 border-b border-navy/15 py-3.5 text-navy">
                  <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-eng" strokeWidth={3} />
                  <span className="font-medium">{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section aria-labelledby="mkt-services" className="section bg-corp-light pt-16 sm:pt-20">
        <div className="container-site">
          <SectionHeading id="mkt-services" eyebrow="Relevant services" title={`Services for ${m.navTitle.toLowerCase()} infrastructure`} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="other-markets" className="section">
        <div className="container-site">
          <p id="other-markets" className="eyebrow mb-4">Other markets</p>
          <ul className="flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/markets/${o.slug}`} className="inline-block border border-navy/20 px-4 py-2.5 font-display text-sm font-bold text-navy transition-colors hover:border-eng hover:text-eng">{o.navTitle}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTASection />
    </>
  );
}
