import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Img from '../../lib/Img.jsx';
import { stagger } from '../../lib/motion.js';

export default function ServiceCard({ service, index = 0, base = 'services', title, text }) {
  return (
    <motion.article {...stagger(index % 3)} className="group relative flex flex-col border border-corp-line bg-white transition-shadow duration-300 hover:shadow-lift">
      <div className="overflow-hidden">
        <Img name={service.image.src} alt={service.image.alt} sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="!text-xl">
          <Link to={`/${base}/${service.slug}`} className="after:absolute after:inset-0 group-hover:text-eng">{title || service.title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-[0.96rem]">{text || service.short}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-eng">
          Explore <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </motion.article>
  );
}
