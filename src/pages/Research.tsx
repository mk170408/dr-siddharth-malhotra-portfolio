import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, FlaskConical, Users, X } from 'lucide-react';
import { RESEARCH_PROJECTS, type ResearchProject } from '../data/portfolioData';
import { AnimatedSection, SectionHeader } from '../components/AnimatedSection';
import { PageTransition } from '../components/PageTransition';
import { ProjectCard } from '../components/ProjectCard';

const CATEGORIES = [
  'All',
  'Artificial Intelligence',
  'Machine Learning',
  'Data Science',
  'Systems & Networks',
  'Emerging Technologies',
] as const;

export const Research: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ResearchProject | null>(null);

  useEffect(() => {
    const projectId = searchParams.get('project');
    if (projectId) {
      const found = RESEARCH_PROJECTS.find((p) => p.id === projectId);
      if (found) setActiveProject(found);
    }
  }, [searchParams]);

  const handleCloseModal = () => {
    setActiveProject(null);
    if (searchParams.has('project')) {
      searchParams.delete('project');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const filteredProjects =
    selectedCategory === 'All'
      ? RESEARCH_PROJECTS
      : RESEARCH_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <PageTransition>
      {/* Header & Lab Showcase */}
      <section className="pt-32 pb-16 bg-[#F8F7FC] border-b border-[#302064]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                number="05"
                eyebrow="Research & Innovation"
                title="Investigating Intelligent, Resilient & Ethical Systems"
                subtitle="Selected illustrative research projects spanning explainable clinical AI, federated edge computing, spatio-temporal data science, and sustainable architectures."
              />
            </div>
            <AnimatedSection className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-[#302064]/10">
                <img
                  src="/images/research-lab.jpg"
                  alt="AI and High Performance Computing Research Laboratory"
                  className="w-full h-64 object-cover"
                />
              </div>
            </AnimatedSection>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'spectrum-gradient text-white shadow-md'
                      : 'bg-white text-[#4B4468] border border-[#302064]/12 hover:border-[#079ED1]/50 hover:text-[#302064]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="py-16 lg:py-24 bg-[#F8F7FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={(p) => setActiveProject(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Collaborations Banner */}
      <section className="py-16 bg-[#302064] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <FlaskConical className="w-7 h-7 text-[#00B5D9]" />
            <h3 className="font-heading font-bold text-xl">Ongoing Research</h3>
            <p className="text-sm text-white/75 leading-relaxed">
              Active investigations into low-footprint explainable models and energy-aware neural
              architecture search.
            </p>
          </div>
          <div className="space-y-2">
            <Users className="w-7 h-7 text-[#EF55B0]" />
            <h3 className="font-heading font-bold text-xl">Research Collaborations</h3>
            <p className="text-sm text-white/75 leading-relaxed">
              Cross-disciplinary mentoring with undergraduate honours cohorts, postgraduate scholars,
              and regional academic partners.
            </p>
          </div>
          <div className="space-y-2">
            <CheckCircle2 className="w-7 h-7 text-[#F48CB9]" />
            <h3 className="font-heading font-bold text-xl">Open Reproducibility</h3>
            <p className="text-sm text-white/75 leading-relaxed">
              Commitment to clean documentation, reproducible evaluation scripts, and educational
              benchmarks.
            </p>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 z-50 bg-[#140D2E]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#302064]/15 my-auto"
            >
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#302064] flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-56 sm:h-64 relative overflow-hidden">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1438] via-[#302064]/40 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#00B5D9] mb-2">
                    {activeProject.category} · {activeProject.status} ({activeProject.year})
                  </span>
                  <h2 className="font-heading font-bold text-2xl sm:text-3xl leading-snug">
                    {activeProject.title}
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5 max-h-[60vh] overflow-y-auto">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#C72BA5] mb-1.5">
                    Overview
                  </h3>
                  <p className="text-sm sm:text-base text-[#4B4468] leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#079ED1] mb-1.5">
                    Methodology
                  </h3>
                  <p className="text-sm sm:text-base text-[#4B4468] leading-relaxed">
                    {activeProject.methodology}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#334B91] mb-2">
                    Key Outcomes
                  </h3>
                  <ul className="space-y-2">
                    {activeProject.outcomes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#4B4468]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00B5D9] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#302064]/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#F8F7FC] text-[#302064] border border-[#302064]/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-[#5B5478]">
                    {activeProject.collaborators}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};
