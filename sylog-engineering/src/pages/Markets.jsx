import Seo from '../lib/Seo.jsx';
import PageHero from '../components/common/PageHero.jsx';
import MarketCard from '../components/markets/MarketCard.jsx';
import CTASection from '../components/common/CTASection.jsx';
import { markets } from '../data/markets.js';

export default function Markets() {
  return (
    <>
      <Seo path="/markets" />
      <PageHero
        trail={[{ label: 'Home', to: '/' }, { label: 'Markets We Serve', to: '/markets' }]}
        eyebrow="Markets We Serve"
        title="Infrastructure owners we support"
        lede="Our solutions support water, wastewater, stormwater, transportation, and municipal infrastructure systems."
        image={{ src: 'municipal-corridor-aerial', alt: 'Aerial view of a municipal roadway and waterway corridor' }}
      />
      <section className="section">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {markets.map((m, i) => (
            <div key={m.slug} className={i === 0 ? 'md:col-span-2 [&>article]:min-h-[26rem]' : ''}><MarketCard market={m} index={i} /></div>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
