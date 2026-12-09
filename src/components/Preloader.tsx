// src/components/Preloader.tsx
// Minimalist editorial preloader with crisp counter & upward curtain wipe (< 1.8s)

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [percent, setPercent] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1250;

    const timer = setInterval(() => {
      const progress = Math.min(100, Math.floor(((performance.now() - start) / duration) * 100));
      setPercent(progress);
      if (progress >= 100) {
        clearInterval(timer);
        setTimeout(() => setExiting(true), 120);
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 650);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [onComplete]);

  if (done) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          animate={exiting ? { y: '-100%' } : { y: 0 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99999] flex flex-col justify-between p-8 sm:p-12 select-none"
          style={{ backgroundColor: '#09090b', color: '#fafafa' }}
        >
          {/* Top row */}
          <div className="flex items-center justify-between text-xs font-mono-label text-zinc-400">
            <span>KAVIMALAN K — PORTFOLIO</span>
            <span>COIMBATORE, IN</span>
          </div>

          {/* Center monogram */}
          <div className="flex flex-col items-center text-center gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="w-16 h-16 rounded-2xl border border-amber-500/40 bg-amber-500/10 flex items-center justify-center font-display text-2xl font-bold text-amber-400"
            >
              K
            </motion.div>
            <div className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-zinc-100">
              Kavimalan K — Full Stack Developer
            </div>
          </div>

          {/* Bottom progress bar + percentage */}
          <div className="space-y-3">
            <div className="flex items-end justify-between">
              <span className="text-xs font-mono-label text-zinc-500">LOADING EXPERIENCE</span>
              <span className="font-display text-4xl sm:text-5xl font-bold tabular-nums text-amber-400">
                {String(percent).padStart(3, '0')}%
              </span>
            </div>
            <div className="h-[2px] w-full bg-zinc-800 overflow-hidden rounded-full">
              <div
                className="h-full transition-all duration-75"
                style={{
                  width: `${percent}%`,
                  background: 'linear-gradient(90deg, #f59e0b, #10b981)',
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
