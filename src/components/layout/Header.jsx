import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu } from 'react-icons/fi';
import Navigation from './Navigation.jsx';
import MobileMenu from './MobileMenu.jsx';
import SiteSearch from './SiteSearch.jsx';
import Button from '../common/Button.jsx';
import { buildNav } from '../../data/navigation.js';
import logo from '../../assets/logos/sylog-engineering-logo.png';

export default function Header() {
  const items = useMemo(buildNav, []);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <header
        className={`sticky top-0 z-50 border-b bg-white transition-shadow duration-300 ${
          scrolled
            ? 'border-corp-line shadow-[0_6px_24px_-14px_rgba(6,39,69,.35)]'
            : 'border-transparent'
        }`}
      >
        <div className="container-site flex h-[6rem] items-center justify-between gap-4 xl:h-[6.75rem]">
          <Link to="/" aria-label="SYLOG Engineering – home" className="shrink-0">
            <img
              src={logo}
              alt="SYLOG Engineering – Assessing Infrastructure. Optimizing Performance."
              width="1269"
              height="855"
              className="h-[4.75rem] w-auto sm:h-[5.25rem] xl:h-[5.75rem]"
            />
          </Link>
          <Navigation items={items} />
          <div className="flex items-center gap-2.5 sm:gap-3">
            <SiteSearch className="hidden sm:block" />
            <Button to="/contact" arrow={false} variant="dark" className="hidden shrink-0 !px-4 !py-2.5 sm:inline-flex">Contact Us</Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center border border-corp-line text-[#000000] xl:hidden"
            >
              <FiMenu aria-hidden="true" size={22} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} items={items} />
    </>
  );
}
