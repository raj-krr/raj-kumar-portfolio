import { useEffect } from 'react';
import { Project } from '../types';
import { X, Database, Workflow, Terminal, Server, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Prevent background scrolling when modal is active
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6" id="project-modal-container">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-background/80 backdrop-blur-md"
          id="project-modal-backdrop"
        />

        {/* Modal Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative bg-white w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-xl shadow-2xl border border-primary/20 flex flex-col z-10"
          id="project-modal"
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-primary/10 px-6 py-5 flex justify-between items-center z-20">
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-primary font-bold">{project.number}</span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-on-surface" id="modal-title">
                {project.title} <span className="text-primary italic font-light font-sans text-lg capitalize">System Blueprints</span>
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-on-surface-variant hover:bg-primary/10 hover:text-primary transition-all"
              aria-label="Close modal"
              id="close-modal-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content body */}
          <div className="p-6 md:p-8 space-y-8">
            {/* Overview description */}
            <div className="space-y-3">
              <span className="font-mono text-[10px] text-primary uppercase tracking-[0.25em] font-medium block">
                01_ SYSTEM_OVERVIEW
              </span>
              <p className="font-body text-base text-on-surface-variant leading-relaxed">
                {project.architecture.overview}
              </p>
            </div>

            {/* Grid for Tech Stack & Data Models */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              {/* Technology Stack Table/List */}
              <div className="space-y-4 bg-surface-container-low/50 p-6 rounded-lg border border-primary/5">
                <div className="flex items-center gap-2 text-primary">
                  <Server className="w-4 h-4" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
                    02_ INFRA_AND_STACK
                  </span>
                </div>
                <div className="space-y-3 pt-2">
                  {Object.entries(project.architecture.techStack).map(([layer, technologies]) => (
                    <div key={layer} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-2 border-b border-dashed border-primary/10 last:border-0 text-sm">
                      <span className="font-mono font-semibold text-xs text-on-surface-variant uppercase">{layer}</span>
                      <span className="sm:col-span-2 font-body text-on-surface font-medium">{technologies}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Data Schema models */}
              <div className="space-y-4 bg-surface-container-low/50 p-6 rounded-lg border border-primary/5">
                <div className="flex items-center gap-2 text-primary">
                  <Database className="w-4 h-4" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
                    03_ DATA_MODELS
                  </span>
                </div>
                <ul className="space-y-2 pt-2">
                  {project.architecture.databaseSchema.map((schemaLine, idx) => (
                    <li key={idx} className="font-mono text-xs text-on-surface bg-white p-2 border border-primary/10 rounded">
                      {schemaLine}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Data flow steps */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-2 text-primary">
                <Workflow className="w-4 h-4" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
                  04_ TRANSACTIVE_FLOW
                </span>
              </div>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.architecture.dataFlow.map((flowStep, idx) => (
                  <li key={idx} className="flex gap-4 p-4 bg-white border border-primary/10 rounded-lg relative">
                    <span className="font-mono text-[11px] font-bold text-primary flex items-center justify-center w-6 h-6 rounded-full bg-primary/5 border border-primary/10 shrink-0">
                      {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                      {flowStep}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Source snippet block */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary">
                  <Terminal className="w-4 h-4" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold">
                    05_ CONTROLLER_BLUEPRINT
                  </span>
                </div>
                <span className="font-mono text-[10px] text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded text-xs">
                  TypeScript / Node.js
                </span>
              </div>
              <div className="relative">
                <pre className="overflow-x-auto p-5 rounded-lg bg-[#091426] text-slate-100 font-mono text-[11px] leading-relaxed border border-primary/25 scrollbar-thin">
                  <code>{project.architecture.codeSnippet}</code>
                </pre>
              </div>
            </div>

            {/* Action buttons footer */}
            <div className="flex flex-wrap items-center justify-end gap-4 pt-6 border-t border-primary/10">
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-on-surface-variant font-mono text-[10px] uppercase tracking-wider rounded-lg transition-all"
                id="modal-close-utility-btn"
              >
                Close Spec
              </button>
              <a
                href={project.linkUrl}
                className="px-6 py-2.5 bg-primary text-white font-mono text-[10px] uppercase tracking-wider hover:bg-primary/90 rounded-lg transition-all flex items-center gap-2 shadow-sm"
                id="modal-launch-demo-btn"
              >
                <Globe className="w-3.5 h-3.5" />
                Launch Service ({project.linkText})
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
