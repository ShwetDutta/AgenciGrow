import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ExternalLink, Mail, X } from 'lucide-react';
import { BRAND } from '../data/site';
import { EDITORIAL_EASE } from './Reveal';

export const CALENDLY_URL = BRAND.calendlyUrl;
export const DIRECT_EMAIL = BRAND.email;

export const openBookingModal = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  }
};

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CalendlyModal: React.FC<CalendlyModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Schedule a discovery call with AgenciGrow"
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 dark-surface"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-canvas/90 backdrop-blur-sm cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-4xl bg-surface text-ivory border border-line rounded-[2px] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7 border-b border-line shrink-0">
              <div className="flex items-center gap-3.5">
                <span className="w-9 h-9 rounded-[2px] border border-line flex items-center justify-center text-ivory shrink-0">
                  <Calendar className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-[1.55rem] sm:text-[1.75rem] leading-none text-ivory">
                    Schedule a Discovery Call
                  </h3>
                  <p className="font-sans text-[12px] text-secondary mt-1">
                    30-minute introductory conversation with AgenciGrow
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-[2px] border border-line text-ivory hover:border-ivory/60 hover:bg-ivory/10 transition-colors cursor-pointer"
                aria-label="Close booking dialog"
              >
                <X className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
              </button>
            </div>

            {/* Embedded Calendly */}
            <div className="relative flex-1 min-h-[440px] sm:min-h-[560px] bg-canvas">
              <iframe
                src={`${BRAND.calendlyUrl}?hide_landing_page_details=1&hide_gdpr_banner=1&background_color=111111&text_color=f2f0ea&primary_color=f2f0ea`}
                title="Schedule a 30-minute call with AgenciGrow"
                className="w-full h-full border-0 min-h-[440px] sm:min-h-[560px]"
              />
            </div>

            {/* Footer */}
            <div className="px-5 py-3.5 sm:px-7 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-secondary shrink-0">
              <span>{BRAND.supportingLine}</span>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-1.5 text-ivory hover:text-secondary transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Prefer email? {BRAND.email}</span>
                <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CalendlyModal;
