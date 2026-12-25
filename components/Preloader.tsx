import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CountUp from './CountUp';
import { EDITORIAL_EASE } from './Reveal';

const COUNT_DURATION = 1.25;
const HOLD_MS = 180;
const MAX_WAIT_MS = 3200;

const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [countDone, setCountDone] = useState(false);
  const [pageReady, setPageReady] = useState(false);

  // Track real page readiness (window load + webfonts) with a hard safety timeout
  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setPageReady(true);
      setCountDone(true);
      setVisible(false);
      return undefined;
    }

    let cancelled = false;
    const markReady = () => {
      if (!cancelled) setPageReady(true);
    };

    const loadPromise =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener('load', () => resolve(), { once: true });
          });

    const fontsPromise =
      'fonts' in document && document.fonts?.ready
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    Promise.all([loadPromise, fontsPromise]).then(markReady);

    const safety = window.setTimeout(markReady, MAX_WAIT_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
    };
  }, []);

  // Lock body scroll while preloader is visible
  useEffect(() => {
    if (!visible) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  // Exit once both count roll and page readiness complete
  useEffect(() => {
    if (!countDone || !pageReady || !visible) return undefined;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [countDone, pageReady, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black overflow-hidden select-none"
        >
          <motion.div
            animate={
              countDone
                ? { opacity: 1 }
                : { opacity: [1, 0.28, 1] }
            }
            transition={
              countDone
                ? { duration: 0.14 }
                : { duration: 0.48, repeat: Infinity, ease: 'easeInOut' }
            }
            className="flex items-center justify-center"
          >
            <CountUp
              from={1}
              to={100}
              mode="roll"
              easing="easeOut"
              format="standard"
              suffix="%"
              direction="up"
              duration={COUNT_DURATION}
              delay={0.05}
              trigger="load"
              onEnd={() => setCountDone(true)}
              className="font-sans font-semibold text-ivory tracking-[-0.04em] leading-none"
              style={{ fontSize: 'clamp(4.5rem, 14vw, 11rem)' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
