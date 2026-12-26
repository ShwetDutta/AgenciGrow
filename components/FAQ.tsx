import React from 'react';
import { FAQS } from '../data/site';
import SectionHeader from './SectionHeader';
import { Reveal } from './Reveal';

const FAQ: React.FC = () => {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="atmo-section atmo-bg-d atmo-grain w-full text-ivory section-pad scroll-mt-16 overflow-hidden"
    >
      <div className="section-seam" aria-hidden="true" />
      <div className="editorial-container">
        <SectionHeader
          index="06"
          label="FAQ"
          meta="Common Questions"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="font-serif font-normal text-ivory text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] tracking-[-0.02em]"
            >
              Common <em className="italic text-secondary">questions.</em>
            </h2>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6 border-t border-line divide-y divide-line">
            {FAQS.map((item, idx) => (
              <Reveal key={item.question} delay={idx * 0.04}>
                <article className="py-6 md:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                  <h3 className="sm:col-span-5 font-sans font-medium text-[15px] md:text-[16px] leading-[1.45] text-ivory">
                    {item.question}
                  </h3>
                  <p className="sm:col-span-7 font-sans text-[14px] md:text-[15px] leading-[1.68] text-secondary">
                    {item.answer}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
