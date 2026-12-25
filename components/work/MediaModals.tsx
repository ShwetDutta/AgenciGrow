import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EDITORIAL_EASE } from '../Reveal';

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
  onIndexChange: (next: number) => void;
  onClose: () => void;
}

export const CarouselModal: React.FC<CarouselModalProps> = ({
  slides,
  isOpen,
  index,
  title,
  onIndexChange,
  onClose,
}) => {
  const total = slides.length;
  const goPrev = () => onIndexChange((index - 1 + total) % total);
  const goNext = () => onIndexChange((index + 1) % total);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  });

  const active = slides[index] ?? slides[0];

  return (
    <AnimatePresence>
      {isOpen && active && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} slide viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-canvas/95 backdrop-blur-sm flex flex-col p-4 sm:p-6 lg:p-8 dark-surface"
        >
          {/* Header */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 pb-4 border-b border-line shrink-0"
          >
            <div>
              <span className="eyebrow text-metallic block mb-1">{title}</span>
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-xl sm:text-2xl text-ivory tabular-nums">
                  {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <span className="hidden sm:inline font-sans text-[13px] text-secondary">
                  {active.caption}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-[2px] border border-line text-ivory hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close carousel viewer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 min-h-0 flex items-center justify-center py-5"
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="absolute left-0 sm:left-2 z-10 w-11 h-11 inline-flex items-center justify-center rounded-[2px] bg-canvas/85 border border-line text-ivory hover:bg-white hover:text-canvas transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
            </button>

            <div className="w-full h-full flex items-center justify-center px-14 sm:px-16">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.src}
                  src={active.src}
                  alt={active.caption}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) goNext();
                    else if (info.offset.x > 60) goPrev();
                  }}
                  className="max-w-full max-h-full object-contain rounded-[2px] border border-line cursor-grab active:cursor-grabbing select-none"
                />
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="absolute right-0 sm:right-2 z-10 w-11 h-11 inline-flex items-center justify-center rounded-[2px] bg-canvas/85 border border-line text-ivory hover:bg-white hover:text-canvas transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Caption mobile + Thumbnail strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="shrink-0 pt-3 border-t border-line flex flex-col items-center gap-3"
          >
            <p className="sm:hidden font-sans text-[12px] text-secondary text-center">
              {active.caption}
            </p>
            <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1">
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => onIndexChange(i)}
                  aria-label={`View slide ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`relative w-12 h-[60px] sm:w-14 sm:h-[70px] shrink-0 overflow-hidden rounded-[2px] border transition-all cursor-pointer ${
                    i === index
                      ? 'border-ivory opacity-100'
                      : 'border-line opacity-45 hover:opacity-80'
                  }`}
                >
                  <img
                    src={slide.src}
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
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
