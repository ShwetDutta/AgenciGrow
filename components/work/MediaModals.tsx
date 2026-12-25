import React, { useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { EDITORIAL_EASE } from '../Reveal';
import FlexCarousel from '../FlexCarousel';

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
  tag?: string;
}

export interface VideoItem {
  src: string;
  poster?: string;
  title: string;
  subtitle?: string;
}

export interface CarouselSlide {
  src: string;
  caption: string;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.caption || item.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-canvas/95 backdrop-blur-sm flex flex-col p-4 sm:p-8 dark-surface"
        >
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-line shrink-0">
            <div className="min-w-0">
              {item.tag && (
                <span className="eyebrow text-metallic block mb-1">{item.tag}</span>
              )}
              <p className="font-sans text-[13px] sm:text-[14px] text-ivory truncate">
                {item.caption || item.alt}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-[2px] border border-line text-ivory hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close image viewer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 min-h-0 flex items-center justify-center pt-5"
          >
            <img
              src={item.src}
              alt={item.alt}
              className="max-w-full max-h-full object-contain rounded-[2px] border border-line-subtle"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface CarouselModalProps {
  slides: readonly CarouselSlide[];
  isOpen: boolean;
  index: number;
  title: string;
  fit?: 'natural' | 'portrait' | 'square' | 'landscape';
  onIndexChange: (next: number) => void;
  onClose: () => void;
}

export const CarouselModal: React.FC<CarouselModalProps> = ({
  slides,
  isOpen,
  index,
  title,
  fit = 'portrait',
  onIndexChange,
  onClose,
}) => {
  const flexItems = useMemo(
    () =>
      slides.map((slide, i) => ({
        src: slide.src,
        alt: slide.caption,
        title: slide.caption,
        subtitle: `Slide ${String(i + 1).padStart(2, '0')} of ${String(slides.length).padStart(2, '0')}`,
      })),
    [slides]
  );

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && slides.length > 0 && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} slide viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-[120] bg-canvas/95 backdrop-blur-md flex flex-col p-4 sm:p-6 lg:p-8 dark-surface"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-line shrink-0">
            <div>
              <span className="eyebrow text-metallic block mb-1">{title}</span>
              <span className="font-serif text-xl sm:text-2xl text-ivory tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-[2px] border border-line text-ivory hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close carousel viewer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* React Bits WebGL2 FlexCarousel Stage */}
          <div className="relative flex-1 min-h-[380px] w-full my-2 overflow-hidden">
            <FlexCarousel
              items={flexItems}
              preset="liquid"
              intro="rise"
              fit={fit}
              cardHeight={0.62}
              gap={16}
              radius={4}
              dispersion={0.22}
              squeeze={0.2}
              loop={false}
              focusOnClick
              captions
              captureWheel
              onChange={(nextIdx) => onIndexChange(nextIdx)}
            />
          </div>

          {/* Subtle Interaction Hint */}
          <div className="shrink-0 pt-3 border-t border-line-subtle flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
            <span>Drag, scroll, or use arrow keys to browse</span>
            <span className="hidden sm:inline">Click centered slide to zoom · Esc to close</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  useEffect(() => {
    if (!video) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-canvas/95 backdrop-blur-sm flex flex-col p-4 sm:p-8 dark-surface"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 pb-4 border-b border-line shrink-0"
          >
            <div>
              <span className="eyebrow text-metallic block mb-1">Video Preview</span>
              <p className="font-serif text-xl sm:text-2xl text-ivory leading-tight">
                {video.title}
              </p>
              {video.subtitle && (
                <p className="font-sans text-[12px] text-secondary mt-0.5">
                  {video.subtitle}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-[2px] border border-line text-ivory hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close video viewer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 min-h-0 flex items-center justify-center pt-5"
          >
            <video
              key={video.src}
              src={video.src}
              poster={video.poster}
              controls
              autoPlay
              playsInline
              className="max-w-full max-h-full rounded-[2px] border border-line bg-black"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
