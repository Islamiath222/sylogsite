import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const base =
  'group inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 font-display text-[0.95rem] font-bold tracking-wide transition-all duration-300 focus-visible:outline-offset-4';
const variants = {
  primary: 'bg-innov text-navy hover:bg-white hover:shadow-lift',
  secondary: 'border border-white/50 text-white hover:border-white hover:bg-white/10',
  dark: 'bg-navy text-white hover:bg-eng',
  outline: 'border border-navy/25 text-navy hover:border-eng hover:text-eng',
  blue: 'bg-eng text-white hover:bg-navy',
};

export default function Button({ to, href, variant = 'primary', arrow = true, children, className = '', ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <FiArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>;
  return <button className={cls} {...rest}>{inner}</button>;
}

export function TextLink({ to, children, className = '', light = false }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em] ${
        light ? 'text-innov hover:text-white' : 'text-eng hover:text-navy'
      } ${className}`}
    >
      {children}
      <FiArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}
