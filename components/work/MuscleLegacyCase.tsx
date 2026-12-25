import React from 'react';
import { ArrowUpRight, Expand, Play } from 'lucide-react';
import { WORK_ASSETS } from '../../data/site';
import { Reveal } from '../Reveal';
import type { LightboxItem, VideoItem } from './MediaModals';

interface MuscleLegacyCaseProps {
  onOpenLightbox: (item: LightboxItem) => void;
  onOpenVideo: (video: VideoItem) => void;
}

const MuscleLegacyCase: React.FC<MuscleLegacyCaseProps> = ({
  onOpenLightbox,
  onOpenVideo,
}) => {
  const assets = WORK_ASSETS.muscleLegacy;
  const [post1, post2, post3, post4, post5] = assets.posts;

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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 md:mb-16">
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-10 md:mb-14">
        <Reveal className="lg:col-span-8">
          <figure className="group">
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
              className="w-full text-left block bg-surface border border-line rounded-[2px] overflow-hidden cursor-zoom-in"
              aria-label="Enlarge Muscle Legacy desktop website screenshot"
            >
              <div className="h-7 px-3 bg-surface-tertiary border-b border-line flex items-center justify-between">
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

        <Reveal delay={0.08} className="lg:col-span-4">
          <figure className="group max-w-[290px] sm:max-w-[300px] lg:max-w-none mx-auto">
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
              className="w-full text-left block bg-surface border border-line rounded-[2px] overflow-hidden cursor-zoom-in"
              aria-label="Enlarge Muscle Legacy mobile website screenshot"
            >
              <div className="h-6 px-3 bg-surface-tertiary border-b border-line flex items-center justify-between">
                <span className="eyebrow text-[9px] text-muted">Mobile View</span>
                <span className="w-8 h-1 rounded-full bg-line" aria-hidden="true" />
              </div>
              <div className="relative aspect-[829/1600] max-h-[480px] w-full overflow-hidden bg-canvas">
                <img
                  src={assets.mobile}
                  alt="Muscle Legacy mobile website view"
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.02]"
                />
              </div>
            </button>
            <figcaption className="mt-2.5 flex items-center justify-between text-[12px] text-muted">
              <span>Mobile website</span>
              <span>Responsive UI</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <Reveal className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
          <span className="eyebrow text-secondary">
            Original Content Archive — 5 Posts &amp; 2 Videos
          </span>
          <span className="font-sans text-[12px] text-muted">
            Select any piece to inspect full size
          </span>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-start">
        <div className="md:col-span-8 flex flex-col gap-5 lg:gap-6">
          <Reveal>
            <figure className="group">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: post3.src,
                    alt: post3.alt,
                    tag: 'Muscle Legacy · Original Post',
                    caption: post3.label,
                  })
                }
                className="w-full block border border-line rounded-[2px] overflow-hidden bg-canvas cursor-zoom-in"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={post3.src}
                    alt={post3.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.02]"
                  />
                </div>
              </button>
              <figcaption className="mt-2 text-[11px] text-muted">
                {post3.label}
              </figcaption>
            </figure>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[post2, post4, post5].map((post, idx) => (
              <Reveal key={post.src} delay={idx * 0.06}>
                <figure className="group">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: post.src,
                        alt: post.alt,
                        tag: 'Muscle Legacy · Original Post',
                        caption: post.label,
                      })
                    }
                    className="w-full block border border-line rounded-[2px] overflow-hidden bg-canvas cursor-zoom-in"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={post.src}
                        alt={post.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>
                  <figcaption className="mt-2 text-[11px] text-muted">
                    {post.label}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1} className="md:col-span-4">
          <figure className="group">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: post1.src,
                  alt: post1.alt,
                  tag: 'Muscle Legacy · Original Post',
                  caption: post1.label,
                })
              }
              className="w-full block border border-line rounded-[2px] overflow-hidden bg-canvas cursor-zoom-in"
            >
              <div className="aspect-[9/16] max-h-[580px] w-full overflow-hidden">
                <img
                  src={post1.src}
                  alt={post1.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.02]"
                />
              </div>
            </button>
            <figcaption className="mt-2 text-[11px] text-muted">
              {post1.label}
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
        {assets.videos.map((vid, idx) => (
          <Reveal key={vid.src} delay={idx * 0.08}>
            <button
              type="button"
              onClick={() => onOpenVideo(vid)}
              className="group w-full text-left flex items-center gap-4 sm:gap-5 p-4 bg-surface border border-line rounded-[2px] hover:border-ivory/50 transition-colors cursor-pointer"
              aria-label={`Play ${vid.title}`}
            >
              <div className="relative w-20 sm:w-24 aspect-[9/16] max-h-[120px] shrink-0 overflow-hidden rounded-[2px] bg-black border border-line">
                <img
                  src={vid.poster}
                  alt={`${vid.title} poster frame`}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <span className="w-8 h-8 rounded-full bg-ivory text-canvas flex items-center justify-center shadow">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <span className="eyebrow text-muted block mb-1.5">
                  Video Asset 0{idx + 1}
                </span>
                <p className="font-serif text-[1.45rem] sm:text-[1.65rem] leading-tight text-ivory">
                  {vid.title}
                </p>
                <p className="font-sans text-[12px] sm:text-[13px] text-secondary mt-1">
                  {vid.subtitle}
                </p>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-ivory mt-3 group-hover:translate-x-0.5 transition-transform">
                  <span>Play reel</span>
                  <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </article>
  );
};

export default MuscleLegacyCase;
