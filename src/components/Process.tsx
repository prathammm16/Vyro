import React from 'react';
import { PROCESS_STEPS } from '../data/content';

export const Process: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#0B0D0F] border-b border-[#23272C] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-[0.2em] text-[#B9ED45] uppercase mb-4">
            <span>04 / HOW WE WORK</span>
          </div>
          <h2 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#F4F0E8] uppercase tracking-tight max-w-2xl leading-[1.08]">
            YOUR BUSINESS.
            <br />
            YOUR AUDIENCE.
            <br />
            <span className="text-[#B9ED45]">OUR CREATIVE APPROACH.</span>
          </h2>
          <p className="text-[#B7B7B7] text-base md:text-lg max-w-xl mt-4 font-normal leading-relaxed">
            We adapt our creative process to each client&apos;s commercial model, audience, and industry realities—never forcing an identical cookie-cutter template.
          </p>
        </div>

        {/* Horizontal Timeline on Desktop / Vertical Stack on Mobile */}
        <div className="relative">
          {/* Subtle Horizontal Connector Line on Desktop */}
          <div className="hidden lg:block absolute top-[28px] left-0 right-0 h-[1px] bg-[#23272C] z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-[#14171A] border border-[#23272C] hover:border-[#B9ED45]/60 p-6 md:p-8 rounded-sm flex flex-col justify-between transition-all duration-200 group"
              >
                <div>
                  {/* Step Header Marker */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="w-12 h-12 rounded-sm bg-[#0B0D0F] border border-[#23272C] flex items-center justify-center font-mono font-bold text-lg text-[#B9ED45] group-hover:bg-[#B9ED45] group-hover:text-[#0B0D0F] transition-colors">
                      {step.number}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#B7B7B7]">
                      PHASE {step.number}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h3 className="font-extrabold text-xl text-[#F4F0E8] uppercase tracking-tight mb-3 group-hover:text-[#B9ED45] transition-colors">
                    {step.title}
                  </h3>

                  {/* Step Summary */}
                  <p className="text-sm font-medium text-[#F4F0E8]/90 leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Step Details */}
                  <p className="text-xs text-[#B7B7B7] leading-relaxed">
                    {step.details}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#23272C]/60 flex items-center justify-between text-[11px] text-[#B7B7B7]">
                  <span className="font-mono text-[#B9ED45] uppercase">TAILORED EXECUTION</span>
                  <span className="text-sm">&rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
