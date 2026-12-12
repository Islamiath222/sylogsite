import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import SectionHeading from '../common/SectionHeading.jsx';
import { challenge } from '../../data/company.js';
import { reveal, stagger } from '../../lib/motion.js';

export default function Challenge() {
  return (
    <section aria-labelledby="challenge-title" className="section bg-corp-light">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading id="challenge-title" eyebrow="The challenge" title={challenge.heading} />
          <motion.p {...reveal} className="mt-8">{challenge.body}</motion.p>
          <motion.div {...reveal} className="mt-10 grid grid-cols-1 overflow-hidden border border-corp-line bg-white sm:grid-cols-[1fr_auto_1fr]">
            <div className="p-6">
              <p className="eyebrow !text-corp">From</p>
              <p className="mt-2 font-display text-xl font-bold text-navy/70">{challenge.shift.from}</p>
            </div>
            <div className="flex items-center justify-center bg-navy px-5 py-3 text-innov sm:py-0">
              <FiArrowRight aria-hidden="true" size={22} className="rotate-90 sm:rotate-0" />
            </div>
            <div className="p-6">
              <p className="eyebrow">To</p>
              <p className="mt-2 font-display text-xl font-bold text-navy">{challenge.shift.to}</p>
            </div>
          </motion.div>
        </div>
        <div className="lg:col-span-6">
          <p className="eyebrow mb-6">Pressures facing infrastructure owners</p>
          <ol className="border-t border-navy/15">
            {challenge.pressures.map((p, i) => (
              <motion.li key={p.key} {...stagger(i)} className="flex items-baseline gap-5 border-b border-navy/15 py-5">
                <span className="font-display text-sm font-bold text-eng">0{i + 1}</span>
                <span className="font-display text-xl font-bold text-navy sm:text-2xl">{p.label}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
