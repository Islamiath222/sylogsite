import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';

export default function Breadcrumbs({ trail, light = true }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${light ? 'text-white/75' : 'text-corp'}`}>
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.to} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={light ? 'font-semibold text-white' : 'font-semibold text-navy'}>{c.label}</span>
              ) : (
                <>
                  <Link to={c.to} className="hover:underline">{c.label}</Link>
                  <FiChevronRight aria-hidden="true" className="opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
