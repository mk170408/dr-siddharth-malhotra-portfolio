import React from 'react';
import { BookOpen, Compass, GraduationCap, Presentation, Users } from 'lucide-react';
import { COURSES, PROFESSOR_PROFILE } from '../data/portfolioData';
import { AnimatedSection, SectionHeader } from '../components/AnimatedSection';
import { PageTransition } from '../components/PageTransition';

const METHODOLOGY_STEPS = [
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: 'First-Principles Intuition',
    description:
      'Every topic begins with the core problem motivation before introducing formal mathematical notation.',
    accent: '#079ED1',
  },
  {
    icon: <Presentation className="w-5 h-5" />,
    title: 'Interactive Coding Studios',
    description:
      'Live experiments and notebook walkthroughs transform abstract algorithms into tangible behaviour.',
    accent: '#C72BA5',
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: 'Peer Critique & Seminars',
    description:
      'Structured group discussions cultivate technical communication and collaborative problem solving.',
    accent: '#334B91',
  },
];

export const Teaching: React.FC = () => {
  return (
    <PageTransition>
      {/* Hero with Classroom Lecture Photo */}
      <section className="pt-32 pb-16 bg-[#F8F7FC] border-b border-[#302064]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <AnimatedSection className="lg:col-span-6">
              <SectionHeader
                number="07"
                eyebrow="Pedagogy & Mentorship"
                title="Teaching Philosophy & Academic Approach"
                subtitle={`“${PROFESSOR_PROFILE.quote}”`}
              />
              <p className="text-base text-[#4B4468] leading-relaxed -mt-6">
                Teaching at Modern Institute of Technology, Pune centers on cultivating independent
                engineering judgment—blending conceptual clarity, hands-on experimentation, and
                thoughtful mentorship.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.12} className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(48,32,100,0.16)] border border-[#302064]/10">
                <img
                  src="/images/classroom-lecture.jpg"
                  alt="Dr. Siddharth Malhotra lecturing in a Computer Engineering classroom"
                  className="w-full h-auto object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Subjects & Courses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="01"
            eyebrow="Curriculum"
            title="Subjects & Courses Taught"
            subtitle="Illustrative undergraduate, postgraduate, and doctoral seminar courses."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COURSES.map((course, idx) => (
              <AnimatedSection key={course.id} delay={idx * 0.07}>
                <div className="h-full rounded-2xl p-7 bg-[#F8F7FC] border border-[#302064]/10 hover:border-[#079ED1]/40 hover:bg-white hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#302064] text-white">
                        {course.code}
                      </span>
                      <span className="text-xs font-semibold text-[#C72BA5]">
                        {course.level} · {course.semester}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-xl text-[#1A1438]">
                      {course.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4B4468] leading-relaxed">
                      {course.description}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#334B91]">
                      <strong>Pedagogy:</strong> {course.pedagogy}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#302064]/10 flex flex-wrap gap-1.5">
                    {course.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-white text-[#302064] border border-[#302064]/10"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-20 bg-[#F8F7FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="02"
            eyebrow="Classroom Craft"
            title="Teaching Methodology"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-4">
            {METHODOLOGY_STEPS.map((step, idx) => (
              <AnimatedSection key={step.title} delay={idx * 0.08}>
                <div className="bg-white rounded-2xl p-7 border border-[#302064]/10 h-full shadow-sm">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white mb-4"
                    style={{ backgroundColor: step.accent }}
                  >
                    {step.icon}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#1A1438]">{step.title}</h3>
                  <p className="mt-2 text-sm text-[#4B4468] leading-relaxed">{step.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Beyond the Classroom */}
      <section className="py-20 lg:py-28 bg-[#302064] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="03"
            eyebrow="Mentorship & Growth"
            title="Beyond the Classroom"
            subtitle="Academic mentoring, final-year project guidance, workshops, and holistic student development."
            dark
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 -mt-4">
            <AnimatedSection>
              <div className="rounded-3xl overflow-hidden bg-white/8 border border-white/12">
                <img
                  src="/images/student-mentoring.jpg"
                  alt="Student mentorship session in the innovation hub"
                  className="w-full h-64 object-cover"
                />
                <div className="p-7">
                  <div className="flex items-center gap-2 text-[#00B5D9] text-xs font-semibold uppercase tracking-widest mb-2">
                    <GraduationCap className="w-4 h-4" />
                    <span>Student Mentorship & Project Guidance</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl">
                    Guiding 2,000+ Learners Across Cohorts (Illustrative)
                  </h3>
                  <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                    Weekly open office hours, capstone architecture reviews, and career-readiness
                    conversations helping students bridge academic fundamentals with industry and
                    research aspirations.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="rounded-3xl overflow-hidden bg-white/8 border border-white/12">
                <img
                  src="/images/workshop-seminar.jpg"
                  alt="Technical workshop and seminar with students"
                  className="w-full h-64 object-cover"
                />
                <div className="p-7">
                  <div className="flex items-center gap-2 text-[#EF55B0] text-xs font-semibold uppercase tracking-widest mb-2">
                    <Compass className="w-4 h-4" />
                    <span>Workshops, Seminars & Hackathons</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl">
                    20+ Hands-On Technical Workshops (Illustrative)
                  </h3>
                  <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                    Organizing intensive bootcamps on Deep Learning, Responsible AI, and Cloud-Native
                    Engineering—equipping both students and peer faculty with practical tooling.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
