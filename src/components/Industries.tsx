import React from 'react';
import { INDUSTRIES, IndustryItem } from '../data/content';
import { ArrowUpRight } from 'lucide-react';

interface IndustriesProps {
  onSelectIndustry?: (industryTitle: string) => void;
}

export const Industries: React.FC<IndustriesProps> = ({ onSelectIndustry }) => {
  const handleInquire = (industry: IndustryItem) => {
    if (onSelectIndustry) {
      onSelectIndustry(industry.title);
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="industries" className="py-24 md:py-32 bg-[#0B0D0F] border-b border-[#23272C] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#23272C]">
          <div>
            <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-[0.2em] text-[#B9ED45] uppercase mb-4">
              <span>01 / WHO WE WORK WITH</span>
            </div>
            <h2 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#F4F0E8] uppercase tracking-tight max-w-2xl leading-[1.08]">
              DIFFERENT INDUSTRIES.
              <br />
              <span className="text-[#B9ED45]">ONE CREATIVE MINDSET.</span>
            </h2>
          </div>
          <p className="text-[#B7B7B7] text-sm md:text-base max-w-md font-normal leading-relaxed">
            &ldquo;Every industry has its own audience, challenges, and opportunities. We adapt our creative
            approach to fit your business, your customers, and your goals.&rdquo;
          </p>
        </div>

        {/* 9-Industry Refined Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.id}
              className="p-6 md:p-8 bg-[#14171A] border border-[#23272C] hover:border-[#B9ED45]/60 transition-all duration-300 rounded-sm flex flex-col justify-between group"
            >
              <div>
                {/* Number & Tag */}
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs font-bold text-[#B9ED45] px-2 py-0.5 bg-[#0B0D0F] border border-[#23272C] rounded-sm">
                    {industry.number}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] font-medium text-[#B7B7B7]">
                    {industry.deliverablesTag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-extrabold text-lg sm:text-xl text-[#F4F0E8] uppercase tracking-tight group-hover:text-[#B9ED45] transition-colors mb-2">
                  {industry.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#F4F0E8]/85 leading-relaxed font-normal mb-3">
                  {industry.description}
                </p>

                {/* Examples */}
                <p className="text-xs text-[#B7B7B7] leading-relaxed">
                  <span className="text-[#F4F0E8]/70 font-medium">Focus:</span> {industry.examples}
                </p>
              </div>

              {/* Action */}
              <div className="mt-6 pt-4 border-t border-[#23272C] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleInquire(industry)}
                  className="text-xs font-bold uppercase tracking-wider text-[#B7B7B7] group-hover:text-[#B9ED45] transition-colors inline-flex items-center gap-1.5 focus:outline-none"
                >
                  <span>Build Presence</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <span className="w-1.5 h-1.5 rounded-full bg-[#23272C] group-hover:bg-[#B9ED45] transition-colors" />
              </div>
            </div>
          ))}
        </div>

        {/* Section Bottom Reassurance */}
        <div className="mt-12 p-6 bg-[#14171A]/40 border border-[#23272C] rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-xs md:text-sm text-[#F4F0E8]/80">
            <span className="text-[#B9ED45] font-bold uppercase tracking-wider">EXPANDING REACH:</span> Don’t see your exact niche? We adapt our creative systems to any ambitious business with an authentic product or service.
          </div>
          <a
            href="#contact"
            className="text-xs font-bold uppercase tracking-wider text-[#0B0D0F] bg-[#B9ED45] hover:bg-[#c9f665] px-4 py-2 rounded-sm whitespace-nowrap transition-colors"
          >
            DISCUSS YOUR INDUSTRY ↗
          </a>
        </div>
      </div>
    </section>
  );
};
