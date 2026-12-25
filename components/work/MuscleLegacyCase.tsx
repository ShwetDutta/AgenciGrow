import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Expand, Images, Layers } from 'lucide-react';
import { WORK_ASSETS } from '../../data/site';
import { EDITORIAL_EASE, Reveal } from '../Reveal';
import type { LightboxItem } from './MediaModals';

interface MuscleLegacyCaseProps {
  onOpenLightbox: (item: LightboxItem) => void;
  onOpenCarousel: (startIndex?: number) => void;
}

const MuscleLegacyCase: React.FC<MuscleLegacyCaseProps> = ({
  onOpenLightbox,
  onOpenCarousel,
}) => {
  const assets = WORK_ASSETS.muscleLegacy;
  const coverPost = assets.posts[0];
  const [archiveHovered, setArchiveHovered] = useState(false);

  return (
    <article
      id="project-muscle-legacy"
      className="pt-16 md:pt-24 pb-4 scroll-mt-24"
    >
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <span className="eyebrow text-ivory tabular-nums">Project 03</span>
            <span className="text-line">/</span>
            <span className="eyebrow text-muted">Fitness Brand</span>
          </div>
          <span className="inline-flex items-center gap-2 px-2.5 py-1 border border-line rounded-[2px] eyebrow text-[9px] text-muted">
            Archive · Instagram account inactive
          </span>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 md:mb-14">
        <Reveal className="lg:col-span-6">
          <h3 className="font-serif font-normal text-ivory text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.0] tracking-[-0.02em]">
            Muscle Legacy
          </h3>
          <p className="font-sans text-[15px] md:text-[17px] leading-[1.6] text-secondary mt-5 max-w-[46ch]">
            Social media content and digital presence for a fitness brand.
          </p>
          <a
            href={assets.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hairline-link mt-6 text-ivory hover:text-secondary"
          >
            <span>Visit website</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8 space-y-5">
          <p className="font-sans text-[14px] md:text-[15px] leading-[1.68] text-secondary">
            An editorial archive showcasing website design, social graphics and
            short-form video reels produced around the brand’s existing identity.
            Please note that the brand’s Instagram account is no longer active.
          </p>

          <div className="flex items-center gap-4 pt-3 border-t border-line">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: assets.logo,
                  alt: 'Original Muscle Legacy brand logo',
                  tag: 'Muscle Legacy · Original Logo',
                  caption: 'Supplied Muscle Legacy identity mark presented on its original dark canvas.',
                })
              }
              className="w-20 h-20 shrink-0 bg-black border border-line rounded-[2px] overflow-hidden cursor-zoom-in"
              aria-label="Inspect original Muscle Legacy logo"
            >
              <img
                src={assets.logo}
                alt="Muscle Legacy original logo"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </button>
            <div>
              <span className="eyebrow text-muted block mb-1">Brand Mark</span>
              <p className="font-sans text-[13px] text-ivory">
                Original Muscle Legacy logo preserved across digital and social outputs.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Interactive Content Archive Hub (mirroring Candles & Wicks) */}
      <Reveal className="mb-12 md:mb-16">
        <div
          className="relative bg-surface text-ivory rounded-[4px] border border-line p-6 sm:p-10 lg:p-12 overflow-hidden dark-surface"
          onMouseEnter={() => setArchiveHovered(true)}
          onMouseLeave={() => setArchiveHovered(false)}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-line">
            <div>
              <span className="eyebrow text-metallic block mb-1.5">
                Content Archive
              </span>
              <p className="font-sans text-[13px] sm:text-[14px] text-secondary">
                <span className="hidden lg:inline">
                  Hover to fan out the reels or click the center post to browse all {assets.posts.length} posts.
                </span>
                <span className="lg:hidden">
                  Tap the cover post to browse all {assets.posts.length} archive posts.
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenCarousel(0)}
              className="inline-flex items-center gap-2 bg-ivory text-canvas px-4 py-2.5 rounded-[2px] text-[11px] font-medium uppercase tracking-[0.08em] hover:bg-secondary transition-colors cursor-pointer min-h-[40px]"
            >
              <Images className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View {assets.posts.length}-Post Carousel</span>
            </button>
          </div>

          <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-6 min-h-[420px] lg:min-h-[540px] py-2">
            {/* Left Silent Auto-Playing Video */}
            <motion.div
              animate={
                archiveHovered
                  ? { opacity: 1, x: 0, rotate: -3, scale: 1 }
                  : { opacity: 0.72, x: 26, rotate: -1.5, scale: 0.94 }
              }
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="hidden lg:block w-[235px] xl:w-[265px] shrink-0 bg-black border border-line rounded-[2px] overflow-hidden shadow-2xl z-10"
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
                <video
                  src={assets.videos[0].src}
                  poster={assets.videos[0].poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  className="w-full h-full object-cover block"
                />
              </div>
            </motion.div>

            {/* Center Post 01 Cover — Click to open 5-post FlexCarousel modal */}
            <div className="relative z-20 w-full max-w-[290px] sm:max-w-[310px] shrink-0">
              <button
                type="button"
                onClick={() => onOpenCarousel(0)}
                className="group relative w-full block aspect-[9/16] max-h-[520px] rounded-[4px] overflow-hidden border border-line bg-black shadow-[0_24px_64px_rgba(0,0,0,0.65)] hover:border-ivory/50 transition-colors cursor-pointer text-left"
                aria-label={`Open ${assets.posts.length}-post Muscle Legacy carousel viewer`}
              >
                <img
                  src={coverPost.src}
                  alt={coverPost.alt}
                  loading="lazy"
                  className="w-full h-full object-cover block transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(23,23,22,0.5) 0%, rgba(23,23,22,0) 26%, rgba(23,23,22,0) 70%, rgba(23,23,22,0.82) 100%)',
                  }}
                  aria-hidden="true"
                />
                <span className="absolute top-3 left-3 bg-canvas/85 backdrop-blur-sm border border-line text-ivory px-2.5 py-1 rounded-[2px] eyebrow text-[9px] tabular-nums">
                  01 / 0{assets.posts.length}
                </span>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-ivory">
                  <span className="eyebrow text-[10px]">
                    Open Flex Carousel
                  </span>
                  <Layers className="w-3.5 h-3.5 opacity-90" aria-hidden="true" />
                </div>
              </button>
            </div>

            {/* Right Silent Auto-Playing Video */}
            <motion.div
              animate={
                archiveHovered
                  ? { opacity: 1, x: 0, rotate: 3, scale: 1 }
                  : { opacity: 0.72, x: -26, rotate: 1.5, scale: 0.94 }
              }
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="hidden lg:block w-[235px] xl:w-[265px] shrink-0 bg-black border border-line rounded-[2px] overflow-hidden shadow-2xl z-10"
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
                <video
                  src={assets.videos[1].src}
                  poster={assets.videos[1].poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  className="w-full h-full object-cover block"
                />
              </div>
            </motion.div>
          </div>

          {/* Mobile: both silent videos side-by-side beneath center cover */}
          <div className="lg:hidden mt-8 pt-6 border-t border-line grid grid-cols-2 gap-3">
            {assets.videos.map((vid) => (
              <div
                key={vid.src}
                className="relative aspect-[9/16] bg-black border border-line rounded-[2px] overflow-hidden"
              >
                <video
                  src={vid.src}
                  poster={vid.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  className="w-full h-full object-cover block"
                />
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Desktop + Mobile Website Pair — 100% uncropped & flush top-to-bottom */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2.119fr)_minmax(0,0.518fr)] gap-6 lg:gap-8 lg:items-stretch">
        <Reveal className="flex flex-col">
          <figure className="group flex flex-col flex-1">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: assets.desktop,
                  alt: 'Muscle Legacy desktop website view',
                  tag: 'Muscle Legacy · Desktop Website',
                  caption: 'Desktop website homepage concept and layout.',
                })
              }
              className="w-full flex-1 flex flex-col text-left bg-surface border border-line rounded-[2px] overflow-hidden cursor-zoom-in"
              aria-label="Enlarge Muscle Legacy desktop website screenshot"
            >
              <div className="h-7 shrink-0 px-3 bg-surface-tertiary border-b border-line flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-line" />
                  <span className="w-2 h-2 rounded-full bg-line" />
                  <span className="w-2 h-2 rounded-full bg-line" />
                </div>
                <span className="eyebrow text-[9px] text-muted">Desktop View</span>
              </div>
              <div className="relative bg-canvas overflow-hidden">
                <img
                  src={assets.desktop}
                  alt="Muscle Legacy desktop website displaying membership and training pillars"
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.015]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-canvas/85 text-ivory px-2.5 py-1.5 rounded-[2px] text-[10px] uppercase tracking-[0.1em] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="w-3 h-3" aria-hidden="true" />
                  Inspect
                </span>
              </div>
            </button>
            <figcaption className="mt-2.5 flex items-center justify-between text-[12px] text-muted">
              <span>Desktop website</span>
              <span>Archive Build</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.06} className="flex flex-col">
          <figure className="group flex flex-col flex-1 max-w-[280px] lg:max-w-none mx-auto w-full">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: assets.mobile,
                  alt: 'Muscle Legacy mobile website view',
                  tag: 'Muscle Legacy · Mobile Website',
                  caption: 'Mobile responsive website view.',
                })
              }
              className="w-full flex-1 flex flex-col text-left bg-surface border border-line rounded-[2px] overflow-hidden cursor-zoom-in"
              aria-label="Enlarge Muscle Legacy mobile website screenshot"
            >
              <div className="h-7 shrink-0 px-3 bg-surface-tertiary border-b border-line flex items-center justify-between">
                <span className="eyebrow text-[9px] text-muted">Mobile</span>
                <span className="w-6 h-1 rounded-full bg-line" aria-hidden="true" />
              </div>
              <div className="relative bg-canvas overflow-hidden">
                <img
                  src={assets.mobile}
                  alt="Muscle Legacy mobile website view"
                  loading="lazy"
                  className="w-full h-auto block transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.02]"
                />
              </div>
            </button>
            <figcaption className="mt-2.5 flex items-center justify-between text-[12px] text-muted">
              <span>Mobile</span>
              <span>Responsive</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </article>
  );
};

export default MuscleLegacyCase;
