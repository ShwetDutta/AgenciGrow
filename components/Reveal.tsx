import React from 'react';
import { motion } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 18,
  duration = 0.7,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface HairlineRuleProps {
  className?: string;
  dark?: boolean;
  delay?: number;
}

export const HairlineRule: React.FC<HairlineRuleProps> = ({
  className = '',
  dark = false,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.8, delay, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={`w-full h-px ${dark ? 'bg-line' : 'bg-line'} ${className}`}
      aria-hidden="true"
    />
  );
};
