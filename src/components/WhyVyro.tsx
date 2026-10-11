import React from 'react';
import { WHY_POINTS } from '../data/content';
import { ShieldCheck } from 'lucide-react';

export const WhyVyro: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-[#0B0D0F] border-b border-[#23272C] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Bold Headline & Ethos (lg: 5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-[0.2em] text-[#B9ED45] uppercase mb-4">
              <span>WHY VYRO</span>
            </div>

            <h2 className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#F4F0E8] uppercase tracking-tight leading-[1.08] mb-6">
              NOT ONE-SIZE-
              <br />
              FITS-ALL.
              <br />
              <span className="text-[#B9ED45]">ALWAYS PURPOSE-DRIVEN.</span>
            </h2>

            <p className="text-base text-[#F4F0E8]/80 leading-relaxed font-normal mb-8">
              &ldquo;We believe good creative work starts with understanding the business behind the brand.
              Our approach adapts to your audience, your goals, and the way your customers discover you.&rdquo;
            </p>

            <div className="p-5 bg-[#14171A] border border-[#23272C] rounded-sm flex items-start gap-4">
              <ShieldCheck className="w-5 h-5 text-[#B9ED45] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-[#F4F0E8] block mb-1">
                  NO FABRICATED VIRALITY PROMISES
                </span>
                <p className="text-xs text-[#B7B7B7] leading-relaxed">
                  We don’t guarantee arbitrary follower numbers or push cheap viral gimmicks. We engineer
                  real brand recognition, authentic audience recall, and commercial relevance.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 5 Supporting Core Pillars (lg: 7 cols) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_POINTS.map((point, index) => (
                <div
                  key={point.title}
                  className={`p-6 md:p-8 bg-[#14171A] border border-[#23272C] hover:border-[#B9ED45]/60 transition-all duration-200 rounded-sm flex flex-col justify-between ${
                    index === 4 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-[#B9ED45] font-bold">
                        0{index + 1}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B9ED45]" />
                    </div>

                    <h3 className="font-extrabold text-lg text-[#F4F0E8] tracking-tight uppercase mb-3">
                      {point.title}
                    </h3>

                    <p className="text-sm text-[#F4F0E8]/75 leading-relaxed font-normal">
                      {point.body}
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-[#23272C]/70 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B7B7B7]">
                    AGENCY PILLAR
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
