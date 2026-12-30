import React, { useState } from 'react';
import {
  AlertCircle,
  Clock,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFESSOR_PROFILE } from '../data/portfolioData';
import { AnimatedSection, SectionHeader } from '../components/AnimatedSection';
import { PageTransition } from '../components/PageTransition';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [previewPayload, setPreviewPayload] = useState<FormState | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 4) {
      next.subject = 'Please enter a concise subject (at least 4 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = 'Please enter a message of at least 15 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setPreviewPayload(null);

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // No live email backend is configured in this static frontend build.
    // Instead of displaying a false "sent" success message, present a clear local preview
    // and direct mailto integration option.
    setPreviewPayload({ ...form });
  };

  const mailtoHref = previewPayload
    ? `mailto:${PROFESSOR_PROFILE.contact.email}?subject=${encodeURIComponent(
        previewPayload.subject
      )}&body=${encodeURIComponent(
        `From: ${previewPayload.fullName} (${previewPayload.email})\n\n${previewPayload.message}`
      )}`
    : undefined;

  return (
    <PageTransition>
      <section className="pt-32 pb-12 bg-[#F8F7FC] border-b border-[#302064]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            number="10"
            eyebrow="Connect & Collaborate"
            title="Academic Inquiries & Contact"
            subtitle="Reach out for research collaborations, invited talks, academic advising, or curriculum consultations at Modern Institute of Technology, Pune."
          />
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F8F7FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Gradient Contact Panel */}
            <AnimatedSection className="lg:col-span-5">
              <div className="relative rounded-3xl p-8 sm:p-10 text-white overflow-hidden spectrum-gradient shadow-[0_24px_60px_rgba(48,32,100,0.22)]">
                <h2 className="font-heading font-bold text-2xl sm:text-3xl">
                  Academic Office Details
                </h2>
                <p className="mt-2.5 text-sm text-white/85 leading-relaxed">
                  Contact details below include editable placeholders ready for institutional
                  deployment.
                </p>

                <div className="mt-8 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/75 font-semibold">
                        Email (Placeholder)
                      </p>
                      <a
                        href={`mailto:${PROFESSOR_PROFILE.contact.email}`}
                        className="font-medium hover:underline break-all"
                      >
                        {PROFESSOR_PROFILE.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/75 font-semibold">
                        Phone
                      </p>
                      <p className="font-medium">{PROFESSOR_PROFILE.contact.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/75 font-semibold">
                        Institution Address
                      </p>
                      <p className="font-medium leading-relaxed">
                        {PROFESSOR_PROFILE.contact.office}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/75 font-semibold">
                        Student Office Hours
                      </p>
                      <p className="font-medium">{PROFESSOR_PROFILE.contact.officeHours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-white/75 font-semibold">
                        LinkedIn (Placeholder)
                      </p>
                      <a
                        href={PROFESSOR_PROFILE.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white"
                      >
                        View LinkedIn Profile
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection delay={0.1} className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#302064]/10 shadow-[0_12px_40px_rgba(48,32,100,0.06)]">
                <h2 className="font-heading font-bold text-2xl text-[#1A1438]">
                  Send a Message
                </h2>
                <p className="mt-1.5 text-sm text-[#5B5478]">
                  All fields are validated before submission.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#302064] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Ananya Deshmukh"
                        className={`w-full px-4 py-3 rounded-xl bg-[#F8F7FC] border text-sm text-[#1A1438] focus:outline-none focus:bg-white transition-colors ${
                          errors.fullName
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#302064]/15 focus:border-[#079ED1]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#302064] mb-2"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@institution.edu"
                        className={`w-full px-4 py-3 rounded-xl bg-[#F8F7FC] border text-sm text-[#1A1438] focus:outline-none focus:bg-white transition-colors ${
                          errors.email
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#302064]/15 focus:border-[#079ED1]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#302064] mb-2"
                    >
                      Subject *
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Research collaboration, keynote invitation, or mentorship"
                      className={`w-full px-4 py-3 rounded-xl bg-[#F8F7FC] border text-sm text-[#1A1438] focus:outline-none focus:bg-white transition-colors ${
                        errors.subject
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#302064]/15 focus:border-[#079ED1]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#302064] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share details of your academic inquiry or collaboration proposal..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#F8F7FC] border text-sm text-[#1A1438] focus:outline-none focus:bg-white transition-colors resize-y ${
                        errors.message
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#302064]/15 focus:border-[#079ED1]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                      {submitError}
                    </div>
                  )}

                  {previewPayload && (
                    <div className="p-5 rounded-2xl bg-[#F8F7FC] border border-[#079ED1]/35 space-y-3">
                      <div className="flex items-start gap-2.5 text-sm font-semibold text-[#302064]">
                        <Info className="w-5 h-5 text-[#079ED1] shrink-0 mt-0.5" />
                        <span>
                          Validation Passed — Local Preview Mode (No Email Backend Configured)
                        </span>
                      </div>
                      <p className="text-xs text-[#4B4468] leading-relaxed">
                        This static portfolio has not been connected to an email delivery endpoint
                        yet, so no message was transmitted over the network. You can open this
                        draft directly in your email client or connect an endpoint (such as
                        Formspree or a custom API) in <code className="text-[#C72BA5]">Contact.tsx</code>.
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {mailtoHref && (
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#302064] text-white hover:bg-[#334B91] transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Open in Email Client</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewPayload(null);
                            setForm({ fullName: '', email: '', subject: '', message: '' });
                          }}
                          className="text-xs font-semibold text-[#5B5478] hover:text-[#302064] cursor-pointer"
                        >
                          Clear Form
                        </button>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-heading font-semibold text-sm text-white spectrum-gradient shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Validate & Preview Message</span>
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
