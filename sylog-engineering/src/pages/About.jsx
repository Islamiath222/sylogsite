import { motion } from 'framer-motion';
import Seo from '../lib/Seo.jsx';
import PageHero from '../components/common/PageHero.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import CTASection from '../components/common/CTASection.jsx';
import { about, values, company } from '../data/company.js';
import { getIcon } from '../lib/icons.js';
import { reveal, stagger } from '../lib/motion.js';

const trail = [{ label: 'Home', to: '/' }, { label: 'About Us', to: '/about' }];

export default function About() {
  const statements = [
    { k: 'Mission', t: about.mission },
    { k: 'Vision', t: about.vision },
    { k: 'Purpose', t: about.purpose },
  ];
  return (
    <>
      <Seo path="/about" />
      <PageHero
        trail={trail}
        eyebrow="About Us"
        title="Who We Are"
        lede="A specialized engineering and infrastructure consulting firm dedicated to the performance, reliability, resilience, and sustainability of infrastructure systems."
        image={{ src: 'engineers-reviewing-network-plans', alt: 'Engineers collaborating over infrastructure network plans' }}
      />

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Company introduction" title="Engineering, technology, innovation and strategic thinking" />
          </div>
          <div className="space-y-6 lg:col-span-7">
            {about.who.map((p, i) => (
              <motion.p key={i} {...reveal} className={i === 0 ? 'text-xl font-medium leading-relaxed text-navy' : ''}>{p}</motion.p>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Mission, vision and purpose" className="bg-navy py-16 sm:py-20">
        <div className="container-site grid gap-px bg-white/15 lg:grid-cols-3">
          {statements.map((s, i) => (
            <motion.div key={s.k} {...stagger(i, 0.1)} className="bg-navy p-0 py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <p className="eyebrow !text-innov">0{i + 1}</p>
              <h2 className="mt-3 !text-3xl !text-white">{s.k}</h2>
              <p className="mt-4 text-white/80">{s.t}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section aria-labelledby="values-title" className="section">
        <div className="container-site">
          <SectionHeading id="values-title" eyebrow="Core values" title="The principles behind every engagement" />
          <ul className="mt-12 grid gap-px border border-corp-line bg-corp-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = getIcon(v.icon);
              return (
                <motion.li key={v.title} {...stagger(i % 4, 0.06)} className="group bg-white p-7 transition-colors hover:bg-navy">
                  <Icon aria-hidden="true" size={28} className="text-eng transition-colors group-hover:text-innov" />
                  <h3 className="mt-5 !text-lg transition-colors group-hover:!text-white">{v.title}</h3>
                  <p className="mt-2 text-[0.95rem] transition-colors group-hover:text-white/80">{v.text}</p>
                </motion.li>
              );
            })}
            <li className="hidden bg-corp-light lg:block" aria-hidden="true" />
          </ul>
        </div>
      </section>

      <section aria-labelledby="group-title" className="section bg-corp-light pt-0 sm:pt-0 lg:pt-0">
        <div className="container-site -mt-px grid gap-8 border-t border-navy/15 pt-16 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-5">
            <SectionHeading id="group-title" eyebrow="Our parent company" title={`Part of ${company.parent}`} />
          </div>
          <motion.p {...reveal} className="lg:col-span-7">
            As part of {company.parent}, SYLOG Engineering’s approach brings together engineering, technology, innovation, and strategic thinking to address complex infrastructure challenges.
          </motion.p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
