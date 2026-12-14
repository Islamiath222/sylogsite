import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Img from '../../lib/Img.jsx';
import { stagger } from '../../lib/motion.js';

export default function MarketCard({ market, index = 0 }) {
  return (
    <motion.article {...stagger(index % 2)} className="group relative isolate flex min-h-[20rem] overflow-hidden bg-navy">
      <Img name={market.image.src} alt={market.image.alt} sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/70 to-navy/10" />
      <div className="mt-auto p-6 sm:p-8">
        <h3 className="!text-2xl !text-white"><Link to={`/markets/${market.slug}`} className="after:absolute after:inset-0">{market.title}</Link></h3>
        <p className="mt-3 max-w-md text-[0.98rem] text-white/85">{market.summary}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-innov">
          Explore market <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </motion.article>
  );
}
