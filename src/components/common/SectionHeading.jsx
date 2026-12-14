import { motion } from 'framer-motion';
import { reveal } from '../../lib/motion.js';

export default function SectionHeading({ eyebrow, title, children, align = 'left', light = false, as: Tag = 'h2', id, className = '' }) {
  return (
    <motion.div {...reveal} className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow mb-4 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''} ${light ? '!text-innov' : ''}`}>
          <span aria-hidden="true" className={`h-px w-8 ${light ? 'bg-innov' : 'bg-eng'}`} />
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={light ? '!text-white' : ''}>{title}</Tag>
      {children && <div className={`mt-5 text-lg ${light ? 'text-white/80' : ''}`}>{children}</div>}
    </motion.div>
  );
}
