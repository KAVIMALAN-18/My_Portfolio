// src/components/Navbar.tsx
// Refined floating studio navigation bar with Kavimalan K branding, theme switch, and Resume modal trigger

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Eye, Download } from 'lucide-react';
import { personal } from '../config/portfolio';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({
  isDark,
  onToggleTheme,
  onOpenResume,
}: {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);
  const [active, setActive] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const currY = window.scrollY;
      setScrolled(currY > 30);

      if (currY > 180 && currY > lastY && !isOpen) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      setLastY(currY);

      const scrollPos = currY + 200;
      for (const link of NAV_LINKS) {
        const id = link.href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActive(id);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastY, isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none"
      >
        <nav
          className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'studio-glass shadow-lg' : 'bg-transparent border border-transparent'
          }`}
          aria-label="Main navigation"
        >
          {/* Brand Monogram */}
          <a href="#" className="flex items-center gap-3 group" aria-label="Home">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center font-display font-bold text-sm transition-transform group-hover:scale-105"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: '#09090b',
              }}
            >
              K
            </span>
            <span
              className="font-display font-bold text-lg tracking-tight"
              style={{ color: 'var(--text-main)' }}
            >
              {personal.name}
            </span>
          </a>

          {/* Desktop Links */}
          <div
            className="hidden md:flex items-center gap-1 p-1 rounded-xl"
            style={{
              backgroundColor: scrolled ? 'transparent' : 'var(--bg-glass)',
              border: scrolled ? 'none' : '1px solid var(--border-subtle)',
            }}
          >
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = active === id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors"
                  style={{
                    color: isActive ? '#09090b' : 'var(--text-muted)',
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-lg -z-10"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onToggleTheme}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-main)',
              }}
            >
              <Eye size={14} style={{ color: 'var(--accent-primary)' }} />
              <span>Resume</span>
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-6 px-6 md:hidden"
            style={{
              backgroundColor: 'var(--bg-page)',
            }}
          >
            {NAV_LINKS.map((link, idx) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="font-display text-3xl font-bold transition-colors"
                style={{ color: 'var(--text-main)' }}
              >
                <span className="font-mono-label text-xs mr-3" style={{ color: 'var(--accent-primary)' }}>
                  0{idx + 1}
                </span>
                {link.name}
              </motion.a>
            ))}

            <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenResume();
                }}
                className="btn-surface px-6 py-3.5 text-sm"
              >
                <Eye size={16} />
                <span>View Resume</span>
              </button>

              <a
                href={personal.resume}
                download={personal.resumeFileName}
                onClick={() => setIsOpen(false)}
                className="btn-accent px-6 py-3.5 text-sm"
              >
                <Download size={16} />
                <span>Download PDF</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
