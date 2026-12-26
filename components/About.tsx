import React from 'react';
import { BRAND } from '../data/site';
import SectionHeader from './SectionHeader';
import { Reveal } from './Reveal';

const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="atmo-section atmo-bg-e atmo-grain w-full text-ivory section-pad scroll-mt-16 overflow-hidden"
    >
      <div className="section-seam" aria-hidden="true" />
      <div className="editorial-container">
        <SectionHeader
          index="05"
          label="About"
          meta={BRAND.category}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <div className="mb-7 inline-flex items-center gap-4">
              <img
                src={BRAND.logos.markForDark}
                alt="AgenciGrow brand mark"
                className="w-11 h-11 object-contain shrink-0"
              />
              <div className="border-l border-line pl-4">
                <span className="eyebrow text-ivory block">AgenciGrow</span>
                <span className="font-sans text-[12px] text-muted mt-1 block">
                  {BRAND.supportingLine}
                </span>
              </div>
            </div>

            <h2
              id="about-heading"
              className="font-serif font-normal text-ivory text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.05] tracking-[-0.02em]"
            >
              Built around clarity, craft and{' '}
              <em className="italic text-secondary">accountable execution.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7 lg:pt-12 space-y-5">
            <p className="font-sans text-[16px] md:text-[18px] leading-[1.6] text-ivory">
              We partner with established businesses, startups and emerging brands
              that value considered direction and dependable digital foundations
              over vanity metrics and short term hype.
            </p>
            <p className="font-sans text-[14px] md:text-[15px] leading-[1.68] text-secondary">
              Every decision, from positioning and visual craft to technical build
              and distribution, is structured around clear commercial objectives
              and transparent documentation of what actually gets built.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
