// src/components/AuroraBackground.tsx
// Architectural dot-grid canvas with a subtle mouse-reactive warm radial spotlight

import { useEffect, useRef } from 'react';

export default function AuroraBackground() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handleMove = (e: MouseEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.background = `radial-gradient(620px circle at ${e.clientX}px ${e.clientY}px, rgba(245, 158, 11, 0.065), transparent 70%)`;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Crisp architectural dot pattern */}
      <div className="absolute inset-0 architectural-grid opacity-70" />

      {/* Subtle corner ambient light */}
      <div
        className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.3), transparent 70%)' }}
      />
      <div
        className="absolute -bottom-48 -left-40 w-[560px] h-[560px] rounded-full blur-3xl opacity-15"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.28), transparent 70%)' }}
      />

      {/* Mouse-following warm studio spotlight */}
      <div ref={spotlightRef} className="absolute inset-0 transition-opacity duration-300" />
    </div>
  );
}
