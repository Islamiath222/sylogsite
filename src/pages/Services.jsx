import Seo from '../lib/Seo.jsx';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import ServiceCard from '../components/services/ServiceCard.jsx';
import CTASection from '../components/common/CTASection.jsx';
import { FlagshipServices } from '../components/home/ServicesOverview.jsx';
import { supportingServices } from '../data/services.js';

export default function Services() {
  return (
    <>
      <Seo path="/services" />
      <PageHero
        trail={[{ label: 'Home', to: '/' }, { label: 'Our Services', to: '/services' }]}
        eyebrow="Our Services"
        title="Engineering services across the infrastructure lifecycle"
        lede="From field data to capital programs, SYLOG Engineering connects assessment, analysis, rehabilitation and investment planning."
        image={{ src: 'cctv-inspection-van-crew', alt: 'Field crew operating CCTV inspection equipment beside a manhole' }}
      />
      <FlagshipServices />
      <section aria-labelledby="more-services" className="section bg-corp-light pt-16 sm:pt-20">
        <div className="container-site">
          <SectionHeading id="more-services" eyebrow="Supporting services" title="Integrated capabilities that complete the picture" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {supportingServices.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
