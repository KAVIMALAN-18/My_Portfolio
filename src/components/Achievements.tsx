// src/components/Achievements.tsx
// Recognition & Leadership milestones grid

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Trophy, TrendingUp, Award, CheckCircle2 } from 'lucide-react';
import { achievements } from '../config/portfolio';

const ICON_MAP: Record<string, React.ReactElement> = {
  Users: <Users size={22} />,
  Trophy: <Trophy size={22} />,
  TrendingUp: <TrendingUp size={22} />,
  Award: <Award size={22} />,
};

export default function Achievements() {
  return (
    <section id="achievements" className="section-container relative">
      <div className="max-w-2xl mb-14 sm:mb-16">
        <div
          className="font-mono-label text-xs uppercase mb-3 flex items-center gap-3"
          style={{ color: 'var(--accent-primary)' }}
        >
          <span>06 / RECOGNITION</span>
          <span className="h-[1px] w-12" style={{ backgroundColor: 'var(--border-strong)' }} />
        </div>
        <h2
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          style={{ color: 'var(--text-main)' }}
        >
          Achievements &amp; <span className="accent-gradient-text">Leadership</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
        {achievements.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.45 }}
            whileHover={{ y: -5 }}
            className="studio-card rounded-3xl p-7 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  {ICON_MAP[item.icon]}
                </div>
                <span
                  className="px-2.5 py-1 rounded-full font-mono-label text-[10px] font-semibold"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  {item.badge}
                </span>
              </div>

              <h3
                className="font-display text-lg font-bold mb-3 leading-snug"
                style={{ color: 'var(--text-main)' }}
              >
                {item.title}
              </h3>

              <p
                className="text-xs sm:text-sm leading-[1.8]"
                style={{ color: 'var(--text-body)' }}
              >
                {item.description}
              </p>
            </div>

            <div
              className="mt-7 pt-4 flex items-center gap-2 font-mono-label text-[11px]"
              style={{
                borderTop: '1px solid var(--border-subtle)',
                color: 'var(--accent-secondary)',
              }}
            >
              <CheckCircle2 size={13} />
              <span>VERIFIED MILESTONE</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
