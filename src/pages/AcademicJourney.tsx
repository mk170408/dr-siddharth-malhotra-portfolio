import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/portfolioData';
import { SectionHeader } from '../components/AnimatedSection';
import { PageTransition } from '../components/PageTransition';
import { Timeline } from '../components/Timeline';

const TIMELINE_CATEGORIES = [
  'All',
  'Academic Leadership',
  'Teaching Experience',
  'Professional Experience',
  'Academic Qualifications',
  'Educational Background',
  'Professional Development',
] as const;

export const AcademicJourney: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredEntries =
    selectedCategory === 'All'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((item) => item.category === selectedCategory);

  return (
    <PageTransition>
      <section className="pt-32 pb-12 bg-[#F8F7FC] border-b border-[#302064]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="04"
            eyebrow="Chronology & Milestones"
            title="Academic Journey"
            subtitle="A structured progression across academic qualifications, teaching appointments, leadership roles, and continuous faculty development."
          />

          <div className="inline-flex items-start gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#079ED1]/25 text-xs sm:text-sm text-[#4B4468] max-w-3xl -mt-6 mb-8">
            <Info className="w-4 h-4 text-[#079ED1] shrink-0 mt-0.5" />
            <span>
              Entries below include illustrative sample milestones designed to be easily updated
              with verified institutional records and dates. Click any timeline card to expand its
              highlights.
            </span>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {TIMELINE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'spectrum-gradient text-white shadow-md'
                      : 'bg-white text-[#4B4468] border border-[#302064]/12 hover:border-[#C72BA5]/40 hover:text-[#302064]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F8F7FC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Timeline entries={filteredEntries} />
        </div>
      </section>
    </PageTransition>
  );
};
