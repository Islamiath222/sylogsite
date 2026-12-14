import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

const linkBase =
  'relative inline-flex items-center gap-1 px-2 py-2 font-display text-[0.875rem] font-semibold whitespace-nowrap transition-colors duration-200';

function DropdownItem({ item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();
  const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
  const timer = useRef();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const enter = () => { clearTimeout(timer.current); setOpen(true); };
  const leave = () => { timer.current = setTimeout(() => setOpen(false), 140); };
  const id = `menu-${item.to.replace('/', '')}`;

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
    >
      <div className="flex items-center">
        <Link to={item.to} className={`${linkBase} pr-1 text-[#000000] hover:text-eng`}>
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${open ? 'Close' : 'Open'} ${item.label} menu`}
          onClick={() => setOpen((o) => !o)}
          className="px-1.5 py-2 text-[#000000] hover:text-eng"
        >
          <FiChevronDown aria-hidden="true" className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
      <span aria-hidden="true" className={`absolute inset-x-3 -bottom-px h-0.5 origin-left bg-innov transition-transform duration-300 ${active ? 'scale-x-100' : 'scale-x-0'}`} />
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 top-full z-50 w-[min(34rem,90vw)] pt-3"
          >
            <ul className="grid grid-cols-1 gap-x-2 border-t-2 border-innov bg-white p-3 shadow-lift sm:grid-cols-2">
              <li className="sm:col-span-2">
                <Link to={item.to} className="block px-3 py-2 font-display text-xs font-bold uppercase tracking-[0.18em] text-eng hover:text-navy">
                  All {item.label.toLowerCase()}
                </Link>
              </li>
              {item.children.map((c) => (
                <li key={c.to}>
                  <Link to={c.to} className="block rounded-sm px-3 py-2.5 text-[0.95rem] font-medium text-navy transition-colors hover:bg-innov-soft hover:text-eng">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Navigation({ items }) {
  return (
    <nav aria-label="Primary" className="hidden xl:block">
      <ul className="flex items-center gap-0.5">
        {items.map((item) =>
          item.children ? (
            <DropdownItem key={item.to} item={item} />
          ) : (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `${linkBase} text-[#000000] after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:origin-left after:bg-innov after:transition-transform after:duration-300 ${
                    isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:text-eng'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}
