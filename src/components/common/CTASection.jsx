import { motion } from 'framer-motion';
import Button from './Button.jsx';
import { reveal } from '../../lib/motion.js';

export default function CTASection({
  title = 'Let’s build better infrastructure together',
  text = 'Whether you are evaluating aging assets, building an asset management program or planning rehabilitation, we welcome the opportunity to discuss your infrastructure challenges.',
  label = 'Discuss Your Project',
}) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-navy py-20 sm:py-24">
      <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-96 w-96 rotate-45 border border-innov/30" />
      <div aria-hidden="true" className="absolute -bottom-32 right-24 -z-10 h-72 w-72 rotate-45 border border-eng/40" />
      <motion.div {...reveal} className="container-site">
        <div className="max-w-3xl">
          <p className="eyebrow mb-4 !text-innov">Start the conversation</p>
          <h2 id="cta-title" className="!text-white [text-wrap:balance]">{title}</h2>
          <p className="mt-5 text-lg text-white/80">{text}</p>
          <div className="mt-9"><Button to="/contact">{label}</Button></div>
        </div>
      </motion.div>
    </section>
  );
}
