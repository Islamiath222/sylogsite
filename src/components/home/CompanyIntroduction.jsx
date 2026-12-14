import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading.jsx';
import Img from '../../lib/Img.jsx';
import { intro } from '../../data/company.js';
import { reveal } from '../../lib/motion.js';

export default function CompanyIntroduction() {
  return (
    <section aria-labelledby="intro-title" className="section">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading id="intro-title" eyebrow="Who we are" title={intro.heading} />
          <div className="mt-8 space-y-5">
            {intro.paragraphs.map((p, i) => (
              <motion.p key={i} {...reveal} className={i === 0 ? 'text-xl font-medium leading-relaxed text-navy' : ''}>{p}</motion.p>
            ))}
          </div>
          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {intro.focus.map((f) => (
              <li key={f} className="flex items-center gap-3 border-l-2 border-innov bg-corp-light px-4 py-3 font-display text-[0.95rem] font-bold text-navy">{f}</li>
            ))}
          </ul>
        </div>
        <motion.div {...reveal} className="relative lg:col-span-6">
          <div aria-hidden="true" className="absolute -left-4 -top-4 h-3/4 w-3/4 border border-innov/60 sm:-left-6 sm:-top-6" />
          <Img name="manhole-confined-space-entry" alt="Field engineer descending into a manhole with confined-space entry equipment" sizes="(min-width:1024px) 45vw, 100vw" className="relative aspect-[4/5] w-full object-cover sm:aspect-[5/5] lg:aspect-[4/5]" />
          <div className="absolute -bottom-8 right-0 w-[58%] border-[6px] border-white bg-white shadow-lift sm:-right-6 sm:w-[48%]">
            <Img name="field-inspector-manhole-tablet" alt="Inspector recording observations on a tablet at a manhole" sizes="(min-width:1024px) 22vw, 50vw" className="aspect-[4/3] w-full object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
