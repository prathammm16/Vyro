import React, { useState } from 'react';
import { ArrowUpRight, ArrowDown, ChevronRight } from 'lucide-react';

interface HeroProps {
  onCtaClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  const [activePreviewIndex, setActivePreviewIndex] = useState(0);

  const previewSlices = [
    {
      industry: 'REAL ESTATE',
      title: 'Architectural Presence & High-Value Inquiries',
      image: '/src/assets/images/concept_real_estate_1791628876819.jpg',
      tag: '01 / LUXURY PROPERTY',
    },
    {
      industry: 'FITNESS & WELLNESS',
      title: 'High-Impact Visual Culture & Member Energy',
      image: '/src/assets/images/concept_fitness_studio_1791628906627.jpg',
      tag: '02 / BOUTIQUE STUDIOS',
    },
    {
      industry: 'FASHION & LIFESTYLE',
      title: 'Capsule Drops & Editorial Storytelling',
      image: '/src/assets/images/concept_fashion_studio_1791629048736.jpg',
      tag: '03 / CONTEMPORARY LABELS',
    },
    {
      industry: 'FOOD & HOSPITALITY',
      title: 'Sensory Micro-Moments & Foot-Traffic Cravings',
      image: '/src/assets/images/hero_cafe_bakery_1791627823888.jpg',
      tag: '04 / CULINARY CRAFT',
    },
    {
      industry: 'GAMING & ENTERTAINMENT',
      title: 'Community Hype & Event Launches',
      image: '/src/assets/images/concept_gaming_arena_1791628922865.jpg',
      tag: '05 / ESPORTS & LOUNGES',
    },
  ];

  const currentPreview = previewSlices[activePreviewIndex];

  const scrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onCtaClick) {
      onCtaClick();
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 border-b border-[#23272C] overflow-hidden bg-[#0B0D0F]">
      {/* Background Architectural Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#F4F0E8 1px, transparent 1px), linear-gradient(90deg, #F4F0E8 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Typographic Core (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Small Eyebrow Label */}
            <div className="flex items-center gap-2 text-xs md:text-sm tracking-[0.2em] uppercase font-semibold text-[#B7B7B7] mb-6">
              <span className="w-2 h-2 bg-[#B9ED45] inline-block" />
              <span>CREATIVE & SOCIAL MEDIA AGENCY</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-extrabold text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.03] tracking-tight text-[#F4F0E8] uppercase max-w-2xl mb-8">
              WE MAKE
              <br />
              BRANDS
              <br />
              <span className="text-[#B9ED45] relative inline-block">
                STAND OUT.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-lg md:text-xl text-[#F4F0E8]/80 leading-relaxed max-w-xl mb-10 font-normal">
              We help ambitious businesses build their digital presence through strategic social media,
              compelling creative content, and purposeful brand storytelling.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-12">
              <a
                href="#contact"
                onClick={scrollToContact}
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#0B0D0F] bg-[#B9ED45] hover:bg-[#c9f665] transition-all duration-200 active:scale-[0.98] rounded-sm shadow-[0_0_28px_rgba(185,237,69,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F0E8]"
              >
                <span>LET&apos;S BUILD YOUR BRAND</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#services"
                onClick={scrollToServices}
                className="group inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-[#F4F0E8] border border-[#23272C] hover:border-[#B9ED45] hover:text-[#B9ED45] bg-[#14171A]/60 transition-all duration-200 rounded-sm focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B9ED45]"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Supporting Label: Creative Thinking. Industry-Wide Impact. */}
            <div className="pt-6 border-t border-[#23272C] w-full flex items-center flex-wrap gap-3 text-xs md:text-sm font-medium text-[#B7B7B7]">
              <span className="text-[#B9ED45] font-bold tracking-widest text-xs uppercase">
                CREATIVE THINKING.
              </span>
              <span className="text-[#F4F0E8] tracking-wide font-semibold uppercase">
                INDUSTRY-WIDE IMPACT.
              </span>
              <span className="text-[#23272C] hidden sm:inline">/</span>
              <span className="text-xs text-[#B7B7B7]/80">
                Hospitality · Real Estate · Fitness · Gaming · Fashion · Retail &amp; Beyond
              </span>
            </div>
          </div>

          {/* Right Column: Multi-Industry Visual Composition (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative group">
              {/* Geometric Frame Accents */}
              <div className="absolute -top-3 -right-3 w-12 h-12 border-t-2 border-r-2 border-[#B9ED45] pointer-events-none z-10" />
              <div className="absolute -bottom-3 -left-3 w-12 h-12 border-b-2 border-l-2 border-[#B9ED45] pointer-events-none z-10" />

              {/* Main Visual Frame */}
              <div className="relative overflow-hidden rounded-sm border border-[#23272C] bg-[#14171A] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/5] shadow-2xl">
                <img
                  key={currentPreview.image}
                  src={currentPreview.image}
                  alt={`VYRO multi-industry creative work for ${currentPreview.industry}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="eager"
                />

                {/* Scrim Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0F]/95 via-[#0B0D0F]/30 to-transparent pointer-events-none" />

                {/* Top Badge: Multi-Industry Sector Indicator */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#0B0D0F] bg-[#B9ED45] px-2.5 py-1 rounded-sm shadow-md">
                    {currentPreview.tag}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-[#F4F0E8] bg-[#0B0D0F]/80 backdrop-blur-sm px-2 py-0.5 border border-[#23272C] rounded-sm">
                    {activePreviewIndex + 1} / {previewSlices.length}
                  </span>
                </div>

                {/* Bottom Interactive Sector Switcher */}
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#0B0D0F]/90 backdrop-blur-md border border-[#23272C] rounded-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#B9ED45]">
                      {currentPreview.industry}
                    </span>
                    <span className="text-[10px] text-[#B7B7B7] uppercase tracking-wider">
                      TAILORED STRATEGY
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#F4F0E8] tracking-wide line-clamp-1 mb-3">
                    {currentPreview.title}
                  </p>

                  {/* Sector Pills for Direct Interactivity */}
                  <div className="flex items-center gap-1.5 pt-2 border-t border-[#23272C]/80 overflow-x-auto no-scrollbar">
                    {previewSlices.map((slice, idx) => (
                      <button
                        key={slice.industry}
                        type="button"
                        onClick={() => setActivePreviewIndex(idx)}
                        className={`text-[9px] uppercase tracking-wider px-2 py-1 rounded-sm transition-all whitespace-nowrap font-bold ${
                          activePreviewIndex === idx
                            ? 'bg-[#B9ED45] text-[#0B0D0F]'
                            : 'bg-[#14171A] text-[#B7B7B7] hover:text-[#F4F0E8]'
                        }`}
                      >
                        {slice.industry.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
