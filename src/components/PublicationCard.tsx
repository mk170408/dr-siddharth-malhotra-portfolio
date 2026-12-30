import React from 'react';
import { motion } from 'framer-motion';
import { BookMarked, Calendar, FileText, Info } from 'lucide-react';
import type { Publication } from '../data/portfolioData';

interface PublicationCardProps {
  publication: Publication;
  index?: number;
}

export const PublicationCard: React.FC<PublicationCardProps> = ({ publication, index = 0 }) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative bg-white rounded-2xl p-6 sm:p-7 border border-[#302064]/10 hover:border-[#079ED1]/40 shadow-[0_6px_24px_rgba(48,32,100,0.04)] hover:shadow-[0_16px_40px_rgba(48,32,100,0.1)] transition-all duration-300"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F8F7FC] text-[#334B91] border border-[#334B91]/15">
          <BookMarked className="w-3.5 h-3.5 text-[#C72BA5]" />
          {publication.category}
        </span>

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#302064] text-white">
          <Calendar className="w-3.5 h-3.5 text-[#00B5D9]" />
          {publication.year}
        </span>
      </div>

      <h3 className="font-heading font-bold text-lg sm:text-xl text-[#1A1438] group-hover:text-[#302064] leading-snug">
        {publication.title}
      </h3>

      <p className="mt-2 text-sm font-medium text-[#334B91]">{publication.authors}</p>

      <p className="mt-1 text-xs sm:text-sm font-editorial italic text-[#5B5478]">
        {publication.venue}
      </p>

      <p className="mt-3.5 text-sm text-[#4B4468] leading-relaxed">{publication.description}</p>

      <div className="mt-5 pt-4 border-t border-[#302064]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {publication.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#00B5D9]/10 text-[#079ED1]"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs text-[#5B5478] bg-[#F8F7FC] px-3 py-1.5 rounded-lg border border-[#302064]/10">
          {publication.isIllustrative ? (
            <Info className="w-3.5 h-3.5 text-[#EF55B0] shrink-0" />
          ) : (
            <FileText className="w-3.5 h-3.5 text-[#079ED1] shrink-0" />
          )}
          <span>{publication.referenceNote}</span>
        </div>
      </div>
    </motion.article>
  );
};
