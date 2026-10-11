import React, { useEffect } from 'react';
import { ConceptProject } from '../data/content';
import { X, ArrowUpRight, Check, Eye } from 'lucide-react';

interface ProjectModalProps {
  project: ConceptProject | null;
  onClose: () => void;
  onInquire: (projectName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onInquire }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#0B0D0F]/90 backdrop-blur-md animate-in fade-in duration-200"
    >
      {/* Click outside backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0B0D0F] border border-[#23272C] rounded-sm shadow-2xl flex flex-col">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#23272C] bg-[#14171A]">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B9ED45] bg-[#0B0D0F] px-2.5 py-1 border border-[#23272C]">
              CONCEPT WORK — NOT CLIENT WORK
            </span>
            <span className="hidden sm:inline text-xs text-[#B7B7B7]">
              {project.categoryLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#B7B7B7] hover:text-[#F4F0E8] hover:bg-[#23272C] rounded-sm transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B9ED45]"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Main Visual Presentation */}
          <div className="relative overflow-hidden rounded-sm border border-[#23272C] bg-[#14171A] group">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/10] sm:aspect-[16/9] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0F] via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F4F0E8]">
              <span className="font-semibold uppercase tracking-wider">{project.clientType}</span>
              <span className="font-mono text-[#B9ED45] flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> {project.formatType}
              </span>
            </div>
          </div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-semibold tracking-widest uppercase text-[#B9ED45]">
                  {project.clientType} &middot; {project.formatType}
                </span>
                <h3 id="modal-title" className="text-2xl sm:text-3xl font-extrabold text-[#F4F0E8] uppercase tracking-tight mt-1">
                  {project.title}
                </h3>
              </div>

              <p className="text-base text-[#F4F0E8]/85 leading-relaxed font-normal">
                {project.description}
              </p>

              <div className="p-4 bg-[#14171A] border border-[#23272C] rounded-sm">
                <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#B7B7B7] mb-2">
                  CREATIVE DIRECTION & AESTHETIC BLUEPRINT
                </div>
                <p className="text-sm text-[#F4F0E8]/90 leading-relaxed">
                  {project.creativeDirection}
                </p>
              </div>
            </div>

            <div className="md:col-span-5 space-y-6">
              <div className="p-5 bg-[#14171A] border border-[#23272C] rounded-sm">
                <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#B9ED45] mb-3">
                  DELIVERABLE SCOPE
                </div>
                <ul className="space-y-2">
                  {project.deliverables.map((deliv, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#F4F0E8]/90">
                      <Check className="w-3.5 h-3.5 text-[#B9ED45] shrink-0 mt-0.5" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onInquire(project.title);
                  }}
                  className="w-full py-3.5 px-4 bg-[#B9ED45] hover:bg-[#c9f665] text-[#0B0D0F] font-bold text-xs uppercase tracking-wider rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>REQUEST SIMILAR CREATIVE FOR YOUR BUSINESS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-[#B7B7B7] text-center">
                  Notice: Concept visuals demonstrate creative capability and aesthetic standards without fabricated client results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
