import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, HeartHandshake, Lightbulb, ShieldCheck } from 'lucide-react';
import { EXPERTISE_AREAS, PROFESSOR_PROFILE } from '../data/portfolioData';
import { AnimatedSection, SectionHeader } from '../components/AnimatedSection';
import { PageTransition } from '../components/PageTransition';

const VALUES = [
  {
    icon: <Lightbulb className="w-5 h-5" />,
    title: 'Intellectual Curiosity',
    description:
      'Encouraging students to question assumptions and trace algorithms back to first principles.',
    color: '#079ED1',
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: 'Ethical Rigor',
    description:
      'Embedding fairness, transparency, and societal accountability into every computing system.',
    color: '#C72BA5',
  },
  {
    icon: <HeartHandshake className="w-5 h-5" />,
    title: 'Empathetic Mentorship',
    description:
      'Supporting diverse learners with structured guidance, constructive critique, and patience.',
    color: '#334B91',
  },
  {
    icon: <Compass className="w-5 h-5" />,
    title: 'Applied Impact',
    description:
      'Translating classroom concepts into meaningful engineering prototypes for real communities.',
    color: '#EF55B0',
  },
];

export const About: React.FC = () => {
  return (
    <PageTransition>
      {/* Editorial Header */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-24 bg-[#F8F7FC] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#00B5D9]/15 blur-[110px]"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <AnimatedSection className="lg:col-span-7">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C72BA5] mb-3">
                Biography & Academic Philosophy
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1438] leading-[1.08]">
                Educator, Researcher &{' '}
                <span className="spectrum-text-gradient">Academic Leader</span>
              </h1>
              <p className="mt-6 text-lg text-[#4B4468] leading-relaxed">
                {PROFESSOR_PROFILE.shortBio}
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-[#302064]/10">
                  <p className="text-xs text-[#5B5478]">Designation</p>
                  <p className="font-heading font-bold text-[#302064] mt-0.5">
                    {PROFESSOR_PROFILE.designation}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-[#302064]/10">
                  <p className="text-xs text-[#5B5478]">Department</p>
                  <p className="font-heading font-bold text-[#302064] mt-0.5">
                    Computer Engineering
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1 bg-white p-4 rounded-2xl border border-[#302064]/10">
                  <p className="text-xs text-[#5B5478]">Experience</p>
                  <p className="font-heading font-bold text-[#079ED1] mt-0.5">
                    {PROFESSOR_PROFILE.experience}
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.12} className="lg:col-span-5">
              <div className="relative rounded-3xl p-[2.5px] spectrum-gradient shadow-[0_24px_60px_rgba(48,32,100,0.16)]">
                <div className="rounded-[calc(1.5rem-2.5px)] overflow-hidden bg-white">
                  <img
                    src="/images/professor-portrait.jpg"
                    alt="Dr. Siddharth Malhotra"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Detailed Biography & Campus Context */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <AnimatedSection direction="left" className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-[#302064]/10">
                <img
                  src="/images/university-campus.jpg"
                  alt="Modern Institute of Technology, Pune campus"
                  className="w-full h-auto object-cover"
                />
                <div className="p-5 bg-[#302064] text-white">
                  <p className="text-xs uppercase tracking-widest text-[#00B5D9] font-semibold">
                    Institution
                  </p>
                  <p className="font-heading font-bold text-base mt-0.5">
                    {PROFESSOR_PROFILE.institution}
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="lg:col-span-7 order-1 lg:order-2">
              <SectionHeader
                number="01"
                eyebrow="Narrative"
                title="Fifteen Years of Shaping Computing Talent"
              />
              <div className="space-y-4 text-[#4B4468] text-base leading-relaxed -mt-6">
                <p>
                  Over the past decade and a half, Dr. Siddharth Malhotra has contributed to
                  undergraduate and postgraduate Computer Engineering education in Pune, focusing on
                  how foundational computer science concepts evolve alongside modern Artificial
                  Intelligence and Machine Learning.
                </p>
                <p>
                  Beyond lecturing, his work centers on designing laboratory-first curricula,
                  mentoring student capstone teams from ideation to reproducible prototypes, and
                  fostering a collaborative departmental culture where curiosity and academic
                  integrity thrive together.
                </p>
                <p>
                  His teaching approach blends mathematical clarity with hands-on systems
                  engineering—ensuring graduates understand not only how to train a model or write
                  an algorithm, but why it behaves the way it does under real-world constraints.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Personal Professional Values */}
      <section className="py-20 bg-[#F8F7FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="02"
            eyebrow="Guiding Principles"
            title="Academic Philosophy & Core Values"
            subtitle="Principles that anchor classroom instruction, research supervision, and institutional leadership."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val, idx) => (
              <AnimatedSection key={val.title} delay={idx * 0.07}>
                <div className="h-full bg-white rounded-2xl p-6 border border-[#302064]/10 shadow-sm hover:shadow-lg transition-shadow">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white mb-4"
                    style={{ backgroundColor: val.color }}
                  >
                    {val.icon}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#1A1438]">{val.title}</h3>
                  <p className="mt-2 text-sm text-[#4B4468] leading-relaxed">{val.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of Expertise Summary */}
      <section className="py-20 bg-[#302064] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="03"
            eyebrow="Focus Areas"
            title="Professional Interests & Specialization"
            dark
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 -mt-4">
            {EXPERTISE_AREAS.map((area) => (
              <div
                key={area.id}
                className="rounded-2xl p-6 bg-white/8 border border-white/12 backdrop-blur-md"
              >
                <h3 className="font-heading font-bold text-lg text-white">{area.title}</h3>
                <p className="text-xs text-[#00B5D9] font-semibold mt-1">{area.subtitle}</p>
                <p className="mt-2.5 text-sm text-white/75 leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/academic-journey"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm spectrum-gradient text-white shadow-lg"
            >
              <span>View Academic Journey</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20"
            >
              <span>Contact Dr. Malhotra</span>
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
