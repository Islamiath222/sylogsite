import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading.jsx';
import { why } from '../../data/company.js';
import { getIcon } from '../../lib/icons.js';
import { stagger } from '../../lib/motion.js';

export default function WhySylog() {
  return (
    <section aria-labelledby="why-title" className="section bg-corp-light">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="why-title" eyebrow="Why SYLOG Engineering?" title={why.heading} />
          </div>
        </div>
        <ul className="grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:col-span-8">
          {why.items.map((it, i) => {
            const Icon = getIcon(it.icon);
            return (
              <motion.li key={it.title} {...stagger(i % 2)} className="border-t-2 border-navy pb-8 pt-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center border border-corp-line bg-white text-eng"><Icon aria-hidden="true" size={22} /></span>
                  <span className="font-display text-4xl font-extrabold text-navy/10">0{i + 1}</span>
                </div>
                <h3 className="mt-5 !text-xl">{it.title}</h3>
                <p className="mt-2 text-[0.98rem]">{it.text}</p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
