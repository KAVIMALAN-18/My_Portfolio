// src/components/Education.tsx
// Scroll-animated vertical timeline with alternating editorial cards

import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import { education } from '../config/portfolio';

export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.5'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="education" className="section-container relative overflow-hidden">
      <div className="max-w-2xl mb-16 sm:mb-20">
        <div
          className="font-mono-label text-xs uppercase mb-3 flex items-center gap-3"
          style={{ color: 'var(--accent-primary)' }}
        >
          <span>04 / ACADEMIC JOURNEY</span>
          <span className="h-[1px] w-12" style={{ backgroundColor: 'var(--border-strong)' }} />
        </div>
        <h2
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          style={{ color: 'var(--text-main)' }}
        >
          Education &amp; <span className="accent-gradient-text">Qualifications</span>
        </h2>
      </div>

      <div ref={containerRef} className="relative max-w-5xl mx-auto">
        {/* Vertical rail (Desktop) */}
        <div
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
          style={{ backgroundColor: 'var(--border-subtle)' }}
        >
          <motion.div
            style={{
              scaleY,
              height: '100%',
              transformOrigin: 'top',
              background: 'linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary))',
            }}
          />
        </div>

        <div className="space-y-10 md:space-y-14">
          {education.map((item, index) => {
            const isEven = index % 2 === 0;
            const accent = item.type === 'college' ? 'var(--accent-primary)' : 'var(--accent-secondary)';
            return (
              <div key={item.degree} className="relative flex flex-col md:flex-row items-center">
                {/* Node icon */}
                <div
                  className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-11 h-11 rounded-full items-center justify-center z-10"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    border: `2px solid ${accent}`,
                    color: accent,
                  }}
                >
                  {item.type === 'college' ? <GraduationCap size={18} /> : <Award size={18} />}
                </div>

                {/* Card */}
                <div className={`w-full md:w-1/2 ${isEven ? 'md:pr-12' : 'md:order-2 md:pl-12'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -36 : 36 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    className="studio-card rounded-3xl p-7 sm:p-8 relative overflow-hidden"
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-[3px]"
                      style={{ backgroundColor: accent }}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span
                        className="inline-flex items-center gap-1.5 font-mono-label text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <Calendar size={13} style={{ color: accent }} />
                        {item.period}
                      </span>

                      <span
                        className="px-3 py-1 rounded-full font-mono-label text-xs font-bold"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          border: '1px solid var(--border-strong)',
                          color: accent,
                        }}
                      >
                        {item.score}
                      </span>
                    </div>

                    <h3
                      className="font-display text-lg sm:text-xl font-bold mb-1.5"
                      style={{ color: 'var(--text-main)' }}
                    >
                      {item.degree}
                    </h3>
                    <p className="text-sm font-semibold mb-4" style={{ color: accent }}>
                      {item.institution}
                    </p>
                    <p
                      className="text-xs sm:text-sm leading-[1.8]"
                      style={{ color: 'var(--text-body)' }}
                    >
                      {item.description}
                    </p>
                  </motion.div>
                </div>

                <div className={`hidden md:block w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12'}`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
