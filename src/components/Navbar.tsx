import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { AGENCY_INFO } from '../data/content';
import { ArrowUpRight, Menu, X, Instagram } from 'lucide-react';

interface NavbarProps {
  onTalkClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onTalkClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Industries', href: '#industries' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (href === '#hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0D0F]/90 backdrop-blur-md border-b border-[#23272C] py-3.5 shadow-2xl'
          : 'bg-[#0B0D0F]/40 backdrop-blur-sm border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single element brand wordmark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9ED45] rounded transition-transform hover:opacity-90 shrink-0"
        >
          <Logo variant="full" size="md" />
        </a>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#B7B7B7]"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative py-1 transition-colors hover:text-[#F4F0E8] whitespace-nowrap shrink-0 group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B9ED45]"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#B9ED45] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + Instagram Channel + Mobile Toggle */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Instagram Direct Link */}
          <a
            href={AGENCY_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`Instagram (${AGENCY_INFO.instagramHandle})`}
            aria-label={`Official Instagram ${AGENCY_INFO.instagramHandle}`}
            className="hidden sm:inline-flex items-center justify-center p-2 text-[#B7B7B7] hover:text-[#B9ED45] hover:bg-[#14171A] border border-[#23272C] rounded transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              if (onTalkClick) {
                e.preventDefault();
                onTalkClick();
              } else {
                handleNavClick(e, '#contact');
              }
            }}
            className="group relative inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0B0D0F] bg-[#B9ED45] hover:bg-[#c9f665] transition-all duration-200 active:scale-[0.98] rounded-sm whitespace-nowrap shadow-[0_0_20px_rgba(185,237,69,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F0E8]"
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Accessible Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#F4F0E8] hover:text-[#B9ED45] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9ED45] rounded transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0B0D0F]/95 backdrop-blur-xl border-b border-[#23272C] px-6 py-8 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between pb-2 border-b border-[#23272C]/50">
              <div className="flex items-center gap-2">
                <Logo variant="monogram" size="sm" />
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B7B7B7]/70">
                  NAVIGATION
                </span>
              </div>
              <span className="text-[10px] text-[#B9ED45] font-mono font-bold tracking-wider">
                @vyroforbrands
              </span>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-lg font-bold tracking-tight text-[#F4F0E8] hover:text-[#B9ED45] transition-colors py-1 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#B7B7B7] font-mono">↗</span>
              </a>
            ))}

            <div className="pt-4 border-t border-[#23272C] flex flex-col gap-3">
              <div className="text-xs text-[#B7B7B7]">
                Positioning:{' '}
                <span className="text-[#B9ED45] font-semibold">Multi-Industry Creative Agency</span>
              </div>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="w-full text-center py-3 bg-[#B9ED45] text-[#0B0D0F] font-bold text-sm tracking-wider uppercase rounded-sm flex items-center justify-center gap-2"
              >
                <span>LET&apos;S TALK</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {/* Mobile Instagram Direct CTA */}
              <a
                href={AGENCY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 px-4 bg-[#14171A] hover:bg-[#23272C] border border-[#23272C] text-[#F4F0E8] hover:text-[#B9ED45] font-semibold text-xs tracking-wider uppercase rounded-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#B9ED45]" />
                <span>Instagram ({AGENCY_INFO.instagramHandle})</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B7B7B7]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
