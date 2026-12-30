import React from 'react';
import { GALLERY_ITEMS } from '../data/portfolioData';
import { SectionHeader } from '../components/AnimatedSection';
import { PageTransition } from '../components/PageTransition';
import { Gallery } from '../components/Gallery';

export const GalleryPage: React.FC = () => {
  return (
    <PageTransition>
      <section className="pt-32 pb-12 bg-[#F8F7FC] border-b border-[#302064]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="09"
            eyebrow="Visual Chronicle"
            title="Academic Gallery"
            subtitle="Moments from lectures, keynote addresses, laboratory collaborations, technical workshops, and student mentorship sessions. Click any photograph to open the full-screen lightbox."
          />
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F8F7FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Gallery items={GALLERY_ITEMS} />
        </div>
      </section>
    </PageTransition>
  );
};
