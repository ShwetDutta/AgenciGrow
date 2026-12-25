import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/site';
import CircularCarousel, { type CircularCarouselItem } from './CircularCarousel';
import MaskedHeading, { MaskedLogo } from './MaskedHeading';

interface HeroProps {
  onOpenBooking: () => void;
}

const HERO_BG_SRC = '/assets/Monochrome%20Misty%20S-Wave%20Abstract.webp';
const HERO_MASK_VIDEO_SRC = '/assets/pinterest-video.mp4';
const HERO_MASK_POSTER_SRC = '/assets/pinterest-video-poster.webp';

const HERO_CAROUSEL_ITEMS: CircularCarouselItem[] = [
  {
    src: '/assets/hero-carousel/alex-tyan-y5d-wGKTkek-unsplash.webp',
    alt: 'Editorial monochrome photography — Alex Tyan',
    title: 'Frame 01',
  },
  {
    src: '/assets/hero-carousel/brands-people-V9zInThgKa4-unsplash.webp',
    alt: 'Editorial monochrome photography — Brands & People',
    title: 'Frame 02',
  },
  {
    src: '/assets/hero-carousel/dhruv-weaver-DtNOKuodKD4-unsplash.webp',
    alt: 'Editorial monochrome photography — Dhruv Weaver',
    title: 'Frame 03',
  },
  {
    src: '/assets/hero-carousel/mauro-lima-b5YlVPjRH3A-unsplash.webp',
    alt: 'Editorial monochrome photography — Mauro Lima',
    title: 'Frame 04',
  },
  {
    src: '/assets/hero-carousel/mohamed-marey-C299ajcFPm0-unsplash.webp',
    alt: 'Editorial monochrome photography — Mohamed Marey',
    title: 'Frame 05',
  },
  {
    src: '/assets/hero-carousel/mykhaylo-kopyt-Y2BWnBlrMdI-unsplash.webp',
    alt: 'Editorial monochrome photography — Mykhaylo Kopyt',
    title: 'Frame 06',
  },
  {
    src: '/assets/hero-carousel/phil-desforges-ow1mML1sOi0-unsplash.webp',
    alt: 'Editorial monochrome photography — Phil Desforges',
    title: 'Frame 07',
  },
  {
    src: '/assets/hero-carousel/shio-yang-b6i9pe16pAg-unsplash.webp',
    alt: 'Editorial monochrome photography — Shio Yang',
    title: 'Frame 08',
  },
];

const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from('[data-hero-bg]', {
          opacity: 0.78,
          duration: 1.1,
          ease: 'power2.out',
          clearProps: 'opacity',
        })
          .from(
            '[data-hero-label]',
            {
              y: 10,
              opacity: 0,
              duration: 0.55,
              clearProps: 'transform,opacity',
            },
            0.12
          )
          .from(
            '[data-hero-logo]',
            {
              y: 12,
              opacity: 0,
              duration: 0.7,
              clearProps: 'transform,opacity',
            },
            0.16
          )
          .from(
            '[data-hero-rule]',
            {
              scaleX: 0,
              transformOrigin: 'left center',
              duration: 0.65,
              clearProps: 'transform',
            },
            0.28
          )
          .from(
            '[data-hero-footer]',
            {
              y: 10,
              opacity: 0,
              duration: 0.5,
              stagger: 0.05,
              clearProps: 'transform,opacity',
            },
            0.34
          );
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="AgenciGrow introduction"
      className="relative w-full min-h-[100svh] lg:h-[100svh] lg:min-h-[640px] lg:max-h-[1040px] flex flex-col justify-between bg-canvas text-ivory overflow-hidden"
    >
      {/* Full-Bleed Architectural Background extending seamlessly behind transparent navbar */}
      <img
        data-hero-bg
        src={HERO_BG_SRC}
        alt="Monochrome misty S-wave architectural light and shadow composition"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-[62%_center] sm:object-[56%_center] lg:object-center select-none"
        loading="eager"
        decoding="async"
      />

      {/* Restrained directional scrims preserving the chiaroscuro wave */}
      <div
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(23,23,22,0.52) 0%, rgba(23,23,22,0.28) 42%, rgba(23,23,22,0.58) 76%, #171716 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(23,23,22,0.58) 0%, rgba(23,23,22,0.26) 44%, rgba(23,23,22,0.08) 74%, rgba(23,23,22,0.16) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(180deg, rgba(23,23,22,0.34) 0%, rgba(23,23,22,0) 24%, rgba(23,23,22,0.16) 72%, #171716 100%)',
        }}
        aria-hidden="true"
      />

      {/* Layered Editorial Content */}
      <div className="relative z-10 editorial-container flex-1 min-h-0 flex flex-col justify-between pt-[80px] md:pt-[88px] lg:pt-[92px] pb-10 md:pb-12 lg:pb-14 gap-6 lg:gap-5">
        {/* Top Identifier (standalone mark removed — now in primary logo above headline) */}
        <div
          data-hero-label
          className="inline-flex items-center self-start shrink-0"
        >
          <span className="eyebrow text-ivory/90 leading-none">
            Independent Digital Growth Agency
          </span>
        </div>

        {/* Main Center Row: Left Primary Logo + Masked Headline + Right 3D Circular Carousel */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center py-2">
          <div className="lg:col-span-6 flex flex-col items-start gap-5 md:gap-6">
            <div data-hero-logo className="w-[215px] sm:w-[255px] md:w-[275px] lg:w-[295px]">
              <MaskedLogo
                logoSrc={BRAND.logos.primaryForDark}
                alt="AgenciGrow"
                videoSrc={HERO_MASK_VIDEO_SRC}
                poster={HERO_MASK_POSTER_SRC}
                fillScale={1.34}
                parallax={26}
                drift={16}
                hoverZoom={0.08}
                baseFill="#96938C"
                blendMode="screen"
              />
            </div>

            <MaskedHeading
              tag="h1"
              text="We build the systems behind business growth."
              mediaType="video"
              src={HERO_MASK_VIDEO_SRC}
              poster={HERO_MASK_POSTER_SRC}
              align="left"
              weight={700}
              tracking={-0.035}
              lineHeight={1.06}
              textScale={0.1}
              minFontSize={31}
              maxFontSize={66}
              fillScale={1.3}
              parallax={30}
              drift={18}
              hoverZoom={0.06}
              baseFill="#8A8780"
              blendMode="screen"
              brightness={1.18}
              grayscale
              reveal="fade"
              duration={0.95}
              trigger="mount"
              outline
              outlineWidth={0.6}
              outlineColor="rgba(242, 240, 234, 0.24)"
              className="font-sans text-ivory w-full"
            />
          </div>

          <div className="lg:col-span-6 w-full h-[220px] sm:h-[270px] md:h-[300px] lg:h-[340px] xl:h-[380px] relative">
            <CircularCarousel
              items={HERO_CAROUSEL_ITEMS}
              preset="cylinder"
              intro="rise"
              cardWidth={190}
              aspectRatio={1}
              speed={14}
              captions={false}
              gap={25}
              tilt={-5}
              curve={1}
              perspective={2500}
              autoplay="drift"
              interval={3}
              direction="left"
              momentum={0.6}
              snap
              pauseOnHover
              focusOnClick
              draggable
              parallax={0.3}
              stretch={0.5}
              fadeColor="#111111"
              depthFade={0.55}
              innerShade={0.6}
              cornerRadius={4}
            />
          </div>
        </div>

        {/* Bottom Supporting Row */}
        <div className="shrink-0">
          <div
            data-hero-rule
            className="w-full h-px bg-line mb-5 md:mb-6"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
            <p
              data-hero-footer
              className="lg:col-span-6 font-sans text-[14px] md:text-[15.5px] leading-[1.62] text-secondary max-w-[52ch]"
            >
              We bring strategy, creative execution and technology together to
              help businesses build stronger digital foundations and grow with
              intention.
            </p>

            <div
              data-hero-footer
              className="lg:col-span-6 flex flex-col sm:flex-row lg:justify-end items-stretch sm:items-center gap-3"
            >
              <button
                type="button"
                onClick={scrollToWork}
                className="btn-primary cursor-pointer whitespace-nowrap"
              >
                <span>Explore our work</span>
                <ArrowDownRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenBooking}
                className="btn-secondary cursor-pointer whitespace-nowrap"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
