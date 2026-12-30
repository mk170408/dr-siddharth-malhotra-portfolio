import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PROFESSOR_PROFILE } from '../data/portfolioData';

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Academic Journey', path: '/academic-journey' },
  { label: 'Research', path: '/research' },
  { label: 'Publications', path: '/publications' },
  { label: 'Teaching', path: '/teaching' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav border-b border-[#302064]/10 shadow-[0_8px_32px_rgba(48,32,100,0.08)] py-2.5'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Creative SM Logo */}
        <Link
          to="/"
          className="group flex items-center gap-3 shrink-0 focus:outline-none"
          aria-label="Dr. Siddharth Malhotra — Home"
        >
          <div className="relative w-10 h-10 rounded-xl spectrum-gradient p-[1.5px] shadow-md transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full rounded-[10.5px] bg-[#302064] flex items-center justify-center">
              <span className="font-heading font-bold text-sm tracking-wider text-white">
                {PROFESSOR_PROFILE.initials}
              </span>
            </div>
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-heading font-semibold text-sm leading-tight text-[#1A1438]">
              {PROFESSOR_PROFILE.name}
            </span>
            <span className="text-[11px] font-medium tracking-wide text-[#5B5478]">
              Computer Engineering · Pune
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-2 text-[13px] font-medium rounded-lg transition-colors duration-200 whitespace-nowrap ${
                  active
                    ? 'text-[#302064] font-semibold'
                    : 'text-[#4B4468] hover:text-[#302064]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-2.5 right-2.5 -bottom-0.5 h-[2.5px] rounded-full spectrum-gradient"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/90 border border-[#302064]/15 text-[#302064] shadow-sm hover:border-[#C72BA5]/40 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="xl:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-[#302064]/10 shadow-xl"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 sm:grid-cols-2 gap-1.5"
            >
              {NAV_LINKS.map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? 'spectrum-gradient text-white shadow-md'
                        : 'text-[#302064] hover:bg-[#F8F7FC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
