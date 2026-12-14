import { motion } from 'framer-motion';
import Img from '../../lib/Img.jsx';
import Breadcrumbs from './Breadcrumbs.jsx';
import { ease } from '../../lib/motion.js';

/** Inner-page hero: photo (optional) under a navy overlay, breadcrumbs, H1 and lede. */
export default function PageHero({ trail, eyebrow, title, lede, image, children }) {
  return (
    <header className="relative isolate overflow-hidden bg-navy">
      {image && (
        <Img name={image.src} alt={image.alt} priority sizes="100vw" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60" />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-innov via-eng to-transparent" />
      <div className="container-site py-16 sm:py-20 lg:py-28">
        {trail && <Breadcrumbs trail={trail} />}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="max-w-3xl">
          {eyebrow && <p className="eyebrow mb-4 !text-innov">{eyebrow}</p>}
          <h1 className="!text-white [text-wrap:balance]">{title}</h1>
          {lede && <p className="mt-6 max-w-2xl text-lg text-white/85 sm:text-xl">{lede}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
        </motion.div>
      </div>
    </header>
  );
}
