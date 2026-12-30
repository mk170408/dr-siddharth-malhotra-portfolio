import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Cpu,
  Database,
  Network,
  Code2,
  Sparkles,
  ChevronDown,
  Quote,
  Compass,
  FlaskConical,
} from 'lucide-react';
import {
  ACADEMIC_HIGHLIGHTS,
  EXPERTISE_AREAS,
  PROFESSOR_PROFILE,
  RESEARCH_PROJECTS,
} from '../data/portfolioData';
import { AnimatedCounter, AnimatedSection, SectionHeader } from '../components/AnimatedSection';
import { PageTransition } from '../components/PageTransition';

const EXPERTISE_ICONS: Record<string, React.ReactNode> = {
  ai: <Brain className="w-6 h-6" />,
  ml: <Cpu className="w-6 h-6" />,
  ds: <Database className="w-6 h-6" />,
  cn: <Network className="w-6 h-6" />,
  se: <Code2 className="w-6 h-6" />,
  et: <Sparkles className="w-6 h-6" />,
};

export const Home: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const featuredProjects = RESEARCH_PROJECTS.slice(0, 3);

  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-[#F8F7FC]">
        {/* Ambient Moving Gradient Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 w-[440px] h-[440px] rounded-full bg-[#00B5D9]/18 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 -right-24 w-[460px] h-[460px] rounded-full bg-[#EF55B0]/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full bg-[#334B91]/12 blur-[110px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#302064]/12 shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-[#00B5D9]" />
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#302064]">
                  PROFESSOR | EDUCATOR | RESEARCHER
                </span>
              </motion.div>

              <motion.h1
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="text-4xl sm:text-5xl lg:text-[3.65rem] font-bold leading-[1.08] text-[#1A1438]"
              >
                Shaping Minds.{' '}
                <span className="spectrum-text-gradient">Advancing Knowledge.</span>{' '}
                Inspiring Innovation.
              </motion.h1>

              <motion.div
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="pt-1"
              >
                <p className="font-heading text-xl sm:text-2xl font-bold text-[#302064]">
                  {PROFESSOR_PROFILE.name}
                </p>
                <p className="text-sm sm:text-base font-medium text-[#334B91] mt-0.5">
                  {PROFESSOR_PROFILE.designation}, {PROFESSOR_PROFILE.department} ·{' '}
                  {PROFESSOR_PROFILE.institution}
                </p>
              </motion.div>

              <motion.p
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="text-base sm:text-lg text-[#4B4468] leading-relaxed max-w-2xl"
              >
                With over 15 years in Computer Engineering higher education, Dr. Malhotra bridges
                foundational theory with applied Artificial Intelligence, Machine Learning, and
                human-centered mentorship.
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  to="/academic-journey"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-white spectrum-gradient shadow-[0_12px_28px_rgba(199,43,165,0.3)] hover:shadow-[0_16px_36px_rgba(7,158,209,0.4)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Compass className="w-4 h-4" />
                  <span>Explore My Journey</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/research"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-[#302064] bg-white border border-[#302064]/15 hover:border-[#079ED1] hover:text-[#079ED1] shadow-sm hover:-translate-y-0.5 transition-all duration-300"
                >
                  <FlaskConical className="w-4 h-4 text-[#C72BA5]" />
                  <span>View Research</span>
                </Link>
              </motion.div>
            </div>

            {/* Right Column — Portrait Composition */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <motion.div
                initial={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="relative w-full max-w-[400px]"
              >
                {/* Decorative gradient backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] spectrum-gradient opacity-25 blur-xl"
                />

                {/* Artistic Gradient Frame */}
                <div className="relative rounded-[2rem] p-[3px] spectrum-gradient shadow-[0_24px_60px_rgba(48,32,100,0.22)]">
                  <div className="relative rounded-[calc(2rem-3px)] overflow-hidden bg-[#302064] aspect-[3/4]">
                    <img
                      src="/images/professor-portrait.jpg"
                      alt="Dr. Siddharth Malhotra, Professor of Computer Engineering"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#302064]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#00B5D9] font-semibold">
                        Academic Spectrum
                      </p>
                      <p className="font-heading font-bold text-lg leading-snug mt-0.5">
                        15+ Years in Computer Engineering
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Academic Keyword Pills */}
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex items-center gap-2 absolute -left-8 top-10 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#00B5D9]/30 shadow-[0_12px_30px_rgba(7,158,209,0.16)]"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00B5D9]" />
                  <span className="font-heading text-xs font-bold text-[#302064]">
                    Artificial Intelligence
                  </span>
                </motion.div>

                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="hidden sm:flex items-center gap-2 absolute -right-6 top-1/2 px-4 py-2.5 rounded-2xl bg-[#302064] text-white border border-[#EF55B0]/40 shadow-[0_14px_32px_rgba(48,32,100,0.3)]"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF55B0]" />
                  <span className="font-heading text-xs font-bold">Machine Learning</span>
                </motion.div>

                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="hidden sm:flex items-center gap-2.5 absolute -left-5 bottom-16 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#C72BA5]/30 shadow-[0_12px_30px_rgba(199,43,165,0.18)]"
                >
                  <span className="font-heading text-sm font-bold spectrum-text-gradient">
                    2,000+
                  </span>
                  <span className="text-xs font-medium text-[#5B5478]">Students Mentored</span>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Scroll-down indicator */}
          <div className="mt-12 flex justify-center">
            <a
              href="#highlights"
              aria-label="Scroll to Academic Highlights"
              className="inline-flex flex-col items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#5B5478] hover:text-[#302064] transition-colors"
            >
              <span>Scroll</span>
              <ChevronDown className="w-4 h-4 animate-bounce text-[#C72BA5]" />
            </a>
          </div>
        </div>
      </section>

      {/* ACADEMIC HIGHLIGHTS (ANIMATED COUNTERS) */}
      <section id="highlights" className="py-16 bg-white border-y border-[#302064]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACADEMIC_HIGHLIGHTS.map((stat, idx) => {
              const accentTop =
                stat.accent === 'cyan'
                  ? 'from-[#00B5D9] to-[#079ED1]'
                  : stat.accent === 'magenta'
                  ? 'from-[#C72BA5] to-[#EF55B0]'
                  : stat.accent === 'indigo'
                  ? 'from-[#334B91] to-[#302064]'
                  : 'from-[#EF55B0] to-[#F48CB9]';

              return (
                <AnimatedSection key={stat.id} delay={idx * 0.08}>
                  <div className="relative h-full rounded-2xl bg-[#F8F7FC] p-6 border border-[#302064]/10 hover:border-[#079ED1]/35 transition-all duration-300 group overflow-hidden">
                    <div className={`h-1 w-14 rounded-full bg-gradient-to-r ${accentTop} mb-4`} />
                    <div className="font-heading text-4xl sm:text-5xl font-bold text-[#1A1438]">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <h3 className="mt-2 font-heading font-semibold text-base text-[#302064]">
                      {stat.label}
                    </h3>
                    <p className="mt-1 text-xs text-[#5B5478]">{stat.note}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION — ASYMMETRIC TWO-COLUMN */}
      <section className="py-20 lg:py-28 bg-[#F8F7FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <AnimatedSection direction="left" className="lg:col-span-6">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(48,32,100,0.14)] border border-[#302064]/10">
                  <img
                    src="/images/professor-office.jpg"
                    alt="Dr. Siddharth Malhotra reviewing research manuscripts in his office"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#302064] text-white p-5 rounded-2xl shadow-xl max-w-xs border border-white/10">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#00B5D9] font-semibold">
                    Academic Identity
                  </p>
                  <p className="mt-1 font-heading font-semibold text-sm">
                    Educator · Researcher · Mentor · Academic Leader
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="lg:col-span-6">
              <SectionHeader
                number="01"
                eyebrow="Academic Profile"
                title="Bridging Rigorous Theory with Human-Centered Innovation"
              />
              <div className="space-y-4 text-[#4B4468] text-base leading-relaxed -mt-6">
                <p>
                  At the Department of Computer Engineering, Modern Institute of Technology, Pune,
                  Dr. Siddharth Malhotra leads teaching and applied research that empower students
                  to think critically, build responsibly, and solve complex real-world problems.
                </p>
                <p>
                  His academic philosophy treats the classroom and research laboratory as a unified
                  spectrum—where foundational algorithms meet ethical AI deployment and hands-on
                  engineering craft.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-semibold text-sm bg-[#302064] text-white hover:bg-[#334B91] shadow-md transition-all"
                >
                  <span>Explore About</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* AREAS OF EXPERTISE */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="02"
            eyebrow="Core Domains"
            title="Areas of Academic & Research Expertise"
            subtitle="Interdisciplinary focus spanning foundational computer science, modern machine learning, and sustainable computing systems."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERTISE_AREAS.map((area, idx) => (
              <AnimatedSection key={area.id} delay={idx * 0.06}>
                <div className="group h-full rounded-2xl p-7 bg-[#F8F7FC] border border-[#302064]/10 hover:bg-white hover:border-[#C72BA5]/40 hover:shadow-[0_20px_48px_rgba(48,32,100,0.09)] transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-5 shadow-md transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: area.accent }}
                    >
                      {EXPERTISE_ICONS[area.id]}
                    </div>
                    <h3 className="font-heading font-bold text-xl text-[#1A1438]">
                      {area.title}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#334B91] mt-1">
                      {area.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-[#4B4468] leading-relaxed">
                      {area.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#302064]/10 flex flex-wrap gap-1.5">
                    {area.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#302064] border border-[#302064]/10"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED RESEARCH — EDITORIAL GRID */}
      <section className="py-20 lg:py-28 bg-[#F8F7FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeader
              number="03"
              eyebrow="Selected Initiatives"
              title="Featured Research & Innovation"
              subtitle="Illustrative research projects exploring interpretable AI, federated edge systems, and sustainable computing."
            />
            <Link
              to="/research"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C72BA5] hover:text-[#079ED1] transition-colors shrink-0 mb-12 md:mb-16"
            >
              <span>All Research Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Lead Editorial Card */}
            {featuredProjects[0] && (
              <AnimatedSection className="lg:col-span-7">
                <Link
                  to={`/research?project=${featuredProjects[0].id}`}
                  className="group block relative h-full min-h-[380px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(48,32,100,0.14)]"
                >
                  <img
                    src={featuredProjects[0].image}
                    alt={featuredProjects[0].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1438] via-[#302064]/55 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-7 sm:p-9 text-white">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#00B5D9] text-white mb-3">
                      {featuredProjects[0].category} · {featuredProjects[0].status}
                    </span>
                    <h3 className="font-heading font-bold text-2xl sm:text-3xl leading-snug">
                      {featuredProjects[0].title}
                    </h3>
                    <p className="mt-2.5 text-sm text-white/80 max-w-xl">
                      {featuredProjects[0].summary}
                    </p>
                  </div>
                </Link>
              </AnimatedSection>
            )}

            {/* Two Stacked Secondary Cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {featuredProjects.slice(1, 3).map((proj, i) => (
                <AnimatedSection key={proj.id} delay={(i + 1) * 0.1} className="flex-1">
                  <Link
                    to={`/research?project=${proj.id}`}
                    className="group flex flex-col justify-between h-full rounded-3xl bg-white p-6 sm:p-7 border border-[#302064]/10 hover:border-[#EF55B0]/50 shadow-[0_10px_30px_rgba(48,32,100,0.05)] hover:shadow-[0_18px_45px_rgba(48,32,100,0.12)] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#C72BA5]">
                          {proj.category}
                        </span>
                        <span className="text-xs font-medium text-[#5B5478]">{proj.year}</span>
                      </div>
                      <h3 className="font-heading font-bold text-xl text-[#1A1438] group-hover:text-[#334B91] transition-colors">
                        {proj.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4B4468] line-clamp-2">{proj.summary}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#302064]/10 flex items-center justify-between text-xs font-semibold text-[#079ED1]">
                      <span>Explore Project Details</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEACHING PHILOSOPHY — DEEP VIOLET CONTRAST SECTION */}
      <section className="relative py-24 lg:py-32 bg-[#302064] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full bg-[#EF55B0]/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#00B5D9]/20 blur-[120px]"
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="w-14 h-14 mx-auto rounded-2xl spectrum-gradient flex items-center justify-center mb-8 shadow-lg">
              <Quote className="w-6 h-6 text-white" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#00B5D9] mb-4">
              Teaching Philosophy
            </p>
            <blockquote className="font-editorial italic text-2xl sm:text-4xl lg:text-[2.65rem] leading-snug text-white">
              “{PROFESSOR_PROFILE.quote}”
            </blockquote>
            <p className="mt-6 text-sm font-medium text-[#F48CB9]">
              — {PROFESSOR_PROFILE.name}, {PROFESSOR_PROFILE.institution}
            </p>
            <div className="mt-9">
              <Link
                to="/teaching"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md transition-all"
              >
                <span>Explore Teaching & Mentorship</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative rounded-[2rem] p-8 sm:p-12 lg:p-16 overflow-hidden spectrum-gradient text-white shadow-[0_24px_60px_rgba(48,32,100,0.2)]">
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl">
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-white/85 mb-3">
                    Academic & Research Collaboration
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                    Let’s Connect, Collaborate and Create Opportunities.
                  </h2>
                  <p className="mt-3 text-base text-white/85 leading-relaxed">
                    Open to interdisciplinary research collaborations, invited lectures, academic
                    advisory panels, and student mentorship inquiries.
                  </p>
                </div>
                <div className="shrink-0">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-heading font-bold text-sm bg-white text-[#302064] hover:bg-[#F8F7FC] shadow-xl hover:-translate-y-0.5 transition-all"
                  >
                    <span>Get in Touch</span>
                    <ArrowRight className="w-4 h-4 text-[#C72BA5]" />
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
};
