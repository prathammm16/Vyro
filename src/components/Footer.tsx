import React from 'react';
import { Logo } from './Logo';
import { AGENCY_INFO } from '../data/content';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0D0F] text-[#F4F0E8] border-t border-[#23272C] pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Tier: Brand & Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#23272C]">
          {/* Brand Info (md: 6 cols) */}
          <div className="md:col-span-6 space-y-5">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9ED45] rounded"
            >
              <Logo variant="full" size="lg" />
            </a>

            <p className="text-sm md:text-base text-[#F4F0E8]/75 max-w-md leading-relaxed font-normal">
              VYRO is a creative and social media agency helping businesses build their digital presence
              through strategic content, visual design, short-form video, and purposeful brand storytelling
              across diverse industries.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B7B7B7]">
              <span>POSITIONING:</span>
              <span className="text-[#B9ED45]">ONE CREATIVE AGENCY. MULTIPLE INDUSTRIES.</span>
            </div>
          </div>

          {/* Quick Links (md: 3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#B9ED45]">
              NAVIGATION
            </div>
            <ul className="space-y-2.5 text-sm text-[#B7B7B7]">
              <li>
                <a
                  href="#industries"
                  onClick={(e) => scrollTo(e, 'industries')}
                  className="hover:text-[#F4F0E8] transition-colors inline-block"
                >
                  Industries We Serve
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => scrollTo(e, 'services')}
                  className="hover:text-[#F4F0E8] transition-colors inline-block"
                >
                  Agency Services
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  onClick={(e) => scrollTo(e, 'work')}
                  className="hover:text-[#F4F0E8] transition-colors inline-block"
                >
                  Selected Work
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => scrollTo(e, 'about')}
                  className="hover:text-[#F4F0E8] transition-colors inline-block"
                >
                  How We Work
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => scrollTo(e, 'contact')}
                  className="hover:text-[#F4F0E8] transition-colors inline-block"
                >
                  Contact & Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels (md: 3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#B9ED45]">
              DIRECT CHANNELS
            </div>
            <ul className="space-y-2.5 text-sm text-[#B7B7B7]">
              <li>
                <a
                  href={AGENCY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B9ED45] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Instagram ({AGENCY_INFO.instagramHandle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_INFO.emailUrl}
                  className="hover:text-[#B9ED45] transition-colors inline-flex items-center gap-1.5 break-all"
                >
                  <span>{AGENCY_INFO.email}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li className="pt-1">
                <span className="text-xs text-[#B7B7B7] block">
                  WhatsApp: <span className="font-mono text-[#F4F0E8]">{AGENCY_INFO.whatsappNumber}</span>
                </span>
                <span className="text-[10px] text-[#B7B7B7]/70 block">
                  (Provisional · pending verification)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Tier: Closing Statement */}
        <div className="py-12 border-b border-[#23272C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#F4F0E8] tracking-tight uppercase">
            {AGENCY_INFO.closingLine}
          </div>

          <a
            href="#contact"
            onClick={(e) => scrollTo(e, 'contact')}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0B0D0F] bg-[#B9ED45] hover:bg-[#c9f665] transition-all rounded-sm cursor-pointer"
          >
            <span>START A CONVERSATION</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Bottom Tier: Copyright & Disclaimers */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#B7B7B7]">
          <div className="flex items-center gap-2.5">
            <img
              src="/Vyro Logo (2).png"
              alt="VYRO"
              className="w-4 h-4 object-contain"
            />
            <span>
              &copy; {new Date().getFullYear()} {AGENCY_INFO.name} — {AGENCY_INFO.descriptor}. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span>Multi-Industry Agency</span>
            <span>&middot;</span>
            <span>Tailored Strategies</span>
            <span>&middot;</span>
            <span className="text-[#B9ED45]">Zero Fabricated Claims</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
