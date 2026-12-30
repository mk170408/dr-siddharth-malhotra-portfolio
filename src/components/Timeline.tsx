import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { ChevronDown, MapPin, Building2 } from 'lucide-react';
import type { TimelineEntry } from '../data/portfolioData';

interface TimelineProps {
  entries: TimelineEntry[];
}

const ACCENT_STYLES: Record<
  TimelineEntry['accent'],
  { dot: string; badge: string; border: string }
> = {
  cyan: {
    dot: 'bg-[#00B5D9] shadow-[0_0_0_5px_rgba(0,181,217,0.2)]',
    badge: 'bg-[#00B5D9]/12 text-[#079ED1] border-[#00B5D9]/30',
    border: 'hover:border-[#00B5D9]/50',
  },
  magenta: {
    dot: 'bg-[#C72BA5] shadow-[0_0_0_5px_rgba(199,43,165,0.2)]',
    badge: 'bg-[#C72BA5]/12 text-[#C72BA5] border-[#C72BA5]/30',
    border: 'hover:border-[#C72BA5]/50',
  },
  indigo: {
    dot: 'bg-[#334B91] shadow-[0_0_0_5px_rgba(51,75,145,0.2)]',
    badge: 'bg-[#334B91]/12 text-[#334B91] border-[#334B91]/30',
    border: 'hover:border-[#334B91]/50',
  },
  pink: {
    dot: 'bg-[#EF55B0] shadow-[0_0_0_5px_rgba(239,85,176,0.2)]',
    badge: 'bg-[#EF55B0]/12 text-[#C72BA5] border-[#EF55B0]/30',
    border: 'hover:border-[#EF55B0]/50',
  },
};

export const Timeline: React.FC<TimelineProps> = ({ entries }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [expandedId, setExpandedId] = useState<string | null>(entries[0]?.id ?? null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative py-4">
      {/* Background track line */}
      <div
        aria-hidden="true"
        className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#302064]/12 rounded-full"
      />
      {/* Animated gradient progress line */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleY, originY: 0 }}
          className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2.5px] -translate-x-1/2 spectrum-gradient rounded-full"
        />
      )}

      <div className="space-y-10 md:space-y-14">
        {entries.map((entry, idx) => {
          const isLeft = idx % 2 === 0;
          const accent = ACCENT_STYLES[entry.accent];
          const isExpanded = expandedId === entry.id;

          return (
            <motion.div
              key={entry.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className={`relative flex flex-col md:flex-row items-start ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Center / Left Node */}
              <div
                aria-hidden="true"
                className={`absolute left-5 md:left-1/2 top-6 -translate-x-1/2 w-4 h-4 rounded-full z-10 border-2 border-white ${accent.dot}`}
              />

              {/* Card Container */}
              <div
                className={`w-full md:w-[calc(50%-2.25rem)] pl-14 md:pl-0 ${
                  isLeft ? 'md:pr-4' : 'md:pl-4'
                }`}
              >
                <div
                  onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setExpandedId(isExpanded ? null : entry.id);
                    }
                  }}
                  aria-expanded={isExpanded}
                  className={`bg-white rounded-2xl p-6 border border-[#302064]/10 ${accent.border} shadow-[0_8px_28px_rgba(48,32,100,0.05)] hover:shadow-[0_16px_40px_rgba(48,32,100,0.1)] transition-all duration-300 cursor-pointer`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${accent.badge}`}
                    >
                      {entry.category}
                    </span>
                    <span className="font-heading font-bold text-xs tracking-wider uppercase text-[#302064] bg-[#F8F7FC] px-3 py-1 rounded-full">
                      {entry.period}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg sm:text-xl text-[#1A1438] leading-snug">
                    {entry.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#5B5478]">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#079ED1]" />
                      {entry.organization}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#EF55B0]" />
                      {entry.location}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-[#4B4468] leading-relaxed">{entry.description}</p>

                  {/* Interactive Expandable Highlights */}
                  <div className="mt-4 pt-3 border-t border-[#302064]/10 flex items-center justify-between text-xs font-semibold text-[#334B91]">
                    <span>
                      {isExpanded ? 'Hide key highlights' : 'View key highlights'}
                      {entry.isIllustrative ? ' · Illustrative entry' : ''}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-[#C72BA5]' : ''
                      }`}
                    />
                  </div>

                  {isExpanded && (
                    <motion.ul
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-3 space-y-2 text-xs sm:text-sm text-[#4B4468]"
                    >
                      {entry.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00B5D9] mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
