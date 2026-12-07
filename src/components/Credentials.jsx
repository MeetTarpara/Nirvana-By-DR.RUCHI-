import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, HeartHandshake, FlaskConical } from 'lucide-react';
import { credentials } from '../data/about';

const tabMeta = {
  degrees: { label: 'Degrees', Icon: GraduationCap },
  certifications: { label: 'Certifications', Icon: Award },
  volunteering: { label: 'Volunteering', Icon: HeartHandshake },
  research: { label: 'Research', Icon: FlaskConical },
};

export default function Credentials() {
  // Only tabs with items are shown.
  const tabs = useMemo(() => Object.keys(tabMeta).filter((k) => credentials[k]?.length), []);
  const [active, setActive] = useState(tabs[0]);
  if (!tabs.length) return null;
  const items = credentials[active];

  const onKey = (e) => {
    const i = tabs.indexOf(active);
    if (e.key === 'ArrowRight') setActive(tabs[(i + 1) % tabs.length]);
    if (e.key === 'ArrowLeft') setActive(tabs[(i - 1 + tabs.length) % tabs.length]);
  };

  return (
    <div>
      <div role="tablist" aria-label="Credentials" onKeyDown={onKey} className="mb-8 flex flex-wrap justify-center gap-2 border-b border-espresso/15">
        {tabs.map((k) => (
          <button key={k} role="tab" id={`tab-${k}`} aria-selected={active === k} aria-controls={`panel-${k}`} tabIndex={active === k ? 0 : -1} onClick={() => setActive(k)} className={`relative px-5 py-3 text-base font-semibold ${active === k ? 'text-sage-dark' : 'text-espresso/70 hover:text-espresso'}`}>
            {tabMeta[k].label}
            {active === k && <motion.span layoutId="cred-underline" className="absolute inset-x-0 -bottom-px h-0.5 bg-sage" />}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="grid gap-5 md:grid-cols-2">
        {items.map((c) => {
          const { Icon } = tabMeta[active];
          return (
            <article key={c.title} className="card bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-linen text-sage"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                <div>
                  <h3 className="text-lg font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-1 text-espresso/80">{c.institution}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-espresso/70">{c.year}</span>
                    {c.badge && <span className="badge !py-0.5 !text-xs">{c.badge}</span>}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
