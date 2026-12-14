import { Link } from 'react-router-dom';
import { company } from '../../data/company.js';
import { services } from '../../data/services.js';
import { markets } from '../../data/markets.js';
import logo from '../../assets/logos/sylog-engineering-logo.webp';

const col = 'font-display text-xs font-bold uppercase tracking-[0.2em] text-innov';
const lnk = 'text-[0.95rem] text-white/75 transition-colors hover:text-white';

export default function Footer() {
  const year = new Date().getFullYear();
  const company_links = [
    { label: 'About Us', to: '/about' },
    { label: 'Technology & Innovation', to: '/technology' },
    { label: 'Experience & Insight', to: '/experience' },
    { label: 'Contact Us', to: '/contact' },
  ];
  const { contact } = company;
  const hasContact = contact.email || contact.phone || contact.address;
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-site grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Link to="/" aria-label="SYLOG Engineering – home" className="inline-block bg-white p-3">
            <img src={logo} alt="SYLOG Engineering" width="1269" height="855" loading="lazy" className="h-24 w-auto" />
          </Link>
          <p className="mt-6 font-display text-lg font-bold text-white">{company.tagline}</p>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-white/70">{company.description}</p>
          {hasContact && (
            <address className="mt-6 space-y-1 text-[0.95rem] not-italic text-white/75">
              {contact.address && <p>{contact.address}</p>}
              {contact.phone && <p><a className="hover:text-white" href={`tel:${contact.phone}`}>{contact.phone}</a></p>}
              {contact.email && <p><a className="hover:text-white" href={`mailto:${contact.email}`}>{contact.email}</a></p>}
            </address>
          )}
          {company.social.length > 0 && (
            <ul className="mt-6 flex gap-4">
              {company.social.map((s) => (
                <li key={s.href}><a className={lnk} href={s.href} rel="noopener noreferrer" target="_blank">{s.label}</a></li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Company" className="lg:col-span-2">
          <h2 className={col + ' !text-innov'}>Company</h2>
          <ul className="mt-5 space-y-3">
            {company_links.map((l) => <li key={l.to}><Link className={lnk} to={l.to}>{l.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className={col + ' !text-innov'}>Our Services</h2>
          <ul className="mt-5 space-y-3">
            {services.map((s) => <li key={s.slug}><Link className={lnk} to={`/services/${s.slug}`}>{s.navTitle}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Markets" className="lg:col-span-3">
          <h2 className={col + ' !text-innov'}>Markets We Serve</h2>
          <ul className="mt-5 space-y-3">
            {markets.map((m) => <li key={m.slug}><Link className={lnk} to={`/markets/${m.slug}`}>{m.navTitle}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {company.name}. All rights reserved.</p>
          <p>{company.name} is a {company.parent} company.</p>
        </div>
      </div>
    </footer>
  );
}
