import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { ResearchProject } from '../data/portfolioData';

interface ProjectCardProps {
  project: ResearchProject;
  onSelect: (project: ResearchProject) => void;
  index?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, index = 0 }) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group relative bg-white rounded-2xl overflow-hidden border border-[#302064]/10 shadow-[0_10px_30px_rgba(48,32,100,0.05)] hover:shadow-[0_22px_50px_rgba(48,32,100,0.12)] transition-all duration-300 flex flex-col"
    >
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden bg-[#302064]/5">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#302064]/75 via-[#302064]/15 to-transparent" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/90 text-[#302064] backdrop-blur-md">
            {project.category}
          </span>
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md ${
              project.status === 'Ongoing'
                ? 'bg-[#00B5D9]/90 text-white'
                : project.status === 'Collaborative'
                ? 'bg-[#EF55B0]/90 text-white'
                : 'bg-[#302064]/85 text-white'
            }`}
          >
            {project.status}
          </span>
        </div>

        <div className="absolute bottom-3 left-4 text-xs font-medium text-white/90">
          {project.year}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <h3 className="font-heading font-bold text-xl text-[#1A1438] group-hover:text-[#334B91] transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm text-[#5B5478] leading-relaxed">{project.summary}</p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-[#F8F7FC] text-[#302064] border border-[#302064]/10"
              >
                <Layers className="w-3 h-3 text-[#079ED1]" />
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-3 border-t border-[#302064]/10 flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#5B5478]">
              {project.isIllustrative ? 'Illustrative Project' : 'Active Research'}
            </span>
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C72BA5] hover:text-[#079ED1] transition-colors cursor-pointer"
            >
              <span>View Details</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
