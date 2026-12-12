import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../common/Button.jsx';
import Img from '../../lib/Img.jsx';
import { ease } from '../../lib/motion.js';
import { services } from '../../data/services.js';

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[calc(100svh-6rem)] xl:min-h-[calc(100svh-6.75rem)] flex-col overflow-hidden bg-navy">
      <Img
        name="cctv-crawler-pipe-interior"
        alt="CCTV inspection crawler travelling through a large underground pipe"
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/20 sm:via-navy/75" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-900/90 via-transparent to-transparent" />
      {/* engineered-grid motif */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '64px 64px' }} />

      <div className="container-site flex flex-1 items-center pt-6 pb-20 sm:pt-8 sm:pb-28">
        <div className="max-w-3xl">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease }} className="eyebrow mb-6 flex items-center gap-3 !text-innov">
            <span aria-hidden="true" className="h-px w-10 bg-innov" />
            SYLOG Engineering · A SYLOG Group Company
          </motion.p>
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="!text-[clamp(2.05rem,8.4vw,4.75rem)] !font-extrabold !leading-[1.04] !text-white"
          >
            Assessing Infrastructure.
            <span className="block text-innov">Optimizing Performance.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.28 }} className="mt-6 max-w-xl text-lg text-white/85 sm:text-xl">
            Condition assessment and asset management solutions for reliable, resilient infrastructure.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.42 }} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button to="/services">Explore Our Services</Button>
            <Button to="/contact" variant="secondary">Discuss Your Project</Button>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-white/15 bg-navy-900/70 backdrop-blur-sm">
        <div className="container-site overflow-hidden py-5 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
          <div className="marquee-track-right">
            {[0, 1].map((dup) => (
              <ul key={dup} aria-hidden={dup === 1} className="flex shrink-0 items-center">
                {services.map((s) => (
                  <li key={`${dup}-${s.slug}`} className="flex shrink-0 items-center pr-10 text-sm font-semibold text-white/90 sm:pr-12 sm:text-[0.95rem]">
                    <span aria-hidden="true" className="mr-3 h-1.5 w-1.5 shrink-0 rounded-full bg-innov" />
                    <Link
                      to={`/services/${s.slug}`}
                      tabIndex={dup === 1 ? -1 : undefined}
                      className="whitespace-nowrap transition-colors hover:text-innov"
                    >
                      {s.navTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
