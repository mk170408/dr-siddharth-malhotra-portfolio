import React, { useState } from 'react';
import { Award, Info, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { AnimatedSection, SectionHeader } from '../components/AnimatedSection';
import { PageTransition } from '../components/PageTransition';

const ACHIEVEMENT_CATEGORIES = [
  'All',
  'Academic Recognition',
  'Awards and Honours',
  'Research Contributions',
  'Conference Participation',
  'Professional Development',
  'Institutional Contributions',
] as const;

export const Achievements: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filtered =
    selectedCategory === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === selectedCategory);

  return (
    <PageTransition>
      <section className="pt-32 pb-12 bg-[#F8F7FC] border-b border-[#302064]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                number="08"
                eyebrow="Honours & Service"
                title="Achievements & Recognition"
                subtitle="Illustrative milestones across teaching excellence, keynote speaking, research recognition, and institutional service."
              />
              <div className="inline-flex items-start gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#079ED1]/25 text-xs sm:text-sm text-[#4B4468] max-w-2xl -mt-6">
                <Info className="w-4 h-4 text-[#079ED1] shrink-0 mt-0.5" />
                <span>
                  All awards and recognitions below are editable illustrative sample entries ready
                  to be replaced with verified certificates and citations.
                </span>
              </div>
            </div>

            <AnimatedSection className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#302064]/10">
                <img
                  src="/images/academic-conference.jpg"
                  alt="Keynote address at international technology conference"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#302064]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <span className="text-[11px] uppercase tracking-widest text-[#00B5D9] font-semibold">
                    Keynote & Academic Service
                  </span>
                  <p className="font-heading font-bold text-base">
                    International & National Computing Forums
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-8">
            {ACHIEVEMENT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'spectrum-gradient text-white shadow-md'
                      : 'bg-white text-[#4B4468] border border-[#302064]/12 hover:border-[#EF55B0]/50 hover:text-[#302064]'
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <AnimatedSection key={item.id} delay={idx * 0.06}>
                <div className="h-full bg-white rounded-2xl p-7 border border-[#302064]/10 hover:border-[#C72BA5]/40 shadow-[0_8px_28px_rgba(48,32,100,0.05)] hover:shadow-[0_18px_42px_rgba(48,32,100,0.1)] transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl spectrum-gradient flex items-center justify-center text-white shadow-sm">
                        <Award className="w-5 h-5" />
                      </div>
                      <span className="font-heading font-bold text-sm px-3 py-1 rounded-full bg-[#302064] text-white">
                        {item.year}
                      </span>
                    </div>

                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#079ED1]">
                      {item.category}
                    </span>

                    <h3 className="mt-1.5 font-heading font-bold text-lg text-[#1A1438] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#C72BA5]">{item.issuer}</p>
                    <p className="mt-3 text-sm text-[#4B4468] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {item.isIllustrative && (
                    <div className="mt-5 pt-3 border-t border-[#302064]/10 flex items-center gap-1.5 text-[11px] text-[#5B5478]">
                      <Sparkles className="w-3.5 h-3.5 text-[#EF55B0]" />
                      <span>Illustrative sample entry</span>
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
