// src/components/Services.tsx
// Clean 4-column studio service cards with crisp hairline accents

import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Building2, Sparkles, Cpu, CheckCircle } from 'lucide-react';
import { services } from '../config/portfolio';

const ICON_MAP: Record<string, React.ReactElement> = {
  Layers: <Layers size={22} />,
  Building2: <Building2 size={22} />,
  Sparkles: <Sparkles size={22} />,
  Cpu: <Cpu size={22} />,
};

export default function Services() {
  return (
    <section id="services" className="section-container relative">
      <div className="max-w-2xl mb-14 sm:mb-16">
        <div
          className="font-mono-label text-xs uppercase mb-3 flex items-center gap-3"
          style={{ color: 'var(--accent-primary)' }}
        >
          <span>05 / WHAT I DO</span>
          <span className="h-[1px] w-12" style={{ backgroundColor: 'var(--border-strong)' }} />
        </div>
        <h2
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          style={{ color: 'var(--text-main)' }}
        >
          Specialized <span className="accent-gradient-text">Engineering Services</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
        {services.map((svc, idx) => (
          <motion.div
            key={svc.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.45 }}
            whileHover={{ y: -5 }}
            className="studio-card rounded-3xl p-7 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  {ICON_MAP[svc.icon]}
                </div>
                <span className="font-mono-label text-[11px]" style={{ color: 'var(--text-faint)' }}>
                  0{idx + 1}
                </span>
              </div>

              <h3
                className="font-display text-lg font-bold mb-3 leading-snug"
                style={{ color: 'var(--text-main)' }}
              >
                {svc.title}
              </h3>

              <p
                className="text-xs sm:text-sm leading-[1.8]"
                style={{ color: 'var(--text-body)' }}
              >
                {svc.description}
              </p>
            </div>

            <div
              className="mt-7 pt-4 flex items-center gap-2 font-mono-label text-[11px]"
              style={{
                borderTop: '1px solid var(--border-subtle)',
                color: 'var(--accent-secondary)',
              }}
            >
              <CheckCircle size={13} />
              <span>PRODUCTION READY</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
