// src/components/About.tsx
// Editorial numbered About section with narrative bio, quick facts card, and animated stat blocks

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, GraduationCap, Code2, Sparkles } from 'lucide-react';
import { personal, stats } from '../config/portfolio';

function CounterTile({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
          const steps = 45;
          const stepVal = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(value, current + stepVal);
            setCount(Number.isInteger(value) ? Math.floor(current) : parseFloat(current.toFixed(1)));
            if (current >= value) clearInterval(timer);
          }, duration / steps);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="studio-card rounded-2xl p-6 text-center">
      <div className="font-display text-3xl sm:text-4xl font-bold accent-gradient-text mb-1.5 tabular-nums">
        {count}
        {suffix}
      </div>
      <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
        {label}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section-container relative">
      {/* Section Header */}
      <div className="max-w-2xl mb-14 sm:mb-16">
        <div
          className="font-mono-label text-xs uppercase mb-3 flex items-center gap-3"
          style={{ color: 'var(--accent-primary)' }}
        >
          <span>01 / ABOUT ME</span>
          <span className="h-[1px] w-12" style={{ backgroundColor: 'var(--border-strong)' }} />
        </div>
        <h2
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          style={{ color: 'var(--text-main)' }}
        >
          Engineering scalable software with{' '}
          <span className="accent-gradient-text">clarity &amp; purpose.</span>
        </h2>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Profile Dossier Card */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <div className="studio-card rounded-3xl p-7 sm:p-9 space-y-7 relative overflow-hidden">
            {/* Top accent hairline */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px]"
              style={{
                background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
              }}
            />

            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center font-display text-2xl font-bold shrink-0"
                style={{
                  backgroundColor: 'var(--accent-primary-soft)',
                  color: 'var(--accent-primary)',
                  border: '1px solid rgba(245,158,11,0.3)',
                }}
              >
                {personal.initials}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text-main)' }}>
                  {personal.name}
                </h3>
                <p className="text-sm font-medium mt-0.5" style={{ color: 'var(--accent-primary)' }}>
                  {personal.role}
                </p>
                <p className="text-xs flex items-center gap-1.5 mt-1.5" style={{ color: 'var(--text-muted)' }}>
                  <MapPin size={13} style={{ color: 'var(--accent-secondary)' }} />
                  {personal.location}
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              {[
                {
                  icon: <GraduationCap size={18} style={{ color: 'var(--accent-primary)' }} />,
                  title: 'B.E. Computer Science & Engineering',
                  sub: 'Bannari Amman Institute of Technology (2023–2027) · CGPA 7.6',
                },
                {
                  icon: <Code2 size={18} style={{ color: 'var(--accent-secondary)' }} />,
                  title: 'Full-Stack Architecture',
                  sub: 'React, Java, Spring Boot, Node.js, PostgreSQL & MongoDB',
                },
                {
                  icon: <Sparkles size={18} style={{ color: 'var(--accent-tertiary)' }} />,
                  title: 'Applied AI & Civic-Tech',
                  sub: 'Random Forest & SHAP explainability for e-Governance',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl flex items-start gap-3.5"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="mt-0.5 shrink-0">{item.icon}</div>
                  <div>
                    <div className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                      {item.title}
                    </div>
                    <div className="text-xs leading-relaxed mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {item.sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={`mailto:${personal.email}`}
              className="btn-surface w-full py-3.5 text-xs sm:text-sm"
            >
              <Mail size={15} style={{ color: 'var(--accent-primary)' }} />
              <span>{personal.email}</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Narrative & Metrics */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="space-y-6"
          >
            <p
              className="text-lg sm:text-xl leading-[1.85] font-normal"
              style={{ color: 'var(--text-main)' }}
            >
              {personal.bio1}
            </p>
            <p
              className="text-base sm:text-lg leading-[1.85]"
              style={{ color: 'var(--text-body)' }}
            >
              {personal.bio2}
            </p>
          </motion.div>

          {/* 4-Column Stat Grid */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5"
          >
            {stats.map((s) => (
              <CounterTile
                key={s.label}
                label={s.label}
                value={s.value}
                suffix={s.suffix}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
