import React from 'react';
import { HairlineRule, Reveal } from './Reveal';

interface SectionHeaderProps {
  index: string;
  label: string;
  meta?: string;
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  label,
  meta,
  className = 'mb-10 md:mb-12',
}) => {
  return (
    <div className={className}>
      <Reveal>
        <div className="flex items-center justify-between gap-4 mb-4">
          <span className="eyebrow text-ivory">
            {index} / {label}
          </span>
          {meta && (
            <span className="eyebrow hidden sm:inline text-muted">
              {meta}
            </span>
          )}
        </div>
      </Reveal>
      <HairlineRule />
    </div>
  );
};

export default SectionHeader;
