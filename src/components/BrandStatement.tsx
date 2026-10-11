import React from 'react';

export const BrandStatement: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-[#0B0D0F] border-b border-[#23272C] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          {/* Main Statement (8 cols) */}
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#B7B7B7] mb-6">
              <span className="w-1.5 h-1.5 bg-[#B9ED45]" />
              <span>THE VYRO THESIS</span>
            </div>

            <h2 className="font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-[#F4F0E8] uppercase">
              EVERY BUSINESS
              <br />
              HAS A STORY.
              <br />
              LET&apos;S MAKE IT
              <br />
              <span className="text-[#F4F0E8] underline decoration-[#B9ED45] decoration-4 underline-offset-8">
                STAND OUT.
              </span>
            </h2>
          </div>

          {/* Supporting Statement (4 cols) */}
          <div className="lg:col-span-4 lg:pb-3">
            <div className="p-6 md:p-8 bg-[#14171A] border border-[#23272C] rounded-sm relative">
              {/* Subtle top lime indicator */}
              <div className="w-8 h-[2px] bg-[#B9ED45] mb-6" />

              <p className="text-xl md:text-2xl text-[#F4F0E8] font-medium leading-relaxed mb-4">
                &ldquo;From local businesses to emerging brands, we turn what makes your business different
                into content that captures attention and builds recognition.&rdquo;
              </p>

              <div className="text-xs uppercase tracking-[0.18em] text-[#B7B7B7] font-semibold flex items-center justify-between pt-4 border-t border-[#23272C]">
                <span>MULTIPLE INDUSTRIES &middot; TAILORED STRATEGY</span>
                <span className="text-[#B9ED45] font-mono">00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
