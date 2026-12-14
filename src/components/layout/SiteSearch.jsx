import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiSearch, FiX } from 'react-icons/fi';
import { searchSite } from '../../lib/searchIndex.js';

export default function SiteSearch({ className = '', alwaysOpen = false, onNavigate }) {
  const [expanded, setExpanded] = useState(alwaysOpen);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const listboxId = useId();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const results = useMemo(() => searchSite(query), [query]);
  const isExpanded = alwaysOpen || expanded;
  const showDropdown = isExpanded && open && query.trim().length > 0;

  const collapse = () => {
    setOpen(false);
    setActiveIndex(-1);
    if (!alwaysOpen) {
      setExpanded(false);
      setQuery('');
    }
  };

  useEffect(() => {
    collapse();
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        collapse();
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  });

  useEffect(() => {
    if (expanded && !alwaysOpen) {
      const id = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
    return undefined;
  }, [expanded, alwaysOpen]);

  const goTo = (item) => {
    if (!item) return;
    collapse();
    if (alwaysOpen) setQuery('');
    onNavigate?.();
    navigate(item.to);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const target = activeIndex >= 0 ? results[activeIndex] : results[0];
    if (target) {
      goTo(target);
    } else if (query.trim()) {
      setOpen(true);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      collapse();
      inputRef.current?.blur();
      return;
    }
    if (!showDropdown || results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? results.length - 1 : i - 1));
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {!isExpanded ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-label="Open search"
          aria-expanded={false}
          className="flex h-10 w-10 items-center justify-center rounded-sm text-[#000000] transition-colors hover:bg-corp-light hover:text-eng"
        >
          <FiSearch aria-hidden="true" size={18} />
        </button>
      ) : (
        <form
          role="search"
          onSubmit={onSubmit}
          className={`relative flex items-center transition-all duration-200 ${
            alwaysOpen ? 'w-full' : 'w-56 sm:w-64'
          }`}
        >
          <FiSearch
            aria-hidden="true"
            className="pointer-events-none absolute left-3 text-navy/60"
            size={15}
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => {
              if (query.trim()) setOpen(true);
            }}
            onBlur={() => {
              if (!alwaysOpen && !query.trim()) {
                setTimeout(() => {
                  if (containerRef.current && !containerRef.current.contains(document.activeElement)) {
                    collapse();
                  }
                }, 120);
              }
            }}
            onKeyDown={onKeyDown}
            placeholder="Search services, markets…"
            aria-label="Search site"
            aria-expanded={showDropdown}
            aria-controls={showDropdown ? listboxId : undefined}
            aria-autocomplete="list"
            className="h-10 w-full rounded-sm border border-corp-line bg-corp-light/70 pl-9 pr-8 font-sans text-sm text-[#000000] placeholder:text-corp/70 transition-colors focus:border-eng focus:bg-white focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="button"
            onClick={() => {
              if (query) {
                setQuery('');
                setActiveIndex(-1);
                inputRef.current?.focus();
              } else if (!alwaysOpen) {
                collapse();
              }
            }}
            aria-label={query ? 'Clear search' : 'Close search'}
            className="absolute right-2 flex h-6 w-6 items-center justify-center text-corp hover:text-[#000000]"
          >
            <FiX aria-hidden="true" size={14} />
          </button>
        </form>
      )}

      {showDropdown && (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Search results"
          className="absolute right-0 top-full z-50 mt-2 w-[min(24rem,92vw)] border-t-2 border-innov bg-white shadow-lift ring-1 ring-corp-line"
        >
          {results.length > 0 ? (
            <ul className="max-h-[24rem] divide-y divide-corp-line/70 overflow-y-auto py-1">
              {results.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => goTo(item)}
                      className={`flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors ${
                        selected ? 'bg-innov-soft text-eng' : 'hover:bg-corp-light'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block font-display text-[0.65rem] font-bold uppercase tracking-[0.16em] text-eng">
                          {item.type}
                        </span>
                        <span className="mt-0.5 block font-display text-sm font-bold text-navy">
                          {item.title}
                        </span>
                        {item.snippet && (
                          <span className="mt-0.5 line-clamp-1 block text-xs text-corp">
                            {item.snippet}
                          </span>
                        )}
                      </div>
                      <FiArrowRight
                        aria-hidden="true"
                        size={14}
                        className="mt-1.5 shrink-0 text-eng"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-4 py-5 text-sm text-corp">
              <p className="font-semibold text-navy">No results for “{query.trim()}”</p>
              <p className="mt-1 text-xs">
                Try searching for condition assessment, CCTV, flow monitoring, GIS, wastewater, or pavement.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
