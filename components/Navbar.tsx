import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/site';
import { EDITORIAL_EASE } from './Reveal';

interface NavbarProps {
  onOpenBooking: () => void;
}

const SCROLL_THRESHOLD = 16;

const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > SCROLL_THRESHOLD);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(totalHeight > 0 ? Math.min(1, y / totalHeight) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter,box-shadow] duration-[320ms] ease-editorial border-b ${
          scrolled
            ? 'bg-canvas/95 backdrop-blur-md border-line shadow-[0_2px_20px_rgba(0,0,0,0.35)]'
            : 'bg-transparent border-transparent shadow-none'
        }`}
      >
        {/* Reading progress rule — hidden at top */}
        <div
          className={`absolute bottom-0 left-0 h-px bg-ivory origin-left pointer-events-none transition-[transform,opacity] duration-200 ${
            scrolled ? 'opacity-90' : 'opacity-0'
          }`}
          style={{ width: '100%', transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />

        <div className="editorial-container h-[52px] md:h-[56px] lg:h-[60px] flex items-center justify-between gap-5">
          {/* Official Light Wordmark — hidden at top, fades in immediately on scroll */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`inline-flex items-center shrink-0 py-1 transition-[opacity,transform] duration-[280ms] ease-editorial ${
              scrolled
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 -translate-y-1 pointer-events-none'
            }`}
            aria-label="AgenciGrow home"
            aria-hidden={!scrolled}
            tabIndex={scrolled ? 0 : -1}
          >
            <img
              src={BRAND.logos.wordmarkForDark}
              alt="AgenciGrow"
              className="h-[17px] md:h-[19px] w-auto object-contain select-none"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="hairline-link text-[12.5px] font-normal text-ivory/80 hover:text-ivory py-0.5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center gap-1.5 bg-ivory text-canvas px-3.5 md:px-4 py-1.5 rounded-[2px] text-[11.5px] font-medium tracking-[0.015em] transition-colors duration-[180ms] ease-editorial hover:bg-secondary min-h-[32px] cursor-pointer"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="w-3 h-3 stroke-[1.75]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[2px] text-ivory transition-colors cursor-pointer ${
                scrolled
                  ? 'border border-line hover:border-ivory/50'
                  : 'border border-transparent hover:border-ivory/25'
              }`}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <Menu className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Dark Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[100] bg-canvas text-ivory flex flex-col justify-between"
          >
            <div className="editorial-container h-[52px] md:h-[56px] flex items-center justify-between border-b border-line">
              <img
                src={BRAND.logos.wordmarkForDark}
                alt="AgenciGrow"
                className="h-[17px] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-[2px] border border-line text-ivory hover:border-ivory/50 transition-colors cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation"
              className="editorial-container flex-1 flex flex-col justify-center py-8"
            >
              <div className="divide-y divide-line border-y border-line">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.05 + idx * 0.04,
                      ease: EDITORIAL_EASE,
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="flex items-baseline justify-between py-5 group"
                  >
                    <span className="font-serif text-[2.4rem] sm:text-[3rem] leading-none text-ivory group-hover:translate-x-1 transition-transform duration-[250ms] ease-editorial">
                      {link.label}
                    </span>
                    <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-muted">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </div>
            </nav>

            <div className="editorial-container pb-8 pt-4 border-t border-line flex flex-col gap-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="btn-primary w-full cursor-pointer"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
              <div className="flex items-center justify-between text-[12px] text-muted">
                <span>{BRAND.category}</span>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-ivory underline underline-offset-4"
                >
                  Email us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
