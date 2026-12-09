// src/components/Footer.tsx
// Studio editorial footer with quick navigation, socials, and animated back-to-top button

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Rocket, Heart, Eye, Download } from 'lucide-react';
import { personal } from '../config/portfolio';

const QUICK_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Services', href: '#services' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer({ onOpenResume }: { onOpenResume: () => void }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      className="relative pt-16 pb-12 px-6 sm:px-10"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className="grid md:grid-cols-12 gap-10 pb-12"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center font-display font-bold text-base"
                style={{ backgroundColor: 'var(--accent-primary)', color: '#09090b' }}
              >
                K
              </span>
              <span className="font-display font-bold text-xl" style={{ color: 'var(--text-main)' }}>
                {personal.name}
              </span>
            </div>

            <p className="text-sm leading-[1.8] max-w-sm" style={{ color: 'var(--text-muted)' }}>
              {personal.tagline}
            </p>

            <div className="flex items-center gap-3 pt-1">
              {[
                { href: personal.github, icon: <Github size={17} />, label: 'GitHub' },
                { href: personal.linkedin, icon: <Linkedin size={17} />, label: 'LinkedIn' },
                { href: `mailto:${personal.email}`, icon: <Mail size={17} />, label: 'Email' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h4 className="font-mono-label text-xs uppercase mb-5" style={{ color: 'var(--text-main)' }}>
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="transition-colors hover:underline"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono-label text-xs uppercase mb-5" style={{ color: 'var(--text-main)' }}>
              Direct Contact
            </h4>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {personal.location}
            </p>
            <p className="text-sm">
              <a
                href={`mailto:${personal.email}`}
                className="font-semibold hover:underline"
                style={{ color: 'var(--accent-primary)' }}
              >
                {personal.email}
              </a>
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="btn-surface px-3.5 py-2 text-xs rounded-xl"
              >
                <Eye size={13} style={{ color: 'var(--accent-primary)' }} />
                <span>View Resume</span>
              </button>
              <a
                href={personal.resume}
                download={personal.resumeFileName}
                className="btn-surface px-3.5 py-2 text-xs rounded-xl"
              >
                <Download size={13} style={{ color: 'var(--accent-secondary)' }} />
                <span>Download</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: 'var(--text-faint)' }}>
          <p className="flex items-center gap-1.5">
            © {new Date().getFullYear()} Kavimalan K. Crafted with{' '}
            <Heart size={12} className="text-amber-500 fill-current inline" /> using React &amp; Tailwind.
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="btn-surface px-4 py-2 text-xs rounded-full"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <Rocket size={13} style={{ color: 'var(--accent-primary)' }} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
