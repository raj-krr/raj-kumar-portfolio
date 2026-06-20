import React from 'react';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface ProjectCardProps {
  project: Project;
  selectedSkill: string | null;
  matchesFilter: boolean;
  setActiveProject: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  selectedSkill,
  matchesFilter,
  setActiveProject
}) => {
  // Motion values to track mouse relative position
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  // Rotate transformations with spring smoothing
  const rotateX = useTransform(y, [0, 1], [4, -4]); // subtle 3D tilt
  const rotateY = useTransform(x, [0, 1], [-4, 4]);

  const springRotateX = useSpring(rotateX, { stiffness: 120, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const xVal = e.clientX - rect.left;
    const yVal = e.clientY - rect.top;

    x.set(xVal / width);
    y.set(yVal / height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div
      style={{ perspective: 1200 }}
      className="w-full flex justify-center"
    >
      <motion.div
        layout
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ type: "spring", stiffness: 85, damping: 16 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`border border-primary/10 rounded-xl bg-white py-5 px-6 md:py-5.5 md:px-8 transition-all duration-300 relative group flex flex-col justify-between w-full max-w-full ${
          matchesFilter
            ? 'opacity-100 shadow-[0_4px_20px_rgba(43,89,195,0.02)] border-primary/15'
            : 'opacity-30 scale-[0.99] border-dashed grayscale-[20%]'
        } hover:shadow-[0_20px_45px_rgba(43,89,195,0.06)] hover:border-primary/25`}
        id={`project-slice-${project.id}`}
      >
        {/* Matching Filter Alert indicator badge */}
        {selectedSkill && matchesFilter && (
          <span className="absolute top-4 right-4 bg-primary/10 border border-primary/20 px-2.5 py-1 rounded text-[9px] font-mono font-bold text-primary animate-pulse z-30">
            Filter Target ID: {project.id}
          </span>
        )}

        {/* Card Content Wrapper */}
        <div className="space-y-3" style={{ transform: 'translateZ(15px)' }}>
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-primary font-extrabold select-none opacity-60 bg-primary/5 px-2 py-0.5 rounded border border-primary/10">
                  {project.number}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-extrabold text-on-surface group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`font-mono text-[9px] uppercase tracking-wider px-2.5 py-1 rounded border transition-all ${
                      selectedSkill === tag
                        ? 'bg-primary text-white border-primary font-semibold'
                        : 'bg-primary/5 text-primary border-primary/10 hover:border-primary/20'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Description & Metrics List (Fully Visible by Default) */}
          <div className="pt-1.5 border-t border-dashed border-primary/10 space-y-3">
            <p className="font-body text-[14px] text-on-surface-variant leading-relaxed">
              {project.description}
            </p>

            <ul className="space-y-1.5 border-l border-primary/15 pl-4 py-0.5">
              {project.bulletPoints.map((bullet, idx) => (
                <li key={idx} className="flex gap-2.5 font-body text-xs text-on-surface-variant leading-relaxed">
                  <span className="text-primary select-none font-semibold">—</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Card Actions Footer */}
        <div
          className="pt-4 mt-4 border-t border-primary/10 flex flex-wrap items-center justify-between gap-4 z-30"
          style={{ transform: 'translateZ(10px)' }}
        >
          {project.id === 'agentdesk' ? (
            <button
              onClick={() => setActiveProject(project)}
              className="px-5 py-2.5 bg-primary text-white font-mono text-[10px] uppercase tracking-[0.2em] hover:bg-primary/95 transition-all text-xs font-semibold rounded shadow-sm cursor-pointer"
              id={`open-spec-${project.id}`}
            >
              {project.linkText}
            </button>
          ) : (
            <a
              href={project.linkUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 bg-primary text-white font-mono text-[10px] uppercase tracking-[0.2em] hover:bg-primary/95 transition-all text-xs font-semibold rounded shadow-sm inline-flex items-center gap-1.5 cursor-pointer"
              id={`open-spec-${project.id}`}
            >
              <span>{project.linkText}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          <button
            onClick={() => setActiveProject(project)}
            className="text-primary hover:underline font-mono text-[10px] uppercase tracking-wider font-semibold flex items-center gap-1 cursor-pointer"
          >
            <span>System Blueprint Diagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectCard;
