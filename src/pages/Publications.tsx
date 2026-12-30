import React, { useMemo, useState } from 'react';
import { Info, Search } from 'lucide-react';
import { PUBLICATIONS } from '../data/portfolioData';
import { SectionHeader } from '../components/AnimatedSection';
import { PageTransition } from '../components/PageTransition';
import { PublicationCard } from '../components/PublicationCard';

const PUBLICATION_CATEGORIES = [
  'All',
  'Research Papers',
  'Journal Publications',
  'Conference Papers',
  'Books and Chapters',
  'Other Academic Contributions',
] as const;

export const Publications: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredPublications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      const matchesCat =
        selectedCategory === 'All' || pub.category === selectedCategory;
      const matchesSearch =
        !query ||
        pub.title.toLowerCase().includes(query) ||
        pub.authors.toLowerCase().includes(query) ||
        pub.venue.toLowerCase().includes(query) ||
        pub.tags.some((t) => t.toLowerCase().includes(query));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <PageTransition>
      <section className="pt-32 pb-12 bg-[#F8F7FC] border-b border-[#302064]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="06"
            eyebrow="Scholarly Output"
            title="Publications & Academic Writing"
            subtitle="Illustrative sample records spanning journal articles, conference proceedings, teaching monographs, and curriculum whitepapers."
          />

          <div className="inline-flex items-start gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#EF55B0]/30 text-xs sm:text-sm text-[#4B4468] max-w-3xl -mt-6 mb-8">
            <Info className="w-4 h-4 text-[#C72BA5] shrink-0 mt-0.5" />
            <span>
              All entries below are clearly marked illustrative sample records with placeholder
              references—ready to be replaced with verified DOIs and archival links.
            </span>
          </div>

          {/* Search & Category Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {PUBLICATION_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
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

            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[#5B5478] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, venue, or tag..."
                aria-label="Search publications"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#302064]/15 text-sm text-[#1A1438] placeholder:text-[#5B5478]/70 focus:outline-none focus:border-[#079ED1] focus:ring-2 focus:ring-[#079ED1]/20"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F8F7FC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPublications.length > 0 ? (
            <div className="space-y-6">
              {filteredPublications.map((pub, idx) => (
                <PublicationCard key={pub.id} publication={pub} index={idx} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-[#302064]/10">
              <p className="font-heading font-semibold text-lg text-[#302064]">
                No matching publications found
              </p>
              <p className="text-sm text-[#5B5478] mt-1">
                Try clearing your search query or selecting another category.
              </p>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};
