import React, { useEffect, useRef } from 'react';

interface ProjectStackPanelProps {
  children: React.ReactNode;
  index: number;
  isFirst?: boolean;
}

/**
 * Full-height case-study sheet that stays 100% scrollable through its bottom edge,
 * then pins smoothly while the next project sheet glides up over it with subtle
 * depth scale and dimming (ScrollStack curtain effect — zero wheel hijacking).
 */
const ProjectStackPanel: React.FC<ProjectStackPanelProps> = ({
  children,
  index,
  isFirst = false,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    const shade = shadeRef.current;
    if (!wrapper || !inner) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const updateStickyOffset = () => {
      const panelHeight = wrapper.offsetHeight;
      const vh = window.innerHeight;
      // Pin at navbar bottom (60px) if shorter than viewport, or bottom-aligned when taller
      const stickyTop = Math.min(60, vh - panelHeight);
      wrapper.style.top = `${stickyTop}px`;
    };

    const updateDepth = () => {
      raf = 0;
      if (reduceMotion) {
        inner.style.transform = '';
        if (shade) shade.style.opacity = '0';
        return;
      }
      const next = wrapper.nextElementSibling as HTMLElement | null;
      if (!next) {
        inner.style.transform = '';
        if (shade) shade.style.opacity = '0';
        return;
      }

      const vh = window.innerHeight;
      const nextTop = next.getBoundingClientRect().top;
      // Progress goes 0 -> 1 as the next project sheet glides from bottom of viewport to navbar (60px)
      const span = Math.max(1, vh - 60);
      const progress = Math.min(1, Math.max(0, (vh - nextTop) / span));

      if (progress < 0.002) {
        inner.style.transform = '';
        if (shade) shade.style.opacity = '0';
      } else {
        const scale = 1 - progress * 0.045;
        inner.style.transform = `scale(${scale.toFixed(4)})`;
        if (shade) shade.style.opacity = (progress * 0.42).toFixed(3);
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(updateDepth);
    };

    const ro = new ResizeObserver(() => {
      updateStickyOffset();
      schedule();
    });
    ro.observe(wrapper);

    const onResize = () => {
      updateStickyOffset();
      schedule();
    };

    updateStickyOffset();
    updateDepth();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const sheetClass =
    index === 0 ? 'atmo-sheet-0' : index === 1 ? 'atmo-sheet-1' : 'atmo-sheet-2';

  return (
    <div
      ref={wrapperRef}
      style={{ zIndex: (index + 1) * 10 }}
      className={`sticky w-full overflow-hidden ${sheetClass} ${
        isFirst
          ? ''
          : 'border-t border-ivory/[0.08] shadow-[0_-36px_90px_rgba(0,0,0,0.68)]'
      }`}
    >
      <div
        ref={innerRef}
        className={`relative origin-top will-change-transform atmo-grain ${sheetClass}`}
      >
        <div className="editorial-container">{children}</div>
      </div>

      {/* Subtle darkening overlay as the next project rises over this stack */}
      <div
        ref={shadeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black opacity-0 transition-opacity duration-75"
      />
    </div>
  );
};

export default ProjectStackPanel;
