import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading.jsx';
import { TextLink } from '../common/Button.jsx';
import Img from '../../lib/Img.jsx';
import { flagshipServices, supportingServices } from '../../data/services.js';
import { reveal, stagger } from '../../lib/motion.js';

export function FlagshipServices() {
  return (
    <section aria-labelledby="flagship-title" className="section">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading id="flagship-title" eyebrow="Flagship services" title="Where infrastructure decisions begin" />
          <TextLink to="/services">View all services</TextLink>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {flagshipServices.map((s, i) => (
            <motion.article key={s.slug} {...stagger(i, 0.12)} className="group relative isolate flex min-h-[26rem] overflow-hidden bg-navy sm:min-h-[32rem]">
              <Img name={s.image.src} alt={s.image.alt} sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105" />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/70 to-navy/10" />
              <div className="mt-auto p-6 sm:p-9">
                <p className="eyebrow !text-innov">0{i + 1} · Flagship</p>
                <h3 className="mt-3 !text-white sm:!text-3xl">
                  <Link to={`/services/${s.slug}`} className="after:absolute after:inset-0">{s.title}</Link>
                </h3>
                <p className="mt-3 max-w-md text-white/85">{s.short}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em] text-innov transition-colors group-hover:text-white">
                  Explore service <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SupportingServices() {
  return (
    <section aria-labelledby="supporting-title" className="section bg-corp-light pt-16 sm:pt-20">
      <div className="container-site">
        <SectionHeading id="supporting-title" eyebrow="Integrated capabilities" title="Supporting services across the asset lifecycle" />
        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {supportingServices.map((s, i) => (
            <motion.article key={s.slug} {...stagger(i % 3)} className="group relative">
              <div className="relative overflow-hidden">
                <Img name={s.image.src} alt={s.image.alt} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-0 top-0 bg-navy px-3 py-1.5 font-display text-xs font-bold text-innov">0{i + 3}</span>
              </div>
              <h3 className="mt-5 !text-xl">
                <Link to={`/services/${s.slug}`} className="after:absolute after:inset-0 group-hover:text-eng">{s.title}</Link>
              </h3>
              <p className="mt-2 text-[0.98rem]">{s.short}</p>
              <span aria-hidden="true" className="mt-4 block h-0.5 w-10 bg-innov transition-all duration-300 group-hover:w-24" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
