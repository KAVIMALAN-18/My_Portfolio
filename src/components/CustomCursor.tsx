// src/components/CustomCursor.tsx
// Custom cursor: dot + trailing ring, expands on links, shows "View" text on project cards, hidden on touch devices

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Touch detection - disable on touch screens
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${targetX}px`;
        dotRef.current.style.top = `${targetY}px`;
      }
    };

    const render = () => {
      // Smooth lerp for trailing ring
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.left = `${currentX}px`;
        ringRef.current.style.top = `${currentY}px`;
      }

      animId = requestAnimationFrame(render);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isProject = !!target.closest('[data-cursor="project"]');
      const isInteractive = !!target.closest('a, button, input, textarea, [data-cursor="pointer"]');

      if (ringRef.current) {
        if (isProject) {
          ringRef.current.classList.add('project-hover');
          ringRef.current.classList.remove('hovering');
        } else if (isInteractive) {
          ringRef.current.classList.add('hovering');
          ringRef.current.classList.remove('project-hover');
        } else {
          ringRef.current.classList.remove('hovering', 'project-hover');
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });
    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
