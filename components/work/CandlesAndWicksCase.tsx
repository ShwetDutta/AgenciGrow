import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Expand, Images, Play } from 'lucide-react';
import { WORK_ASSETS } from '../../data/site';
import { EDITORIAL_EASE, HairlineRule, Reveal } from '../Reveal';
import type { LightboxItem, VideoItem } from './MediaModals';

interface CandlesAndWicksCaseProps {
  onOpenLightbox: (item: LightboxItem) => void;
  onOpenCarousel: (startIndex?: number) => void;
  onOpenVideo: (video: VideoItem) => void;
}

const DELIVERABLES = [
  'Brand and product positioning',
  'Go-to-market strategy',
  'Content-to-community funnel',
  'Seven-pillar content strategy',
  'Multi-platform content planning',
  'Landing-page development',
  'Technical SEO implementation',
] as const;

const CandlesAndWicksCase: React.FC<CandlesAndWicksCaseProps> = ({
  onOpenLightbox,
  onOpenCarousel,
  onOpenVideo,
}) => {
  const assets = WORK_ASSETS.candlesAndWicks;
  const [socialHovered, setSocialHovered] = useState(false);

  const openReel = () =>
    onOpenVideo({
      src: assets.video,
      poster: assets.videoPoster,
      title: 'Candles & Wicks — Video Asset',
      subtitle: 'Educational short-form content (52s · 16:9)',
    });

  return (
    <article
      id="project-candles-and-wicks"
      className="py-16 md:py-24 scroll-mt-24"
    >
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <span className="eyebrow text-ivory tabular-nums">Project 02</span>
            <span className="text-line">/</span>
            <span className="eyebrow text-muted">Trading Education &amp; Technology</span>
          </div>
          <span className="eyebrow text-muted">Go-to-Market Foundation</span>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 md:mb-16">
        <Reveal className="lg:col-span-6">
          <h3 className="font-serif font-normal text-ivory text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.0] tracking-[-0.02em]">
            Candles &amp; Wicks
          </h3>
          <p className="font-sans text-[15px] md:text-[17px] leading-[1.6] text-secondary mt-5 max-w-[46ch]">
            Building the go-to-market foundation and digital presence for a trading
            education and systematic-trading technology brand.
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

        <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8 space-y-6">
          <p className="font-sans text-[14px] md:text-[15px] leading-[1.68] text-secondary">
            Designed from the ground up as a connected system: clear educational
            positioning, a structured seven-pillar content strategy moving readers
            toward a community funnel, multi-platform planning, a dedicated landing
            page and technical SEO foundations.
          </p>

          <ul className="border-t border-line divide-y divide-border/80">
            {DELIVERABLES.map((item) => (
              <li
                key={item}
                className="py-2.5 font-sans text-[13px] text-ivory flex items-center justify-between"
              >
                <span>{item}</span>
                <span className="w-1.5 h-1.5 bg-ivory/45 rounded-full shrink-0" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mb-14 md:mb-20">
        <div
          className="relative bg-surface text-ivory rounded-[4px] border border-line p-6 sm:p-10 lg:p-12 overflow-hidden dark-surface"
          onMouseEnter={() => setSocialHovered(true)}
          onMouseLeave={() => setSocialHovered(false)}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-line">
            <div>
              <span className="eyebrow text-metallic block mb-1.5">
                Content-to-Community System
              </span>
              <p className="font-sans text-[13px] sm:text-[14px] text-secondary">
                <span className="hidden lg:inline">
                  Hover the profile or select an asset below to inspect the carousel and video.
                </span>
                <span className="lg:hidden">
                  Tap below to browse the 7-slide carousel and watch the video asset.
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenCarousel(0)}
                className="inline-flex items-center gap-2 bg-ivory text-ivory px-4 py-2.5 rounded-[2px] text-[11px] font-medium uppercase tracking-[0.08em] hover:bg-secondary transition-colors cursor-pointer min-h-[40px]"
              >
                <Images className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View 7-Slide Carousel</span>
              </button>
              <button
                type="button"
                onClick={openReel}
                className="inline-flex items-center gap-2 border border-line text-ivory px-4 py-2.5 rounded-[2px] text-[11px] font-medium uppercase tracking-[0.08em] hover:border-ivory/60 hover:bg-ivory/10 transition-colors cursor-pointer min-h-[40px]"
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Play Video</span>
              </button>
            </div>
          </div>

          <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-6 min-h-[420px] lg:min-h-[540px] py-2">
            <motion.button
              type="button"
              onClick={() => onOpenCarousel(0)}
              animate={
                socialHovered
                  ? { opacity: 1, x: 0, rotate: -3, scale: 1 }
                  : { opacity: 0.42, x: 26, rotate: -1.5, scale: 0.94 }
              }
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="hidden lg:flex flex-col text-left w-[240px] xl:w-[270px] shrink-0 bg-surface-tertiary border border-line rounded-[2px] overflow-hidden shadow-2xl hover:border-ivory/50 transition-colors cursor-pointer z-10 focus-visible:opacity-100"
              aria-label="Open Candles and Wicks 7-slide carousel viewer"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={assets.carousel[0].src}
                  alt="Candles & Wicks carousel cover slide"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 bg-canvas/85 text-ivory px-2 py-1 text-[9px] uppercase tracking-[0.12em] rounded-[2px] tabular-nums">
                  01 / 07 Slides
                </span>
              </div>
              <div className="p-3.5 flex items-center justify-between border-t border-line">
                <span className="font-sans text-[12px] text-ivory">Educational Carousel</span>
                <Images className="w-3.5 h-3.5 text-metallic" aria-hidden="true" />
              </div>
            </motion.button>

            <div className="relative z-20 w-full max-w-[300px] sm:max-w-[320px] shrink-0">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: assets.instagram,
                    alt: 'Candles & Wicks Instagram profile grid',
                    tag: 'Candles & Wicks · Instagram Profile',
                    caption: 'Overall Instagram grid showing the cohesive visual and editorial content pillars.',
                  })
                }
                className="group w-full block rounded-[4px] overflow-hidden border border-line bg-black shadow-[0_24px_64px_rgba(0,0,0,0.65)] cursor-zoom-in"
                aria-label="Enlarge Candles and Wicks Instagram profile screenshot"
              >
                <div className="h-6 px-3 bg-canvas border-b border-line flex items-center justify-between">
                  <span className="eyebrow text-[9px] text-metallic">Instagram Profile</span>
                  <span className="text-[10px] text-metallic/80">Grid Overview</span>
                </div>
                <div className="relative aspect-[770/1600] max-h-[500px] w-full overflow-hidden">
                  <img
                    src={assets.instagram}
                    alt="Candles & Wicks Instagram profile showcasing carousels, visual posts and video reels"
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.015]"
                  />
                </div>
              </button>
            </div>

            <motion.div
              animate={
                socialHovered
                  ? { opacity: 1, x: 0, rotate: 2.5, scale: 1 }
                  : { opacity: 0.42, x: -26, rotate: 1, scale: 0.94 }
              }
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="hidden lg:flex flex-col gap-4 w-[240px] xl:w-[270px] shrink-0 z-10"
            >
              <button
                type="button"
                onClick={openReel}
                className="w-full text-left bg-surface-tertiary border border-line rounded-[2px] overflow-hidden shadow-2xl hover:border-ivory/50 transition-colors cursor-pointer group"
                aria-label="Play Candles and Wicks video asset"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <img
                    src={assets.videoPoster}
                    alt="Candles & Wicks video preview frame"
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <span className="w-11 h-11 rounded-full bg-ivory text-ivory flex items-center justify-center shadow-lg">
                      <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </div>
                <div className="p-3 flex items-center justify-between border-t border-line">
                  <span className="font-sans text-[12px] text-ivory">Watch Video Asset</span>
                  <span className="text-[10px] text-metallic tabular-nums">0:52</span>
                </div>
              </button>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { src: assets.post1, title: 'Planned Risk' },
                  { src: assets.post2, title: 'Priced In' },
                ].map((post) => (
                  <button
                    key={post.src}
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: post.src,
                        alt: `Candles & Wicks post: ${post.title}`,
                        tag: 'Candles & Wicks · Visual Post',
                        caption: `Editorial post graphic — ${post.title}.`,
                      })
                    }
                    className="aspect-[9/16] max-h-[175px] w-full overflow-hidden rounded-[2px] border border-white/20 hover:border-ivory/50 transition-colors cursor-zoom-in"
                    aria-label={`Inspect post graphic ${post.title}`}
                  >
                    <img
                      src={post.src}
                      alt={`Candles & Wicks graphic: ${post.title}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:hidden mt-8 pt-6 border-t border-line grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => onOpenCarousel(0)}
              className="text-left bg-surface-tertiary border border-line rounded-[2px] overflow-hidden cursor-pointer"
            >
              <div className="relative aspect-[4/5]">
                <img
                  src={assets.carousel[0].src}
                  alt="Carousel cover slide"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 bg-canvas/85 text-ivory px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] rounded-[2px]">
                  7 Slides
                </span>
              </div>
              <span className="block px-2.5 py-2 text-[11px] text-ivory">Carousel</span>
            </button>

            <button
              type="button"
              onClick={openReel}
              className="text-left bg-surface-tertiary border border-line rounded-[2px] overflow-hidden cursor-pointer"
            >
              <div className="relative aspect-[4/5] bg-black">
                <img
                  src={assets.videoPoster}
                  alt="Video preview frame"
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-9 h-9 rounded-full bg-ivory text-ivory flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </span>
              </div>
              <span className="block px-2.5 py-2 text-[11px] text-ivory">Video (0:52)</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: assets.post1,
                  alt: 'Candles & Wicks post: Planned Risk',
                  tag: 'Candles & Wicks · Visual Post',
                  caption: 'Editorial post graphic — Planned Risk.',
                })
              }
              className="text-left bg-surface-tertiary border border-line rounded-[2px] overflow-hidden cursor-zoom-in"
            >
              <div className="aspect-[4/5]">
                <img
                  src={assets.post1}
                  alt="Planned Risk visual post"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="block px-2.5 py-2 text-[11px] text-ivory">Planned Risk</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: assets.post2,
                  alt: 'Candles & Wicks post: Priced In',
                  tag: 'Candles & Wicks · Visual Post',
                  caption: 'Editorial post graphic — Priced In.',
                })
              }
              className="text-left bg-surface-tertiary border border-line rounded-[2px] overflow-hidden cursor-zoom-in"
            >
              <div className="aspect-[4/5]">
                <img
                  src={assets.post2}
                  alt="Priced In visual post"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="block px-2.5 py-2 text-[11px] text-ivory">Priced In</span>
            </button>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <Reveal className="lg:col-span-8">
          <figure className="group">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: assets.desktop,
                  alt: 'Candles & Wicks desktop landing page',
                  tag: 'Candles & Wicks · Desktop Website',
                  caption: 'Primary landing page built around trading education and systematic discipline.',
                })
              }
              className="w-full text-left block bg-surface border border-line rounded-[2px] overflow-hidden cursor-zoom-in"
              aria-label="Enlarge Candles and Wicks desktop website screenshot"
            >
              <div className="h-7 px-3 bg-surface-tertiary border-b border-line flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-line" />
                  <span className="w-2 h-2 rounded-full bg-line" />
                  <span className="w-2 h-2 rounded-full bg-line" />
                </div>
                <span className="eyebrow text-[9px] text-muted">Landing Page · Desktop</span>
              </div>
              <div className="relative overflow-hidden bg-canvas">
                <img
                  src={assets.desktop}
                  alt="Candles & Wicks desktop website hero section"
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
              <span>Desktop landing page</span>
              <span>Positioning &amp; Web Build</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-4">
          <figure className="group max-w-[290px] sm:max-w-[300px] lg:max-w-none mx-auto">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: assets.mobile,
                  alt: 'Candles & Wicks mobile landing page',
                  tag: 'Candles & Wicks · Mobile Website',
                  caption: 'Responsive mobile experience for early-access enquiries.',
                })
              }
              className="w-full text-left block bg-surface border border-line rounded-[2px] overflow-hidden cursor-zoom-in"
              aria-label="Enlarge Candles and Wicks mobile website screenshot"
            >
              <div className="h-6 px-3 bg-surface-tertiary border-b border-line flex items-center justify-between">
                <span className="eyebrow text-[9px] text-muted">Mobile View</span>
                <span className="w-8 h-1 rounded-full bg-line" aria-hidden="true" />
              </div>
              <div className="relative aspect-[843/1600] max-h-[480px] w-full overflow-hidden bg-canvas">
                <img
                  src={assets.mobile}
                  alt="Candles & Wicks mobile website layout"
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.02]"
                />
              </div>
            </button>
            <figcaption className="mt-2.5 flex items-center justify-between text-[12px] text-muted">
              <span>Mobile experience</span>
              <span>Responsive UI</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-6">
          <figure className="group">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: assets.community,
                  alt: 'Candles & Wicks community preview section',
                  tag: 'Candles & Wicks · Community Section',
                  caption: 'Preview of the upcoming community structure framed transparently as education, not signals.',
                })
              }
              className="w-full block border border-line rounded-[2px] overflow-hidden bg-canvas cursor-zoom-in"
              aria-label="Enlarge Candles and Wicks community section screenshot"
            >
              <img
                src={assets.community}
                alt="Candles & Wicks community section showing preview structure"
                loading="lazy"
                className="w-full h-auto block transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.015]"
              />
            </button>
            <figcaption className="mt-2.5 flex items-center justify-between text-[12px] text-muted">
              <span>Community section architecture</span>
              <span>Funnel Foundation</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-6">
          <figure className="group">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: assets.process,
                  alt: 'Candles & Wicks process and methodology section',
                  tag: 'Candles & Wicks · Process Section',
                  caption: 'Five-stage methodology section: Research, Build, Test, Forward-test and Share.',
                })
              }
              className="w-full block border border-line rounded-[2px] overflow-hidden bg-canvas cursor-zoom-in"
              aria-label="Enlarge Candles and Wicks process section screenshot"
            >
              <img
                src={assets.process}
                alt="Candles & Wicks process section highlighting Research, Build, Test, Forward-test and Share"
                loading="lazy"
                className="w-full h-auto block transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.015]"
              />
            </button>
            <figcaption className="mt-2.5 flex items-center justify-between text-[12px] text-muted">
              <span>Process &amp; approach section</span>
              <span>Methodology UI</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <HairlineRule className="mt-16 md:mt-24" />
    </article>
  );
};

export default CandlesAndWicksCase;
