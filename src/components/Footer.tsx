import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, BookOpen, ExternalLink } from 'lucide-react';
import { PROFESSOR_PROFILE } from '../data/portfolioData';
import { NAV_LINKS } from './Navbar';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#302064] text-white overflow-hidden">
      {/* Subtle ambient spectrum accent bar */}
      <div className="h-1 w-full spectrum-gradient" />

      {/* Soft ambient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#EF55B0]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#00B5D9]/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Identity */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl spectrum-gradient p-[1.5px]">
                <div className="w-full h-full rounded-[10.5px] bg-[#1E1344] flex items-center justify-center">
                  <span className="font-heading font-bold text-base tracking-wider text-white">
                    {PROFESSOR_PROFILE.initials}
                  </span>
                </div>
              </div>
              <div>
                <p className="font-heading font-bold text-lg text-white leading-tight">
                  {PROFESSOR_PROFILE.name}
                </p>
                <p className="text-xs text-[#F48CB9] font-medium tracking-wide">
                  {PROFESSOR_PROFILE.designation} · {PROFESSOR_PROFILE.department}
                </p>
              </div>
            </Link>

            <p className="text-sm text-white/75 leading-relaxed max-w-md">
              {PROFESSOR_PROFILE.shortBio}
            </p>

            <p className="font-editorial italic text-sm text-[#00B5D9]">
              "{PROFESSOR_PROFILE.designLanguage}"
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={PROFESSOR_PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#079ED1] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <Link
                to="/publications"
                aria-label="Academic Publications"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#EF55B0] flex items-center justify-center transition-colors"
              >
                <BookOpen className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                aria-label="Contact Dr. Siddharth Malhotra"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#C72BA5] flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-heading font-semibold text-sm uppercase tracking-[0.18em] text-[#00B5D9] mb-4">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/75 hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-heading font-semibold text-sm uppercase tracking-[0.18em] text-[#F48CB9] mb-4">
              Academic Office
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#00B5D9] shrink-0 mt-1" />
                <span>{PROFESSOR_PROFILE.contact.office}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#EF55B0] shrink-0" />
                <a
                  href={`mailto:${PROFESSOR_PROFILE.contact.email}`}
                  className="hover:text-white underline decoration-white/20 underline-offset-4"
                >
                  {PROFESSOR_PROFILE.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#00B5D9] shrink-0" />
                <span>{PROFESSOR_PROFILE.contact.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Exact Required Credit */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>
            © {currentYear} {PROFESSOR_PROFILE.name}. All rights reserved. Illustrative academic portfolio.
          </p>

          <p className="text-center md:text-right">
            Designed by{' '}
            <a
              href="https://dypcoeiincubationcentre.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#00B5D9] underline decoration-[#EF55B0]/60 hover:decoration-[#00B5D9] underline-offset-4 transition-colors"
            >
              <span>Incubation Centre, DYP College of Engineering and Innovation</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
