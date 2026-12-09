// src/components/Skills.tsx
// Structured technical matrix with crisp progress meters and dual-direction tech marquee

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Server, Brain, Database, Wrench } from 'lucide-react';
import { skillsCategories, marqueeRow1, marqueeRow2 } from '../config/portfolio';

const ICON_MAP: Record<string, React.ReactElement> = {
  Globe: <Globe size={20} />,
  Server: <Server size={20} />,
  Brain: <Brain size={20} />,
  Database: <Database size={20} />,
  Wrench: <Wrench size={20} />,
};

const ACCENT_CYCLE = [
  'var(--accent-primary)',
  'var(--accent-secondary)',
  'var(--accent-tertiary)',
  'var(--accent-primary)',
  'var(--accent-secondary)',
];

export default function Skills() {
  return (
    <section id="skills" className="section-container relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
        <div className="max-w-2xl">
          <div
            className="font-mono-label text-xs uppercase mb-3 flex items-center gap-3"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>02 / CAPABILITIES</span>
            <span className="h-[1px] w-12" style={{ backgroundColor: 'var(--border-strong)' }} />
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
            style={{ color: 'var(--text-main)' }}
          >
            Technical <span className="accent-gradient-text">Stack &amp; Skills</span>
          </h2>
        </div>

        <p
          className="text-sm sm:text-base max-w-md leading-[1.75]"
          style={{ color: 'var(--text-muted)' }}
        >
          Production-tested frameworks across frontend interfaces, Java/Node APIs, relational/NoSQL databases, and explainable ML.
        </p>
      </div>

      {/* Category Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
        {skillsCategories.map((cat, idx) => {
          const accent = ACCENT_CYCLE[idx % ACCENT_CYCLE.length];
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
              className="studio-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-7">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        border: '1px solid var(--border-subtle)',
                        color: accent,
                      }}
                    >
                      {ICON_MAP[cat.icon]}
                    </div>
                    <h3 className="font-display text-lg font-bold" style={{ color: 'var(--text-main)' }}>
                      {cat.title}
                    </h3>
                  </div>

                  <span className="font-mono-label text-[11px]" style={{ color: 'var(--text-faint)' }}>
                    0{idx + 1}
                  </span>
                </div>

                {/* Progress Bars */}
                <div className="space-y-4">
                  {cat.skills.map((s) => (
                    <div key={s.name}>
                      <div className="flex justify-between items-center text-xs sm:text-sm font-medium mb-2">
                        <span style={{ color: 'var(--text-body)' }}>{s.name}</span>
                        <span className="font-mono-label text-[11px]" style={{ color: 'var(--text-faint)' }}>
                          {s.level}%
                        </span>
                      </div>
                      <div
                        className="h-1.5 w-full rounded-full overflow-hidden"
                        style={{ backgroundColor: 'var(--bg-elevated)' }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: accent }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dual-Direction Tech Marquee */}
      <div className="space-y-4 pt-4 overflow-hidden relative">
        <div
          className="absolute inset-y-0 left-0 w-20 sm:w-32 pointer-events-none z-10"
          style={{ background: 'linear-gradient(90deg, var(--bg-page), transparent)' }}
        />
        <div
          className="absolute inset-y-0 right-0 w-20 sm:w-32 pointer-events-none z-10"
          style={{ background: 'linear-gradient(270deg, var(--bg-page), transparent)' }}
        />

        <div className="marquee-left">
          {[...marqueeRow1, ...marqueeRow1].map((tech, i) => (
            <span
              key={`r1-${i}`}
              className="px-4 py-2 rounded-xl font-mono-label text-xs font-medium whitespace-nowrap"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-body)',
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="marquee-right">
          {[...marqueeRow2, ...marqueeRow2].map((tech, i) => (
            <span
              key={`r2-${i}`}
              className="px-4 py-2 rounded-xl font-mono-label text-xs font-medium whitespace-nowrap"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
