import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '../data/site';
import SectionHeader from './SectionHeader';
import { Reveal } from './Reveal';

const SYSTEM_NODES = [
  {
    index: '01',
    title: 'Strategy',
    caption: 'Direction, positioning and market understanding.',
  },
  {
    index: '02',
    title: 'Creativity',
    caption: 'Identity, communication and content.',
  },
  {
    index: '03',
    title: 'Technology',
    caption: 'Websites, digital experiences and integrations.',
  },
  {
    index: '04',
    title: 'Growth',
    caption: 'Acquisition, optimisation and measurement.',
  },
] as const;

const Philosophy: React.FC = () => {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="w-full bg-canvas text-ivory section-pad-connect-top"
    >
      <div className="editorial-container">
        <SectionHeader
          index="01"
          label="Philosophy"
          meta="Connected Systems"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-7">
            <h2
              id="philosophy-heading"
              className="font-serif font-normal text-ivory text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.04] tracking-[-0.02em]"
            >
              Growth rarely comes from isolated activities.{' '}
              <em className="italic text-secondary">It comes from alignment.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9 space-y-4 pt-1">
            <p className="font-sans text-[15px] md:text-[16px] leading-[1.6] text-ivory">
              {BRAND.coreBelief}
            </p>
            <p className="font-sans text-[14px] md:text-[15px] leading-[1.65] text-secondary">
              A campaign without positioning wastes attention. Identity without
              functional infrastructure leaks opportunity. Each discipline needs
              to reinforce the next.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 md:mt-16 pt-8 border-t border-line-subtle">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {SYSTEM_NODES.map((node, idx) => (
              <Reveal key={node.index} delay={idx * 0.05} className="flex flex-col">
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-line">
                  <span className="font-sans text-[11px] font-medium tracking-[0.12em] text-muted tabular-nums">
                    {node.index}
                  </span>
                  {idx < SYSTEM_NODES.length - 1 ? (
                    <ArrowRight
                      className="w-3.5 h-3.5 text-accent hidden lg:block stroke-[1.5]"
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="eyebrow text-[9px] text-accent hidden lg:inline">
                      Loop ↺
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-[1.9rem] leading-[1.05] text-ivory mb-2.5">
                  {node.title}
                </h3>
                <p className="font-sans text-[14px] leading-[1.6] text-secondary max-w-[28ch]">
                  {node.caption}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
