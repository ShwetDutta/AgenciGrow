import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { APPROACH_STEPS } from '../data/site';
import SectionHeader from './SectionHeader';
import { Reveal } from './Reveal';

const Approach: React.FC = () => {
  const listRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 60%'],
  });

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="atmo-section atmo-bg-d atmo-grain w-full text-ivory section-pad scroll-mt-16 overflow-x-clip"
    >
      <div className="section-seam" aria-hidden="true" />
      <div className="editorial-container">
        <SectionHeader
          index="04"
          label="Approach"
          meta="5-Stage Process"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <h2
                id="approach-heading"
                className="font-serif font-normal text-ivory text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] tracking-[-0.02em]"
              >
                How the work <em className="italic text-secondary">gets done.</em>
              </h2>
              <p className="font-sans text-[14px] md:text-[15px] leading-[1.68] text-secondary mt-5 max-w-[40ch]">
                Every engagement follows a clear, repeatable sequence—moving from
                research and definition into disciplined build, execution and
                continuous refinement.
              </p>

              <div className="mt-9 pt-5 border-t border-line-subtle hidden lg:block">
                <span className="eyebrow text-muted block mb-2.5">Process Sequence</span>
                <p className="font-sans text-[13px] text-ivory tracking-[0.01em] leading-relaxed">
                  Understand → Define → Build → Grow → Evolve
                </p>
              </div>
            </Reveal>
          </div>

          <div ref={listRef} className="lg:col-span-6 lg:col-start-7 relative pl-7 sm:pl-9">
            <div
              className="absolute left-0 top-2 bottom-2 w-px bg-line-subtle"
              aria-hidden="true"
            />
            <motion.div
              style={{ scaleY: lineScale, transformOrigin: 'top center' }}
              className="absolute left-0 top-2 bottom-2 w-[1.5px] bg-ivory will-change-transform"
              aria-hidden="true"
            />

            <ol className="divide-y divide-line-subtle">
              {APPROACH_STEPS.map((step, idx) => (
                <li
                  key={step.number}
                  className={`relative ${idx === 0 ? 'pb-9' : idx === APPROACH_STEPS.length - 1 ? 'pt-9' : 'py-9'}`}
                >
                  <span
                    className="absolute -left-[31px] sm:-left-[39px] top-11 w-[9px] h-[9px] rounded-full bg-canvas border border-ivory"
                    style={idx === 0 ? { top: '0.6rem' } : undefined}
                    aria-hidden="true"
                  />

                  <Reveal delay={idx * 0.04}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-muted tabular-nums">
                          {step.number} —
                        </span>
                        <h3 className="font-serif text-[2rem] md:text-[2.35rem] leading-[1.05] text-ivory">
                          {step.title}
                        </h3>
                      </div>
                      <span className="eyebrow text-[9px] sm:text-[10px] text-accent">
                        {step.focus}
                      </span>
                    </div>
                    <p className="font-sans text-[14px] md:text-[15px] leading-[1.68] text-secondary max-w-[50ch]">
                      {step.description}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Approach;
