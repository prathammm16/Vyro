import React, { useState } from 'react';
import { SERVICES, ServiceItem } from '../data/content';
import { ArrowUpRight, Check, Plus, Minus } from 'lucide-react';

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [expandedId, setExpandedId] = useState<string | null>('smm');

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleInquire = (service: ServiceItem) => {
    if (onSelectService) {
      onSelectService(service.title);
    } else {
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-[#0B0D0F] border-b border-[#23272C] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#23272C]">
          <div>
            <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-[0.2em] text-[#B9ED45] uppercase mb-4">
              <span>02 / WHAT WE DO</span>
            </div>
            <h2 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#F4F0E8] uppercase tracking-tight max-w-2xl leading-[1.08]">
              CREATIVE SOLUTIONS.
              <br />
              BUILT AROUND
              <br />
              <span className="text-[#B9ED45]">YOUR BUSINESS.</span>
            </h2>
          </div>
          <p className="text-[#B7B7B7] text-sm md:text-base max-w-md font-normal leading-relaxed">
            Every deliverable is crafted to solve a clear commercial objective: digital presence,
            audience recall, and consistent brand storytelling across industries.
          </p>
        </div>

        {/* Numbered Editorial List / Grid */}
        <div className="divide-y divide-[#23272C]">
          {SERVICES.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <div
                key={service.id}
                className={`py-8 md:py-12 transition-colors duration-200 ${
                  isExpanded ? 'bg-[#14171A]/40' : 'hover:bg-[#14171A]/20'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Service Number & Title (lg: 7 cols) */}
                  <div className="lg:col-span-7 flex items-start gap-6 sm:gap-10">
                    <span className="font-mono text-2xl md:text-3xl font-bold text-[#B9ED45] shrink-0">
                      {service.number}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="font-extrabold text-xl sm:text-2xl md:text-3xl text-[#F4F0E8] uppercase tracking-tight">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-[#F4F0E8]/80 text-base md:text-lg mt-3 leading-relaxed font-normal">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  {/* Actions & Expand Trigger (lg: 5 cols) */}
                  <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-4 pl-12 lg:pl-0">
                    <button
                      type="button"
                      onClick={() => toggleExpand(service.id)}
                      className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold tracking-wider uppercase text-[#B7B7B7] hover:text-[#B9ED45] transition-colors py-2"
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? 'Hide Scope' : 'View Deliverables'}</span>
                      {isExpanded ? (
                        <Minus className="w-4 h-4 text-[#B9ED45]" />
                      ) : (
                        <Plus className="w-4 h-4 text-[#B9ED45]" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleInquire(service)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#14171A] hover:bg-[#B9ED45] text-[#F4F0E8] hover:text-[#0B0D0F] border border-[#23272C] hover:border-[#B9ED45] text-xs font-bold uppercase tracking-wider transition-all duration-200 rounded-sm"
                    >
                      <span>INQUIRE FOR THIS</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Collapsible Editorial Detail Box */}
                {isExpanded && (
                  <div className="mt-8 pt-8 border-t border-[#23272C]/60 pl-12 lg:pl-20 pr-4 animate-in fade-in duration-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#B9ED45] mb-3">
                          SCOPE & DELIVERABLES
                        </div>
                        <ul className="space-y-2.5">
                          {service.deliverables.map((del, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F4F0E8]/90">
                              <Check className="w-4 h-4 text-[#B9ED45] shrink-0 mt-0.5" />
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-[#14171A] border border-[#23272C] p-5 rounded-sm flex flex-col justify-between">
                        <div>
                          <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#B7B7B7] mb-2">
                            BEST SUITED FOR
                          </div>
                          <p className="text-sm text-[#F4F0E8]/85 leading-relaxed">
                            {service.idealFor}
                          </p>
                        </div>
                        <div className="pt-4 mt-4 border-t border-[#23272C] flex items-center justify-between text-xs text-[#B7B7B7]">
                          <span>Transparent, customized scope</span>
                          <span className="text-[#B9ED45] font-mono">INDUSTRY-ALIGNED</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
