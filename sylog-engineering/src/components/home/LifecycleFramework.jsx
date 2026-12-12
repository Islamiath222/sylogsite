import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading.jsx';
import { lifecycle } from '../../data/company.js';
import { reveal } from '../../lib/motion.js';

const R = 38; // % radius of node ring

function pos(i) {
  const a = (-90 + i * 60) * (Math.PI / 180);
  return { left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%` };
}

function Wheel({ active, setActive }) {
  // arc segments between nodes (viewBox 0..100)
  const pt = (i, r = R) => {
    const a = (-90 + i * 60) * (Math.PI / 180);
    return [50 + r * Math.cos(a), 50 + r * Math.sin(a)];
  };
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="50" cy="50" r={R + 7} fill="none" stroke="#062745" strokeOpacity=".08" />
        <circle cx="50" cy="50" r={R - 11} fill="none" stroke="#062745" strokeOpacity=".08" />
        {lifecycle.map((_, i) => {
          const [x1, y1] = pt(i);
          const [x2, y2] = pt((i + 1) % 6);
          const on = i === active;
          return (
            <path
              key={i}
              d={`M ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2}`}
              fill="none"
              stroke={on ? '#13B6EB' : '#087DB8'}
              strokeWidth={on ? 1.1 : 0.6}
              strokeDasharray="2.2 1.8"
              className="animate-dash"
            />
          );
        })}
      </svg>
      <div className="absolute left-1/2 top-1/2 flex w-[34%] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
        <span className="font-display text-[clamp(.95rem,2.6vw,1.5rem)] font-extrabold leading-none text-navy">SYLOG</span>
        <span className="mt-1 font-display text-[clamp(.4rem,1vw,.62rem)] font-bold uppercase tracking-[0.18em] text-eng">Infrastructure<br />Lifecycle<br />Framework</span>
      </div>
      {lifecycle.map((s, i) => (
        <button
          key={s.n}
          type="button"
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onClick={() => setActive(i)}
          aria-pressed={i === active}
          aria-label={`Stage ${s.n}: ${s.title}`}
          style={pos(i)}
          className={`absolute flex h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center border text-center transition-all duration-300 ${
            i === active ? 'z-10 scale-110 border-innov bg-navy text-white shadow-lift' : 'border-eng/40 bg-white text-navy hover:border-eng'
          }`}
        >
          <span className={`font-display text-[clamp(.6rem,1.4vw,.8rem)] font-bold ${i === active ? 'text-innov' : 'text-eng'}`}>{s.n}</span>
          <span className="font-display text-[clamp(.55rem,1.3vw,.78rem)] font-extrabold uppercase tracking-wider">{s.title}</span>
        </button>
      ))}
    </div>
  );
}

export default function LifecycleFramework() {
  const [active, setActive] = useState(0);
  return (
    <section aria-labelledby="silf-title" className="section">
      <div className="container-site">
        <SectionHeading id="silf-title" eyebrow="SYLOG Infrastructure Lifecycle Framework" title="A continuous process, from inventory to monitoring">
          Six connected stages turn infrastructure information into confident investment decisions — and feed what we learn back into the next cycle.
        </SectionHeading>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          {/* Desktop wheel */}
          <motion.div {...reveal} className="hidden lg:col-span-6 lg:block">
            <Wheel active={active} setActive={setActive} />
          </motion.div>

          {/* Stage list – desktop highlights with wheel; mobile renders as connected timeline */}
          <ol className="relative lg:col-span-6">
            <span aria-hidden="true" className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-gradient-to-b from-innov via-eng to-navy lg:hidden" />
            {lifecycle.map((s, i) => (
              <motion.li
                key={s.n}
                {...reveal}
                onMouseEnter={() => setActive(i)}
                className={`relative flex gap-5 py-4 pl-0 transition-colors lg:border-l-2 lg:pl-6 ${i === active ? 'lg:border-innov' : 'lg:border-corp-line'}`}
              >
                <span className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center font-display text-sm font-extrabold transition-colors ${i === active ? 'bg-navy text-innov' : 'bg-navy text-innov lg:bg-corp-light lg:text-eng'}`}>{s.n}</span>
                <div>
                  <h3 className="!text-lg uppercase tracking-wide">{s.title}</h3>
                  <p className="mt-1 text-[0.98rem]">{s.text}</p>
                </div>
              </motion.li>
            ))}
            <li className="relative flex gap-5 py-3 lg:hidden">
              <span aria-hidden="true" className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center border border-eng bg-white text-eng">↺</span>
              <p className="self-center text-sm font-semibold text-eng">Monitor feeds back into Inventory — the cycle continues.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
