// src/components/SideNav.tsx
// Minimal floating side-dot indicator with mono tooltips

import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'hero', label: '00 Intro' },
  { id: 'about', label: '01 About' },
  { id: 'skills', label: '02 Skills' },
  { id: 'projects', label: '03 Projects' },
  { id: 'education', label: '04 Education' },
  { id: 'services', label: '05 Services' },
  { id: 'achievements', label: '06 Recognition' },
  { id: 'contact', label: '07 Contact' },
];

export default function SideNav() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="side-nav hidden xl:flex" aria-label="Section indicator">
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })}
          className={`side-dot group relative ${active === s.id ? 'active' : ''}`}
          aria-label={`Jump to ${s.label}`}
        >
          <span
            className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md font-mono-label text-[10px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-main)',
              border: '1px solid var(--border-strong)',
            }}
          >
            {s.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
