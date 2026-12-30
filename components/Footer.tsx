import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Calendar, X } from 'lucide-react';
import { BRAND, CAPABILITIES, NAV_LINKS, WORK_ASSETS } from '../data/site';
import { EDITORIAL_EASE } from './Reveal';
import FooterWordmark from './FooterWordmark';

const WORK_LINKS = [
  { label: 'Expert Spanners', href: WORK_ASSETS.expertSpanners.url },
  { label: 'Candles & Wicks', href: WORK_ASSETS.candlesAndWicks.url },
  { label: 'Muscle Legacy', href: WORK_ASSETS.muscleLegacy.url },
] as const;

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

  const openBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  return (
    <footer
      className="relative w-full text-ivory overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #121211 0%, #090908 180px, #020202 360px, #000000 100%)',
      }}
    >
      <div className="section-seam" aria-hidden="true" />

      {/* Structured link columns matching the X.com footer rhythm */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-14 md:pt-16 pb-10 md:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-10 gap-x-8 lg:gap-x-10">
          {/* Column 1: Brand mark lockup + site sections + book button + copyright */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <a
                href="#top"
                onClick={scrollToTop}
                className="inline-flex items-center gap-3 group"
                aria-label="AgenciGrow, back to top"
              >
                <img
                  src={BRAND.logos.markForDark}
                  alt="AgenciGrow logo mark"
                  className="w-5 h-5 object-contain opacity-95 group-hover:opacity-100 transition-opacity"
                />
                <span className="h-4 w-px bg-ivory/20" aria-hidden="true" />
                <span className="font-sans text-[14px] font-medium text-ivory tracking-[-0.01em]">
                  AgenciGrow
                </span>
              </a>

              <ul className="space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollToId(e, link.href)}
                      className="font-sans text-[13px] font-medium text-secondary hover:text-ivory transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#faq"
                    onClick={(e) => scrollToId(e, '#faq')}
                    className="font-sans text-[13px] font-medium text-secondary hover:text-ivory transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={openBooking}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-white/[0.03] hover:bg-white/[0.08] hover:border-ivory/40 px-4 py-2 text-[12px] font-medium text-ivory transition-colors cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                <span>Book a discovery call</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
              </button>

              <div className="space-y-1 text-[12px] text-muted">
                <p>© {new Date().getFullYear()} AgenciGrow.</p>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-ivory transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Capabilities */}
          <div className="lg:col-span-3 lg:col-start-5">
            <h3 className="font-sans text-[13px] font-semibold text-ivory mb-4">
              Capabilities
            </h3>
            <ul className="space-y-2.5">
              {CAPABILITIES.map((cap) => (
                <li key={cap.number}>
                  <a
                    href="#capabilities"
                    onClick={(e) => scrollToId(e, '#capabilities')}
                    className="font-sans text-[13px] text-muted hover:text-ivory transition-colors"
                  >
                    {cap.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Selected Work */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[13px] font-semibold text-ivory mb-4">
              Selected work
            </h3>
            <ul className="space-y-2.5">
              {WORK_LINKS.map((project) => (
                <li key={project.href}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-sans text-[13px] text-muted hover:text-ivory transition-colors"
                  >
                    <span>{project.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-70" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#work"
                  onClick={(e) => scrollToId(e, '#work')}
                  className="font-sans text-[13px] text-muted hover:text-ivory transition-colors"
                >
                  View all projects
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect & Legal */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[13px] font-semibold text-ivory mb-4">
              Connect &amp; legal
            </h3>
            <ul className="space-y-2.5">
              {BRAND.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-sans text-[13px] text-muted hover:text-ivory transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-70" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('privacy')}
                  className="font-sans text-[13px] text-muted hover:text-ivory transition-colors cursor-pointer"
                >
                  Privacy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('terms')}
                  className="font-sans text-[13px] text-muted hover:text-ivory transition-colors cursor-pointer"
                >
                  Terms
                </button>
              </li>
              <li>
                <a
                  href="#top"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1.5 font-sans text-[13px] text-secondary hover:text-ivory transition-colors pt-1"
                >
                  <span>Back to top</span>
                  <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Giant Interactive Outlined Domain Wordmark (X.com hover spotlight) */}
      <FooterWordmark text="AgenciGrow.in" onClick={scrollToTop} />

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
