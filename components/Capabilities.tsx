import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CAPABILITIES, ENGAGEMENT_MODELS } from '../data/site';
import SectionHeader from './SectionHeader';
import { EDITORIAL_EASE, Reveal } from './Reveal';

const Capabilities: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="atmo-section atmo-bg-c atmo-grain w-full text-ivory section-pad border-t border-line-subtle scroll-mt-16 overflow-hidden"
    >
      <div className="editorial-container">
        <SectionHeader
          index="03"
          label="Capabilities"
          meta="Four Connected Pillars"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 md:mb-16">
          <Reveal className="lg:col-span-7">
            <h2
              id="capabilities-heading"
              className="font-serif font-normal text-ivory text-[clamp(2.5rem,5.4vw,4.25rem)] leading-[1.0] tracking-[-0.025em]"
            >
              Four disciplines.{' '}
              <em className="italic text-secondary">One connected system.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
            <p className="font-sans text-[14px] md:text-[15px] leading-[1.68] text-secondary">
              Each capability strengthens the next. Rather than selling disconnected
              tactics, we structure strategy, creative execution, technology and growth
              to operate as one system around your business objectives.
            </p>
          </Reveal>
        </div>

        <div className="border-t border-line divide-y divide-line">
          {CAPABILITIES.map((pillar, idx) => {
            const isActive = activeIndex === idx;
            return (
              <Reveal key={pillar.number} delay={idx * 0.05}>
                <div
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start transition-colors duration-300 cursor-pointer group"
                >
                  <div className="lg:col-span-4 flex items-baseline gap-5">
                    <span
                      className={`font-sans text-[11px] font-medium tracking-[0.12em] tabular-nums transition-colors duration-300 ${
                        isActive ? 'text-ivory' : 'text-muted'
                      }`}
                    >
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-[2.2rem] md:text-[2.65rem] leading-[1.0] text-ivory">
                        {pillar.title}
                      </h3>
                      <p className="font-sans text-[12px] text-muted mt-2.5 flex items-center gap-1.5">
                        <ArrowRight className="w-3 h-3 shrink-0 text-accent" aria-hidden="true" />
                        <span>{pillar.feedsInto}</span>
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-4 space-y-3">
                    <p className="font-sans text-[14px] md:text-[15px] leading-[1.65] text-secondary max-w-[40ch]">
                      {pillar.summary}
                    </p>
                    <p className="font-sans text-[12px] text-muted">
                      <span className="uppercase tracking-[0.1em] text-[10px] mr-2 text-accent">
                        Outcome:
                      </span>
                      {pillar.outcome}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <ul className="space-y-2">
                      {pillar.items.map((item) => (
                        <li
                          key={item}
                          className="font-sans text-[13px] md:text-[14px] text-ivory/90 flex items-center gap-3"
                        >
                          <motion.span
                            animate={{
                              scaleX: isActive ? 1 : 0.45,
                              opacity: isActive ? 1 : 0.45,
                            }}
                            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                            style={{ transformOrigin: 'left center' }}
                            className="w-4 h-px bg-accent shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-10 md:mt-14 pt-7 border-t border-line-subtle">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[12px] text-muted">
            <span className="eyebrow text-accent">How it connects</span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-[13px] text-ivory">
              <span>Strategy</span>
              <span className="text-muted" aria-hidden="true">→</span>
              <span>Creative</span>
              <span className="text-muted" aria-hidden="true">→</span>
              <span>Technology</span>
              <span className="text-muted" aria-hidden="true">→</span>
              <span>Growth</span>
              <span className="text-muted" aria-hidden="true">→</span>
              <span className="text-secondary">Feedback into Strategy</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 md:mt-16 pt-10 border-t border-line">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
              <span className="eyebrow text-ivory">Ways to Engage</span>
              <span className="font-sans text-[12px] text-muted">
                Starting structures — scoped individually around each business.
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {ENGAGEMENT_MODELS.map((offer, idx) => (
              <Reveal key={offer.name} delay={idx * 0.06}>
                <div className="pt-5 border-t border-line-subtle flex flex-col justify-between h-full">
                  <div>
                    <span className="eyebrow text-accent block mb-3">
                      {offer.model}
                    </span>
                    <h3 className="font-serif text-[1.75rem] leading-[1.1] text-ivory mb-2.5">
                      {offer.name}
                    </h3>
                    <p className="font-sans text-[14px] leading-[1.6] text-secondary">
                      {offer.purpose}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
