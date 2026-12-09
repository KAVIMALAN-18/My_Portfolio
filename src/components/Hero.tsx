// src/components/Hero.tsx
// Asymmetric editorial split Hero with "Kavimalan K", fixed "Full Stack Developer" role,
// View & Download Resume actions, and framed circular Profile Photo slot.

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Eye,
  Mail,
  Github,
  Linkedin,
  ChevronDown,
  MapPin,
  Terminal,
} from 'lucide-react';
import { personal } from '../config/portfolio';

const ORBIT_BADGES = [
  { name: 'React', angle: 0, r: 148, color: '#38bdf8' },
  { name: 'Java', angle: 72, r: 148, color: '#f59e0b' },
  { name: 'Spring Boot', angle: 144, r: 148, color: '#10b981' },
  { name: 'PostgreSQL', angle: 216, r: 148, color: '#60a5fa' },
  { name: 'Python', angle: 288, r: 148, color: '#facc15' },
];

export default function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const [photoError, setPhotoError] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      rx: -(y / (rect.height / 2)) * 8,
      ry: (x / (rect.width / 2)) * 8,
    });
  };

  const nameChars = personal.name.split('');

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 px-6 sm:px-10"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-14 lg:gap-12 items-center">
        {/* ═══════════════════════════════════════════════════════════════
            LEFT COLUMN: EDITORIAL HEADLINE, ROLE & CTAS
            ═══════════════════════════════════════════════════════════════ */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          {/* Status + Index Row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
          >
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-secondary-soft)',
                color: 'var(--accent-secondary)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {personal.availableFor}
            </span>

            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono-label text-[11px]"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-muted)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <Terminal size={12} style={{ color: 'var(--accent-primary)' }} />
              BASED IN COIMBATORE
            </span>
          </motion.div>

          {/* Headline with letter reveal ("Kavimalan K") */}
          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.45 }}
              className="font-mono-label text-xs sm:text-sm uppercase"
              style={{ color: 'var(--accent-primary)' }}
            >
              Hello, I am
            </motion.p>

            <h1
              className="font-display text-5xl sm:text-6xl md:text-7xl xl:text-[5rem] font-bold tracking-tight leading-[1.06]"
              style={{ color: 'var(--text-main)' }}
            >
              <span className="inline-flex flex-wrap justify-center lg:justify-start">
                {nameChars.map((char, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ delay: 0.16 + idx * 0.035, duration: 0.45 }}
                    className={char === ' ' ? 'w-3 sm:w-4' : ''}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.65, type: 'spring' }}
                  style={{ color: 'var(--accent-primary)' }}
                >
                  .
                </motion.span>
              </span>
            </h1>

            {/* Single Fixed Role Display: Full Stack Developer */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="min-h-[2.75rem] flex items-center justify-center lg:justify-start text-xl sm:text-2xl md:text-3xl font-display font-semibold"
            >
              <span className="mr-2.5" style={{ color: 'var(--text-muted)' }}>
                —
              </span>
              <span className="accent-gradient-text">{personal.role}</span>
            </motion.div>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.5 }}
            className="text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-[1.8]"
            style={{ color: 'var(--text-body)' }}
          >
            {personal.tagline}
          </motion.p>

          {/* CTA Buttons: View Projects, View Resume, Download Resume, Contact Me */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.82, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2"
          >
            <a href="#projects" className="btn-accent px-6 py-3.5 text-sm">
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="btn-surface px-5 py-3.5 text-sm"
            >
              <Eye size={16} style={{ color: 'var(--accent-primary)' }} />
              <span>View Resume</span>
            </button>

            <a
              href={personal.resume}
              download={personal.resumeFileName}
              className="btn-surface px-5 py-3.5 text-sm"
            >
              <Download size={16} style={{ color: 'var(--accent-secondary)' }} />
              <span>Download Resume</span>
            </a>

            <a href="#contact" className="btn-surface px-5 py-3.5 text-sm">
              <Mail size={16} />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.92 }}
            className="flex items-center justify-center lg:justify-start gap-3 pt-2"
          >
            <span className="font-mono-label text-[11px] mr-2" style={{ color: 'var(--text-faint)' }}>
              CONNECT
            </span>
            {[
              { href: personal.github, icon: <Github size={17} />, label: 'GitHub' },
              { href: personal.linkedin, icon: <Linkedin size={17} />, label: 'LinkedIn' },
              { href: `mailto:${personal.email}`, icon: <Mail size={17} />, label: 'Email' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={item.label}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-muted)',
                }}
              >
                {item.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            RIGHT COLUMN: FRAMED STUDIO PORTRAIT SLOT (/public/profile.jpg)
            To change your photo: replace public/profile.jpg with your photo.
            ═══════════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <div
            ref={portraitRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            className="studio-card rounded-3xl p-8 sm:p-10 w-full max-w-md flex flex-col items-center relative overflow-hidden"
            style={{
              perspective: 1000,
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 0.18s ease-out',
            }}
          >
            {/* Top Frame Header */}
            <div
              className="w-full flex items-center justify-between mb-8 text-[11px] font-mono-label"
              style={{ color: 'var(--text-faint)' }}
            >
              <span>DEV.PROFILE // 01</span>
              <span className="flex items-center gap-1.5" style={{ color: 'var(--accent-secondary)' }}>
                ● ACTIVE
              </span>
            </div>

            {/* Circular Photo Slot with Orbital Tech Ring */}
            <div className="relative my-4 animate-float-gentle">
              <div
                className="hidden sm:block absolute -inset-11 rounded-full border border-dashed pointer-events-none"
                style={{
                  borderColor: 'var(--border-strong)',
                  animation: 'slow-spin 36s linear infinite',
                }}
              />

              <div
                className="p-[3px] rounded-full relative"
                style={{
                  background:
                    'conic-gradient(from 0deg, var(--accent-primary), transparent 35%, var(--accent-secondary) 65%, transparent 90%, var(--accent-primary))',
                  animation: 'slow-spin 8s linear infinite',
                }}
              >
                <div
                  className="w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden flex items-center justify-center relative"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '4px solid var(--bg-surface)',
                    animation: 'slow-spin-reverse 8s linear infinite',
                  }}
                >
                  {!photoError ? (
                    <img
                      src="/profile.jpg"
                      alt={personal.name}
                      onError={() => setPhotoError(true)}
                      className="w-full h-full object-cover object-center"
                      loading="eager"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center select-none">
                      <span className="font-display text-6xl font-bold accent-gradient-text">
                        {personal.initials}
                      </span>
                      <span
                        className="font-mono-label text-[10px] mt-1"
                        style={{ color: 'var(--text-faint)' }}
                      >
                        KAVIMALAN K
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Orbiting Tech Chips (Desktop) */}
              <div className="hidden sm:block absolute inset-0 pointer-events-none">
                {ORBIT_BADGES.map((badge) => (
                  <div
                    key={badge.name}
                    className="absolute left-1/2 top-1/2 -ml-8 -mt-3"
                    style={
                      {
                        '--start': `${badge.angle}deg`,
                        '--r': `${badge.r}px`,
                        animation: 'orbit-badge 24s linear infinite',
                      } as React.CSSProperties
                    }
                  >
                    <span
                      className="px-2.5 py-1 rounded-lg font-mono-label text-[10px] font-semibold shadow-md whitespace-nowrap"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        border: '1px solid var(--border-strong)',
                        color: badge.color,
                      }}
                    >
                      {badge.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Spec Sheet inside Portrait Card */}
            <div
              className="w-full mt-10 pt-6 grid grid-cols-2 gap-4 text-left"
              style={{ borderTop: '1px solid var(--border-subtle)' }}
            >
              <div>
                <div className="font-mono-label text-[10px]" style={{ color: 'var(--text-faint)' }}>
                  ROLE
                </div>
                <div className="text-xs sm:text-sm font-semibold mt-1" style={{ color: 'var(--text-main)' }}>
                  {personal.role}
                </div>
              </div>
              <div>
                <div className="font-mono-label text-[10px]" style={{ color: 'var(--text-faint)' }}>
                  LOCATION
                </div>
                <div
                  className="text-xs sm:text-sm font-semibold mt-1 flex items-center gap-1"
                  style={{ color: 'var(--text-main)' }}
                >
                  <MapPin size={12} style={{ color: 'var(--accent-primary)' }} />
                  Tamil Nadu, IN
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-12 lg:mt-16 mx-auto flex flex-col items-center gap-2 transition-colors"
        style={{ color: 'var(--text-faint)' }}
        aria-label="Scroll down"
      >
        <span className="font-mono-label text-[10px]">SCROLL</span>
        <ChevronDown size={16} className="animate-bounce" style={{ color: 'var(--accent-primary)' }} />
      </motion.a>
    </section>
  );
}
