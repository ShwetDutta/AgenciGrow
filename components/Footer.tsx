import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/site';
import { EDITORIAL_EASE, Reveal } from './Reveal';

const Footer: React.FC = () => {
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    if (!activePolicy) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePolicy(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activePolicy]);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToId = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="atmo-section atmo-bg-g atmo-grain w-full text-ivory overflow-hidden">
      <div className="section-seam" aria-hidden="true" />
      <div className="editorial-container pt-14 md:pt-16 pb-8 md:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 md:pb-14 border-b border-line-subtle">
          <div className="md:col-span-5 space-y-4">
            <span className="eyebrow text-accent block">
              {BRAND.category}
            </span>
            <p className="font-sans text-[14px] leading-[1.65] text-secondary max-w-[38ch]">
              {BRAND.definition}
            </p>
            <p className="eyebrow text-[10px] text-muted">
              {BRAND.supportingLine}
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <span className="eyebrow text-muted block mb-4">Navigation</span>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToId(e, link.href)}
                    className="hairline-link font-sans text-[14px] font-normal text-secondary hover:text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <span className="eyebrow text-muted block mb-4">Connect</span>
            <ul className="space-y-2.5">
              {BRAND.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hairline-link font-sans text-[14px] font-normal text-secondary hover:text-ivory"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-sans text-[13px] text-secondary hover:text-ivory transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-muted">
          <p>© {new Date().getFullYear()} AgenciGrow. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setActivePolicy('privacy')}
              className="hover:text-ivory transition-colors cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('terms')}
              className="hover:text-ivory transition-colors cursor-pointer"
            >
              Terms
            </button>
            <a
              href="#top"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-ivory hover:text-secondary transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Giant Full-Width Official Wordmark Closing Signature */}
      <div className="relative w-full overflow-hidden">
        <div className="section-seam opacity-80" aria-hidden="true" />
        <Reveal y={16} duration={0.85}>
          <a
            href="#top"
            onClick={scrollToTop}
            aria-label="AgenciGrow — back to top"
            className="block w-full px-4 sm:px-8 lg:px-14 pt-8 pb-7 sm:pt-12 sm:pb-10 lg:pt-14 lg:pb-12 group"
          >
            <img
              src={BRAND.logos.wordmarkForDark}
              alt="AgenciGrow wordmark"
              loading="lazy"
              className="w-full max-w-[1440px] mx-auto h-auto block select-none transition-opacity duration-500 ease-editorial opacity-95 group-hover:opacity-100"
            />
          </a>
        </Reveal>
      </div>

      {/* Dark Unified Policy Modal */}
      <AnimatePresence>
        {activePolicy && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePolicy === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            onClick={() => setActivePolicy(null)}
            className="fixed inset-0 z-[120] bg-obsidian/88 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface text-ivory border border-line rounded-[2px] max-w-lg w-full p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-line">
                <h3 className="font-serif text-[2rem] leading-none text-ivory">
                  {activePolicy === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
                <button
                  type="button"
                  onClick={() => setActivePolicy(null)}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-[2px] border border-line text-ivory hover:border-ivory/60 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="py-5 space-y-3.5 font-sans text-[14px] leading-[1.68] text-secondary">
                {activePolicy === 'privacy' ? (
                  <>
                    <p>
                      AgenciGrow respects your privacy. Any information you choose to
                      share via email or scheduling links is used solely to respond to
                      your enquiry and coordinate potential work together.
                    </p>
                    <p>
                      We do not sell personal information to third parties. For privacy
                      questions, reach us at {BRAND.email}.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Content on this website provides general information about
                      AgenciGrow’s capabilities and past project work.
                    </p>
                    <p>
                      All client engagements, deliverables, timelines and commercial
                      terms are governed exclusively by individual written agreements
                      tailored to each project.
                    </p>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="btn-primary cursor-pointer"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
