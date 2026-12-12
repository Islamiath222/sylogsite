import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading.jsx';
import { TextLink } from '../common/Button.jsx';
import Img from '../../lib/Img.jsx';
import { markets } from '../../data/markets.js';

export default function MarketsOverview() {
  const [active, setActive] = useState(0);
  const current = markets[active];
  return (
    <section aria-labelledby="markets-title" className="section relative overflow-hidden bg-navy">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading id="markets-title" light eyebrow="Markets we serve" title="Infrastructure sectors that communities depend on">
            Our solutions support water, wastewater, stormwater, transportation, and municipal infrastructure systems.
          </SectionHeading>
          <TextLink light to="/markets">All markets</TextLink>
        </div>

        {/* Desktop: interactive list + featured image */}
        <div className="mt-14 hidden gap-10 lg:grid lg:grid-cols-12">
          <ul className="col-span-5 border-t border-white/15">
            {markets.map((m, i) => (
              <li key={m.slug} className="border-b border-white/15">
                <Link
                  to={`/markets/${m.slug}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group flex items-center justify-between gap-4 py-6"
                >
                  <span className="flex items-baseline gap-5">
                    <span className={`font-display text-sm font-bold transition-colors ${i === active ? 'text-innov' : 'text-white/40'}`}>0{i + 1}</span>
                    <span className={`font-display text-2xl font-bold transition-colors ${i === active ? 'text-white' : 'text-white/55 group-hover:text-white'}`}>{m.title}</span>
                  </span>
                  <span aria-hidden="true" className={`text-xl text-innov transition-all ${i === active ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`}>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="relative col-span-7 min-h-[30rem] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div key={current.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="absolute inset-0">
                <Img name={current.image.src} alt={current.image.alt} sizes="55vw" className="h-full w-full object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                <p className="absolute inset-x-0 bottom-0 max-w-lg p-8 text-white/90">{current.summary}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / tablet: image cards */}
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:hidden">
          {markets.map((m, i) => (
            <li key={m.slug} className={`group relative isolate flex min-h-[15rem] overflow-hidden ${i === 0 ? 'sm:col-span-2 sm:min-h-[19rem]' : ''}`}>
              <Img name={m.image.src} alt={m.image.alt} sizes="(min-width:640px) 50vw, 100vw" className="absolute inset-0 -z-20 h-full w-full object-cover" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/55 to-navy/10" />
              <div className="mt-auto p-5">
                <h3 className="!text-xl !text-white">
                  <Link to={`/markets/${m.slug}`} className="after:absolute after:inset-0">{m.title}</Link>
                </h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
