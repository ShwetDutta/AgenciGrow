import React, { useEffect, useId, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface FooterWordmarkProps {
  text?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const VIEW_W = 1440;
const VIEW_H = 250;
const SPOT_R = 290;

const FooterWordmark: React.FC<FooterWordmarkProps> = ({
  text = 'AgenciGrow.in',
  onClick,
}) => {
  const uid = useId().replace(/:/g, '');
  const maskId = `fw-mask-${uid}`;
  const gradId = `fw-grad-${uid}`;
  const glowId = `fw-glow-${uid}`;

  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLAnchorElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const gradRef = useRef<SVGRadialGradientElement | null>(null);
  const litGroupRef = useRef<SVGGElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);

  const stateRef = useRef({
    targetX: VIEW_W * 0.52,
    targetY: VIEW_H * 0.45,
    currX: VIEW_W * 0.52,
    currY: VIEW_H * 0.45,
    targetOp: 0.42,
    currOp: 0.42,
    hovering: false,
    rafId: 0 as number,
    running: false,
  });

  useEffect(() => {
    const s = stateRef.current;

    const apply = () => {
      if (gradRef.current) {
        gradRef.current.setAttribute('cx', s.currX.toFixed(1));
        gradRef.current.setAttribute('cy', s.currY.toFixed(1));
      }
      if (litGroupRef.current) {
        litGroupRef.current.style.opacity = s.currOp.toFixed(3);
      }
      if (auraRef.current) {
        const px = (s.currX / VIEW_W) * 100;
        const py = (s.currY / VIEW_H) * 100;
        auraRef.current.style.background = `radial-gradient(360px circle at ${px.toFixed(2)}% ${py.toFixed(2)}%, rgba(242, 240, 234, ${(s.currOp * 0.06).toFixed(3)}) 0%, rgba(242, 240, 234, 0) 68%)`;
      }
    };

    const tick = () => {
      const ease = prefersReducedMotion ? 1 : 0.14;
      s.currX += (s.targetX - s.currX) * ease;
      s.currY += (s.targetY - s.currY) * ease;
      s.currOp += (s.targetOp - s.currOp) * 0.1;

      apply();

      const stillMoving =
        Math.abs(s.targetX - s.currX) > 0.4 ||
        Math.abs(s.targetY - s.currY) > 0.4 ||
        Math.abs(s.targetOp - s.currOp) > 0.005;

      if (stillMoving) {
        s.rafId = window.requestAnimationFrame(tick);
      } else {
        s.running = false;
      }
    };

    apply();

    const wake = () => {
      if (!s.running) {
        s.running = true;
        s.rafId = window.requestAnimationFrame(tick);
      }
    };

    const el = containerRef.current;
    if (!el) return undefined;

    const toSvgCoords = (clientX: number, clientY: number) => {
      const rect = svgRef.current?.getBoundingClientRect() || el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      s.targetX = ((clientX - rect.left) / rect.width) * VIEW_W;
      s.targetY = ((clientY - rect.top) / rect.height) * VIEW_H;
    };

    const onPointerEnter = (e: PointerEvent) => {
      s.hovering = true;
      toSvgCoords(e.clientX, e.clientY);
      s.targetOp = 1;
      wake();
    };

    const onPointerMove = (e: PointerEvent) => {
      s.hovering = true;
      toSvgCoords(e.clientX, e.clientY);
      s.targetOp = 1;
      wake();
    };

    const onPointerLeave = () => {
      s.hovering = false;
      s.targetOp = 0.36;
      s.targetX = VIEW_W * 0.52;
      s.targetY = VIEW_H * 0.45;
      wake();
    };

    el.addEventListener('pointerenter', onPointerEnter);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerleave', onPointerLeave);

    return () => {
      el.removeEventListener('pointerenter', onPointerEnter);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
      if (s.rafId) window.cancelAnimationFrame(s.rafId);
      s.running = false;
    };
  }, [prefersReducedMotion]);

  const textProps = {
    x: VIEW_W / 2,
    y: 182,
    textAnchor: 'middle' as const,
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    fontWeight: 700,
    fontSize: 196,
    letterSpacing: '-0.03em',
  };

  return (
    <a
      ref={containerRef}
      href="#top"
      onClick={onClick}
      aria-label="AgenciGrow, back to top"
      className="relative block w-full overflow-hidden select-none px-3 sm:px-6 lg:px-10 pt-4 pb-6 sm:pt-6 sm:pb-8 lg:pt-8 lg:pb-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-ivory focus-visible:outline-offset-[-4px]"
    >
      {/* Subtle ambient glow tracking the spotlight behind the letters */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      />

      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        className="relative block w-full h-auto max-w-[1440px] mx-auto overflow-visible"
      >
        <defs>
          <radialGradient
            ref={gradRef}
            id={gradId}
            gradientUnits="userSpaceOnUse"
            cx={VIEW_W * 0.52}
            cy={VIEW_H * 0.45}
            r={SPOT_R}
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="28%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="62%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          <mask id={maskId} maskUnits="userSpaceOnUse" x="-100" y="-100" width={VIEW_W + 200} height={VIEW_H + 200}>
            <rect x="-100" y="-100" width={VIEW_W + 200} height={VIEW_H + 200} fill={`url(#${gradId})`} />
          </mask>

          <filter id={glowId} x="-15%" y="-35%" width="130%" height="170%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
          </filter>
        </defs>

        {/* Base dim hairline outline — fill="#000000" with paintOrder="stroke" hides variable-font contour overlaps cleanly */}
        <text
          {...textProps}
          fill="#000000"
          stroke="rgba(242, 240, 234, 0.20)"
          strokeWidth="2.4"
          strokeLinejoin="round"
          paintOrder="stroke"
        >
          {text}
        </text>

        {/* Spotlight-illuminated rim + soft glow */}
        <g ref={litGroupRef} mask={`url(#${maskId})`} style={{ opacity: 0.42 }}>
          <text
            {...textProps}
            fill="none"
            stroke="rgba(242, 240, 234, 0.72)"
            strokeWidth="5"
            strokeLinejoin="round"
            filter={`url(#${glowId})`}
          >
            {text}
          </text>
          <text
            {...textProps}
            fill="#000000"
            stroke="#FFFFFF"
            strokeWidth="2.9"
            strokeLinejoin="round"
            paintOrder="stroke"
          >
            {text}
          </text>
        </g>
      </svg>
    </a>
  );
};

export default FooterWordmark;
