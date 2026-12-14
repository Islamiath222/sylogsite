import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX, FiChevronDown } from 'react-icons/fi';
import Button from '../common/Button.jsx';
import SiteSearch from './SiteSearch.jsx';

function Group({ item }) {
  const [open, setOpen] = useState(false);
  const id = `m-${item.to.replace('/', '')}`;
  return (
    <li className="border-b border-corp-line">
      <div className="flex items-center justify-between">
        <Link to={item.to} className="flex-1 py-4 font-display text-lg font-bold text-navy">{item.label}</Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${open ? 'Collapse' : 'Expand'} ${item.label}`}
          onClick={() => setOpen((o) => !o)}
          className="flex h-11 w-11 items-center justify-center text-navy"
        >
          <FiChevronDown aria-hidden="true" className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden pb-3 pl-3">
            {item.children.map((c) => (
              <li key={c.to}>
                <Link to={c.to} className="block border-l-2 border-innov py-2.5 pl-4 text-[1.02rem] text-navy hover:text-eng">{c.label}</Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function MobileMenu({ open, onClose, items }) {
  const { pathname } = useLocation();
  const closeRef = useRef(null);
  const first = useRef(true);

  useEffect(() => { if (!first.current) onClose(); first.current = false; }, [pathname]); // eslint-disable-line
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[60] flex flex-col bg-white xl:hidden"
        >
          <div className="flex h-[5.25rem] items-center justify-between border-b border-corp-line px-5">
            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-eng">Menu</span>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center text-navy">
              <FiX aria-hidden="true" size={26} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 pb-8">
            <div className="py-4 border-b border-corp-line">
              <SiteSearch alwaysOpen onNavigate={onClose} />
            </div>
            <ul>
              {items.map((item) =>
                item.children ? (
                  <Group key={item.to} item={item} />
                ) : (
                  <li key={item.to} className="border-b border-corp-line">
                    <Link to={item.to} className="block py-4 font-display text-lg font-bold text-navy">{item.label}</Link>
                  </li>
                )
              )}
            </ul>
            <div className="mt-8"><Button to="/contact" className="w-full">Contact Us</Button></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
