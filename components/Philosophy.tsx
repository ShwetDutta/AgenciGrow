import React from 'react';
import { BRAND } from '../data/site';
import SectionHeader from './SectionHeader';
import { Reveal } from './Reveal';
import InfiniteSpiral, { type SpiralItem } from './InfiniteSpiral';

const PHILOSOPHY_CARDS = [
  {
    id: 'strategy-1',
    indexLabel: '01',
    label: 'Strategy',
    src: '/assets/philosophy/strategy.webp',
    alt: 'Strategy — chess pieces representing clear positioning and market direction',
  },
  {
    id: 'creativity-1',
    indexLabel: '02',
    label: 'Creativity',
    src: '/assets/philosophy/creativity.webp',
    alt: 'Creativity — tactile books and manuscripts representing craft and communication',
  },
  {
    id: 'technology-1',
    indexLabel: '03',
    label: 'Technology',
    src: '/assets/philosophy/technology.webp',
    alt: 'Technology — monochrome kinetic monitor sculpture representing digital infrastructure',
  },
  {
    id: 'growth-1',
    indexLabel: '04',
    label: 'Growth',
    src: '/assets/philosophy/growth.webp',
    alt: 'Growth — monochrome light beam and hand representing reach and momentum',
  },
] as const;

// Repeat once so the 7-card helix forms a full, continuous infinite loop
const SPIRAL_ITEMS: SpiralItem[] = [
  ...PHILOSOPHY_CARDS,
  ...PHILOSOPHY_CARDS.map((card, i) => ({
    ...card,
    id: `${card.label.toLowerCase()}-repeat-${i}`,
  })),
];

const Philosophy: React.FC = () => {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="atmo-section atmo-bg-a atmo-grain w-full text-ivory py-10 md:py-12 lg:py-14 overflow-hidden scroll-mt-[56px] lg:scroll-mt-[60px]"
    >
      <div className="section-seam opacity-75" aria-hidden="true" />
      <div className="relative z-10 editorial-container">
        <SectionHeader
          index="01"
          label="Philosophy"
          meta="Connected Systems"
          className="mb-6 lg:mb-8"
        />

        {/* Full-Space Asymmetric Split: All Copy Left | InfiniteSpiral Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Half: Headline + Belief + Supporting Copy + Pillar Index */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-7 py-2">
            <Reveal>
              <h2
                id="philosophy-heading"
                className="font-sans font-semibold text-ivory text-[clamp(1.85rem,3.05vw,2.8rem)] leading-[1.08] tracking-[-0.032em]"
              >
                <span className="block lg:whitespace-nowrap">Growth rarely comes from</span>
                <span className="block text-[#8A8882]">isolated activities.</span>
                <span className="block lg:whitespace-nowrap mt-0.5">
                  It comes from{' '}
                  <em className="font-serif italic font-normal text-ivory text-[1.14em] tracking-[-0.015em]">
                    alignment.
                  </em>
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="space-y-3.5 max-w-[46ch]">
              <p className="font-sans font-medium text-[15px] md:text-[16px] leading-[1.58] text-ivory">
                {BRAND.coreBelief}
              </p>
              <p className="font-sans text-[14px] md:text-[14.5px] leading-[1.68] text-secondary/80">
                A campaign without positioning wastes attention. Identity without
                functional infrastructure leaks opportunity. Each discipline needs
                to reinforce the next.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="pt-5 border-t border-ivory/[0.10] max-w-[46ch]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-secondary">
                {PHILOSOPHY_CARDS.map((card, i) => (
                  <React.Fragment key={card.id}>
                    <span className="inline-flex items-baseline gap-1.5">
                      <span className="font-mono text-[10px] text-ivory/45">{card.indexLabel}</span>
                      <span className="text-ivory/90">{card.label}</span>
                    </span>
                    {i < PHILOSOPHY_CARDS.length - 1 && (
                      <span className="text-ivory/25" aria-hidden="true">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Half: Full-Height React Bits InfiniteSpiral */}
          <Reveal delay={0.1} className="lg:col-span-6 w-full h-[420px] sm:h-[490px] lg:h-[560px] relative">
            <InfiniteSpiral
              items={SPIRAL_ITEMS}
              animationMode="all"
              speed={0.55}
              radius={175}
              cardWidth={192}
              cardHeight={172}
              verticalSpacing={86}
              perspective={1000}
              cardRadius={10}
              centerScale={1.2}
              edgeBlur={5}
              edgeFade={0.3}
              cardsPerTurn={7}
              pauseOnHover
              rotation={-2}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
