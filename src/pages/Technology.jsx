import { motion } from 'framer-motion';
import Seo, { breadcrumbLd } from '../lib/Seo.jsx';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import CTASection from '../components/common/CTASection.jsx';
import Img from '../lib/Img.jsx';
import { technology } from '../data/company.js';
import { getIcon } from '../lib/icons.js';
import { reveal, stagger } from '../lib/motion.js';

const trail = [{ label: 'Home', to: '/' }, { label: 'Technology & Innovation', to: '/technology' }];

export default function Technology() {
  return (
    <>
      <Seo path="/technology" jsonLd={[breadcrumbLd(trail)]} />
      <PageHero
        trail={trail}
        eyebrow="Technology & Innovation"
        title={technology.heading}
        lede={technology.intro}
        image={{ src: 'inspection-crawler-large-pipe', alt: 'Illuminated inspection crawler inside a large pipe' }}
      />

      <section aria-label="Technology capabilities" className="section">
        <div className="container-site">
          <div className="grid gap-px border border-corp-line bg-corp-line lg:grid-cols-3">
            {technology.groups.map((g, gi) => (
              <motion.div key={g.title} {...stagger(gi, 0.1)} className="bg-white p-7 sm:p-9">
                <p className="eyebrow">0{gi + 1}</p>
                <h2 className="mt-2 !text-3xl">{g.title}</h2>
                <p className="mt-2 font-medium text-corp">{g.subtitle}</p>
                <ul className="mt-8 space-y-5">
                  {g.items.map((it) => {
                    const Icon = getIcon(it.icon);
                    return (
                      <li key={it.title} className="flex items-start gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy text-innov"><Icon aria-hidden="true" size={19} /></span>
                        <span className="pt-1.5 font-display font-bold leading-snug text-navy">{it.title}</span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="practical" className="section bg-navy pt-0 sm:pt-0 lg:pt-0">
        <div className="container-site grid items-center gap-10 pt-16 sm:pt-20 lg:grid-cols-12 lg:gap-16 lg:pt-28">
          <div className="lg:col-span-6">
            <SectionHeading id="practical" light eyebrow="Our technology strategy" title="Guided by practical engineering needs" />
            <motion.p {...reveal} className="mt-6 text-lg text-white/85">{technology.closing}</motion.p>
          </div>
          <motion.div {...reveal} className="lg:col-span-6">
            <Img name="engineers-reviewing-network-plans" alt="Engineers reviewing infrastructure information together" sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[16/10] w-full object-cover" />
          </motion.div>
        </div>
        <div className="h-16 sm:h-20 lg:h-28" />
      </section>
      <CTASection />
    </>
  );
}
