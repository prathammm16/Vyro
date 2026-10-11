import React, { useState } from 'react';
import { CONCEPT_PROJECTS, ConceptProject } from '../data/content';
import { ProjectModal } from './ProjectModal';
import { ArrowUpRight } from 'lucide-react';

interface SelectedWorkProps {
  onInquireProject?: (projectName: string) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onInquireProject }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ConceptProject | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Work' },
    { id: 'food', label: 'Food & Hospitality' },
    { id: 'real-estate', label: 'Real Estate' },
    { id: 'fitness', label: 'Fitness' },
    { id: 'gaming', label: 'Gaming' },
    { id: 'fashion', label: 'Fashion & Lifestyle' },
    { id: 'other', label: 'Other Industries' },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? CONCEPT_PROJECTS
      : CONCEPT_PROJECTS.filter((p) => p.category === activeFilter);

  const handleInquireFromModal = (projectName: string) => {
    if (onInquireProject) {
      onInquireProject(projectName);
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="work" className="py-24 md:py-32 bg-[#0B0D0F] border-b border-[#23272C] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#23272C]">
          <div>
            <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-[0.2em] text-[#B9ED45] uppercase mb-4">
              <span>03 / SELECTED WORK</span>
            </div>
            <h2 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#F4F0E8] uppercase tracking-tight max-w-xl leading-[1.08]">
              CREATIVE THAT
              <br />
              CONNECTS WITH
              <br />
              <span className="text-[#B9ED45]">THE RIGHT AUDIENCE.</span>
            </h2>
          </div>

          {/* Transparent Notice Banner */}
          <div className="max-w-md p-4 bg-[#14171A] border border-[#23272C] rounded-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B9ED45] mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B9ED45]" />
              <span>TRANSPARENCY NOTE</span>
            </div>
            <p className="text-xs text-[#B7B7B7] leading-relaxed">
              All showcases below are <strong className="text-[#F4F0E8]">CONCEPT WORK — NOT CLIENT WORK</strong>.
              We do not fabricate client portfolios or metrics. These demonstrate our creative standards, aesthetic direction, and production capabilities across industries.
            </p>
          </div>
        </div>

        {/* Filter Bar (Interactive segmented controls across industries) */}
        <div className="flex items-center gap-2 overflow-x-auto py-6 no-scrollbar">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 rounded-sm whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#B9ED45] text-[#0B0D0F] shadow-[0_0_12px_rgba(185,237,69,0.2)]'
                    : 'bg-[#14171A] text-[#B7B7B7] hover:text-[#F4F0E8] border border-[#23272C]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer bg-[#14171A] border border-[#23272C] hover:border-[#B9ED45]/60 transition-all duration-300 rounded-sm overflow-hidden flex flex-col justify-between"
            >
              {/* Image Frame */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0B0D0F]">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0F]/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                {/* Concept Work Label Tag */}
                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#0B0D0F] bg-[#B9ED45] px-2 py-0.5 rounded-sm shadow-md">
                    CONCEPT WORK
                  </span>
                </div>

                {/* Format Tag */}
                <div className="absolute top-3 right-3">
                  <span className="text-[10px] font-medium tracking-wider uppercase text-[#F4F0E8] bg-[#0B0D0F]/80 backdrop-blur-sm px-2 py-0.5 border border-[#23272C] rounded-sm">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Hover Quick Indicator */}
                <div className="absolute bottom-3 right-3 w-8 h-8 rounded-sm bg-[#0B0D0F]/80 backdrop-blur-sm border border-[#23272C] flex items-center justify-center text-[#F4F0E8] group-hover:bg-[#B9ED45] group-hover:text-[#0B0D0F] transition-all">
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              {/* Text Info */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#B7B7B7] mb-2 font-medium">
                    <span className="uppercase tracking-widest text-[#B9ED45] font-semibold text-[11px]">
                      {project.clientType}
                    </span>
                    <span className="font-mono text-[#B7B7B7]">0{idx + 1}</span>
                  </div>

                  <h3 className="font-extrabold text-xl text-[#F4F0E8] uppercase tracking-tight group-hover:text-[#B9ED45] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#F4F0E8]/75 mt-2.5 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#23272C] flex items-center justify-between text-xs text-[#B7B7B7]">
                  <span className="text-[#F4F0E8]/90 font-medium text-[11px] truncate max-w-[170px]">
                    {project.formatType}
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform text-[#B9ED45] font-semibold uppercase tracking-wider text-[11px] shrink-0">
                    Inspect &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Concept Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={handleInquireFromModal}
      />
    </section>
  );
};
