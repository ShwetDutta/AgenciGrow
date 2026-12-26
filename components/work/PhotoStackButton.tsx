import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EDITORIAL_EASE } from '../Reveal';

export interface StackPreviewImage {
  src: string;
  alt: string;
}

interface PhotoStackButtonProps {
  images: readonly StackPreviewImage[];
  onClick: () => void;
  ariaLabel: string;
  /** Aspect utility class applied to every card in the stack, e.g. 'aspect-[9/16]' or 'aspect-[4/5]' */
  aspectClassName?: string;
  /** Optional class applied to the top card surface (border, shadow, max-height, etc.) */
  cardClassName?: string;
  /** Compact offsets for small mobile grid cards */
  compact?: boolean;
  /** Extra classes on the outer button wrapper */
  className?: string;
  /** Optional overlay content rendered inside the top card (badges, bottom bar, etc.) */
  children?: React.ReactNode;
  /** Optional footer bar rendered beneath the top image inside the top card */
  footer?: React.ReactNode;
}

const DESKTOP_BACK_LAYERS = [
  // Deepest peeking photo
  {
    rest: { x: 14, y: 10, rotate: 5.5, scale: 0.94 },
    hover: { x: 26, y: 14, rotate: 9.5, scale: 0.95 },
    opacity: 0.56,
    brightness: 'brightness-[0.62]',
  },
  // Mid peeking photo
  {
    rest: { x: -13, y: 7, rotate: -5, scale: 0.96 },
    hover: { x: -25, y: 10, rotate: -8.5, scale: 0.97 },
    opacity: 0.74,
    brightness: 'brightness-[0.74]',
  },
  // Closest peeking photo right behind cover
  {
    rest: { x: 8, y: 4, rotate: 2.8, scale: 0.98 },
    hover: { x: 15, y: 4, rotate: 5, scale: 0.985 },
    opacity: 0.88,
    brightness: 'brightness-[0.86]',
  },
] as const;

const COMPACT_BACK_LAYERS = [
  {
    rest: { x: 6, y: 5, rotate: 5, scale: 0.93 },
    hover: { x: 9, y: 6, rotate: 7.5, scale: 0.94 },
    opacity: 0.62,
    brightness: 'brightness-[0.68]',
  },
  {
    rest: { x: -5, y: 3, rotate: -4, scale: 0.96 },
    hover: { x: -8, y: 4, rotate: -6.5, scale: 0.97 },
    opacity: 0.82,
    brightness: 'brightness-[0.82]',
  },
] as const;

/**
 * Interactive layered stack of real photos that visually communicates multiple slides.
 * Fans out smoothly on hover and opens the FlexCarousel on click.
 */
const PhotoStackButton: React.FC<PhotoStackButtonProps> = ({
  images,
  onClick,
  ariaLabel,
  aspectClassName = 'aspect-[4/5]',
  cardClassName = '',
  compact = false,
  className = '',
  children,
  footer,
}) => {
  const [hovered, setHovered] = useState(false);

  const cover = images[0];
  if (!cover) return null;

  const layerConfigs = compact ? COMPACT_BACK_LAYERS : DESKTOP_BACK_LAYERS;
  // Pull up to 2 (compact) or 3 (desktop) real subsequent photos to peek out behind cover
  const peekingImages = images.slice(1, 1 + layerConfigs.length).reverse();
  const activeConfigs = layerConfigs.slice(layerConfigs.length - peekingImages.length);

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-label={ariaLabel}
      className={`group relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ivory/70 focus-visible:ring-offset-4 focus-visible:ring-offset-surface ${className}`}
    >
      {/* Peeking back cards (actual carousel slides) */}
      {peekingImages.map((img, i) => {
        const cfg = activeConfigs[i];
        return (
          <motion.div
            key={`${img.src}-${i}`}
            aria-hidden="true"
            initial={false}
            animate={hovered ? cfg.hover : cfg.rest}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            style={{ zIndex: i + 1, opacity: cfg.opacity }}
            className="pointer-events-none absolute inset-0 rounded-[4px] overflow-hidden border border-ivory/20 bg-surface-tertiary shadow-[0_14px_34px_rgba(0,0,0,0.55)] will-change-transform"
          >
            <div className={`w-full ${footer ? 'h-[calc(100%-40px)]' : 'h-full'} overflow-hidden`}>
              <img
                src={img.src}
                alt=""
                loading="lazy"
                draggable={false}
                className={`w-full h-full object-cover ${cfg.brightness}`}
              />
            </div>
          </motion.div>
        );
      })}

      {/* Primary Top Card */}
      <motion.div
        initial={false}
        animate={hovered ? { y: compact ? -2 : -5, scale: 1.015 } : { y: 0, scale: 1 }}
        transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
        style={{ zIndex: 10 }}
        className={`relative w-full rounded-[4px] overflow-hidden border border-ivory/25 bg-black shadow-[0_24px_64px_rgba(0,0,0,0.68)] group-hover:border-ivory/50 transition-colors will-change-transform ${cardClassName}`}
      >
        <div className={`relative w-full ${aspectClassName} overflow-hidden`}>
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            draggable={false}
            className="w-full h-full object-cover block transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.03]"
          />
          {children}
        </div>
        {footer}
      </motion.div>
    </button>
  );
};

export default PhotoStackButton;
