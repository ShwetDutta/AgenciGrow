import React, { useState } from 'react';
import { WORK_ASSETS } from '../data/site';
import SectionHeader from './SectionHeader';
import { Reveal } from './Reveal';
import ExpertSpannersCase from './work/ExpertSpannersCase';
import CandlesAndWicksCase from './work/CandlesAndWicksCase';
import MuscleLegacyCase from './work/MuscleLegacyCase';
import {
  CarouselModal,
  LightboxModal,
  VideoModal,
  type LightboxItem,
  type VideoItem,
} from './work/MediaModals';

const SelectedWork: React.FC = () => {
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [videoItem, setVideoItem] = useState<VideoItem | null>(null);
  const [carouselOpen, setCarouselOpen] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const openCarousel = (startIndex = 0) => {
    setCarouselIndex(startIndex);
    setCarouselOpen(true);
  };

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="w-full bg-canvas text-ivory section-pad border-t border-line-subtle scroll-mt-16"
    >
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

        <ExpertSpannersCase onOpenLightbox={setLightboxItem} />
        <CandlesAndWicksCase
          onOpenLightbox={setLightboxItem}
          onOpenCarousel={openCarousel}
          onOpenVideo={setVideoItem}
        />
        <MuscleLegacyCase
          onOpenLightbox={setLightboxItem}
          onOpenVideo={setVideoItem}
        />
      </div>

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
      <CarouselModal
        slides={WORK_ASSETS.candlesAndWicks.carousel}
        isOpen={carouselOpen}
        index={carouselIndex}
        title="Candles & Wicks — Carousel"
        onIndexChange={setCarouselIndex}
        onClose={() => setCarouselOpen(false)}
      />
      <VideoModal
        video={videoItem}
        onClose={() => setVideoItem(null)}
      />
    </section>
  );
};

export default SelectedWork;
