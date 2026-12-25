import React from 'react';
import { ArrowUpRight, Expand } from 'lucide-react';
import { WORK_ASSETS } from '../../data/site';
import { HairlineRule, Reveal } from '../Reveal';
import type { LightboxItem } from './MediaModals';

interface ExpertSpannersCaseProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

const DELIVERABLES = [
  'Website design and development',
  'Responsive desktop and mobile experience',
  'Google Business Profile restructuring',
  'Local digital presence foundation',
] as const;

const ExpertSpannersCase: React.FC<ExpertSpannersCaseProps> = ({
  onOpenLightbox,
}) => {
  const assets = WORK_ASSETS.expertSpanners;

  return (
    <article
      id="project-expert-spanners"
      className="py-16 md:py-24 scroll-mt-24"
    >
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <span className="eyebrow text-ivory tabular-nums">Project 01</span>
            <span className="text-line">/</span>
            <span className="eyebrow text-muted">Automotive Service</span>
          </div>
          <span className="eyebrow text-muted">Web &amp; Local Presence</span>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 md:mb-16">
        <Reveal className="lg:col-span-6">
          <h3 className="font-serif font-normal text-ivory text-[clamp(2.5rem,5.2vw,4.25rem)] leading-[1.0] tracking-[-0.02em]">
            Expert Spanners
          </h3>
          <p className="font-sans text-[15px] md:text-[17px] leading-[1.6] text-secondary mt-5 max-w-[44ch]">
            Strengthening the digital presence of an established automotive service business.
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
            We designed and developed a focused, responsive website giving prospective
            customers a clear path to understand services and request bookings, paired
            with a full Google Business Profile restructuring to bring accuracy,
            consistency and discoverability to their local listing.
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-stretch">
        {/* Left Column (8 cols): Desktop Screenshot + Paired Workshop Strip */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <Reveal>
            <figure className="group">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: assets.desktop,
                    alt: 'Expert Spanners desktop website hero screen',
                    tag: 'Expert Spanners · Desktop Website',
                    caption: 'Responsive desktop landing page for Expert Spanners.',
                  })
                }
                className="w-full text-left block bg-surface border border-line rounded-[2px] overflow-hidden cursor-zoom-in focus-visible:outline-offset-4"
                aria-label="Enlarge Expert Spanners desktop website screenshot"
              >
                <div className="h-7 px-3 bg-surface-tertiary border-b border-line flex items-center justify-between">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-line" />
                    <span className="w-2 h-2 rounded-full bg-line" />
                    <span className="w-2 h-2 rounded-full bg-line" />
                  </div>
                  <span className="eyebrow text-[9px] text-muted">Desktop View</span>
                </div>
                <div className="relative overflow-hidden bg-canvas">
                  <img
                    src={assets.desktop}
                    alt="Expert Spanners desktop website showing service positioning and booking options"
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
                <span>Desktop website interface</span>
                <span>Web Development</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Compact Paired Workshop Band filling left column beneath Desktop */}
          <Reveal delay={0.1} className="mt-auto">
            <figure className="group border-t border-line pt-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              <div className="sm:col-span-7">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: assets.workshop,
                      alt: 'Expert Spanners automotive service workshop bays',
                      tag: 'Expert Spanners · Workshop',
                      caption: 'On-site workshop photography documenting the real automotive facility.',
                    })
                  }
                  className="w-full block relative overflow-hidden border border-line rounded-[2px] bg-surface-tertiary cursor-zoom-in"
                  aria-label="Enlarge Expert Spanners workshop photograph"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={assets.workshop}
                      alt="Expert Spanners automotive service bays and vehicles inside the workshop"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[700ms] ease-editorial group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 bg-canvas/85 text-ivory px-2 py-1 rounded-[2px] text-[9px] uppercase tracking-[0.1em] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-3 h-3" aria-hidden="true" />
                    Inspect
                  </span>
                </button>
              </div>

              <figcaption className="sm:col-span-5 flex flex-col justify-between py-0.5">
                <div>
                  <span className="eyebrow text-[10px] text-muted block mb-2.5">
                    03 / Location
                  </span>
                  <p className="font-serif text-[1.5rem] leading-[1.12] text-ivory mb-2.5">
                    On-site workshop photography
                  </p>
                  <p className="font-sans text-[13px] leading-[1.6] text-secondary">
                    Authentic facility documentation captured for the website and
                    restructured Google Business Profile listing.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      src: assets.workshop,
                      alt: 'Expert Spanners automotive service workshop bays',
                      tag: 'Expert Spanners · Workshop',
                      caption: 'On-site workshop photography documenting the real automotive facility.',
                    })
                  }
                  className="mt-4 pt-3 border-t border-line-subtle w-full flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.08em] text-ivory hover:text-secondary transition-colors cursor-pointer"
                >
                  <span>View full frame</span>
                  <Expand className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                </button>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Right Column (4 cols): Mobile Screenshot aligned flush to full spread height */}
        <Reveal delay={0.08} className="lg:col-span-4 flex flex-col">
          <figure className="group max-w-[300px] lg:max-w-none mx-auto w-full flex-1 flex flex-col">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: assets.mobile,
                  alt: 'Expert Spanners mobile website view',
                  tag: 'Expert Spanners · Mobile Website',
                  caption: 'Mobile-first layout for quick service discovery and booking.',
                })
              }
              className="w-full text-left flex-1 flex flex-col bg-surface border border-line rounded-[2px] overflow-hidden cursor-zoom-in"
              aria-label="Enlarge Expert Spanners mobile website screenshot"
            >
              <div className="h-7 px-3 bg-surface-tertiary border-b border-line flex items-center justify-between shrink-0">
                <span className="eyebrow text-[9px] text-muted">Mobile View</span>
                <span className="w-8 h-1 rounded-full bg-line" aria-hidden="true" />
              </div>
              <div className="relative flex-1 aspect-[848/1600] lg:aspect-auto lg:min-h-0 w-full overflow-hidden bg-canvas">
                <img
                  src={assets.mobile}
                  alt="Expert Spanners mobile website layout with prominent Book a Service button"
                  loading="lazy"
                  className="w-full h-full lg:absolute lg:inset-0 object-contain object-top bg-canvas transition-transform duration-[600ms] ease-editorial group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-canvas/85 text-ivory px-2.5 py-1.5 rounded-[2px] text-[10px] uppercase tracking-[0.1em] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="w-3 h-3" aria-hidden="true" />
                  Inspect
                </span>
              </div>
            </button>
            <figcaption className="mt-2.5 flex items-center justify-between text-[12px] text-muted shrink-0">
              <span>Mobile website experience</span>
              <span>Responsive UI</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <HairlineRule className="mt-16 md:mt-24" />
    </article>
  );
};

export default ExpertSpannersCase;
