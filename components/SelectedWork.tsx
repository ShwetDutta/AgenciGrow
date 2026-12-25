import React, { useState } from 'react';
import { WORK_ASSETS } from '../data/site';
import SectionHeader from './SectionHeader';
import { Reveal } from './Reveal';
import ExpertSpannersCase from './work/ExpertSpannersCase';
import CandlesAndWicksCase from './work/CandlesAndWicksCase';
import MuscleLegacyCase from './work/MuscleLegacyCase';
import ProjectStackPanel from './ProjectStackPanel';
import {
  CarouselModal,
  LightboxModal,
  VideoModal,
  type CarouselSlide,
  type LightboxItem,
  type VideoItem,
} from './work/MediaModals';

const SelectedWork: React.FC = () => {
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [videoItem, setVideoItem] = useState<VideoItem | null>(null);
  const [activeCarousel, setActiveCarousel] = useState<{
    slides: readonly CarouselSlide[];
    title: string;
    fit: 'natural' | 'portrait' | 'square' | 'landscape';
    index: number;
  } | null>(null);

  const openCandlesCarousel = (startIndex = 0) => {
    setActiveCarousel({
      slides: WORK_ASSETS.candlesAndWicks.carousel,
      title: 'Candles & Wicks — Carousel',
      fit: 'portrait',
      index: startIndex,
    });
  };

  const openMuscleCarousel = (startIndex = 0) => {
    setActiveCarousel({
      slides: WORK_ASSETS.muscleLegacy.posts.map((post) => ({
        src: post.src,
        caption: post.label,
      })),
      title: 'Muscle Legacy — Content Archive',
      fit: 'natural',
      index: startIndex,
    });
  };

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="atmo-section w-full text-ivory scroll-mt-16 overflow-x-clip"
    >
      <div className="section-seam" aria-hidden="true" />
      <div className="relative atmo-bg-b atmo-grain pt-16 md:pt-20 lg:pt-24">
        <div className="editorial-container">
          <SectionHeader
            index="02"
            label="Selected Work"
            meta="03 Projects"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 md:pb-12 border-b border-line">
            <Reveal className="lg:col-span-7">
              <h2
                id="selected-work-heading"
                className="font-serif font-normal text-ivory text-[clamp(2.5rem,5.4vw,4.35rem)] leading-[0.98] tracking-[-0.025em]"
              >
                Real work, <em className="italic text-secondary">documented honestly.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
              <p className="font-sans text-[14px] md:text-[15px] leading-[1.65] text-secondary">
                Three engagements spanning local service infrastructure, trading
                education go-to-market systems and fitness brand content—presented
                with actual assets and without inflated metrics.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Stacked full-project curtain panels: each scrolls completely, then pins as the next rises over it */}
      <div className="relative w-full">
        <ProjectStackPanel index={0} isFirst>
          <ExpertSpannersCase onOpenLightbox={setLightboxItem} />
        </ProjectStackPanel>

        <ProjectStackPanel index={1}>
          <CandlesAndWicksCase
            onOpenLightbox={setLightboxItem}
            onOpenCarousel={openCandlesCarousel}
            onOpenVideo={setVideoItem}
          />
        </ProjectStackPanel>

        <ProjectStackPanel index={2}>
          <div className="pb-16 md:pb-24">
            <MuscleLegacyCase
              onOpenLightbox={setLightboxItem}
              onOpenCarousel={openMuscleCarousel}
            />
          </div>
        </ProjectStackPanel>
      </div>

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
      <CarouselModal
        slides={activeCarousel?.slides ?? []}
        isOpen={Boolean(activeCarousel)}
        index={activeCarousel?.index ?? 0}
        title={activeCarousel?.title ?? ''}
        fit={activeCarousel?.fit ?? 'portrait'}
        onIndexChange={(next) =>
          setActiveCarousel((prev) => (prev ? { ...prev, index: next } : null))
        }
        onClose={() => setActiveCarousel(null)}
      />
      <VideoModal
        video={videoItem}
        onClose={() => setVideoItem(null)}
      />
    </section>
  );
};

export default SelectedWork;
