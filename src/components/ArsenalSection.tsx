import { skillsData } from '../data';
import { motion } from 'motion/react';

interface ArsenalSectionProps {
  selectedSkill: string | null;
  onSkillSelect: (skill: string | null) => void;
}

const listContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    }
  }
};

const categoryVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 14
    }
  }
};

export default function ArsenalSection({ selectedSkill, onSkillSelect }: ArsenalSectionProps) {
  return (
    <div className="space-y-4" id="arsenal-block">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
        <p className="font-body text-sm text-on-surface-variant leading-relaxed max-w-xl">
          Hover or select a technology block below to filter matching blueprints in the <span className="font-semibold text-primary">Work</span> section.
        </p>
        {selectedSkill && (
          <button
            onClick={() => onSkillSelect(null)}
            className="px-3 py-1 bg-primary/10 text-primary font-mono text-[9px] uppercase tracking-wider rounded border border-primary/20 hover:bg-primary/20 transition-all font-semibold"
            id="clear-skill-filter-btn"
          >
            Clear Filter: {selectedSkill} ×
          </button>
        )}
      </div>

      <motion.div 
        variants={listContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        whileHover={{ y: -4, boxShadow: "0 15px 30px rgba(43, 89, 195, 0.04)", borderColor: "rgba(43, 89, 195, 0.2)" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 bg-white p-6 md:p-10 rounded-xl shadow-sm border border-primary/10 transition-all duration-300"
      >
        {skillsData.map((category) => (
          <motion.div 
            variants={categoryVariants}
            key={category.category} 
            className="space-y-6"
          >
            {/* Category title */}
            <h5 className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary mb-4 font-semibold border-b border-primary/10 pb-2">
              {category.category}
            </h5>
            
            <ul className="space-y-3">
              {category.skills.map((skill) => {
                const isSelected = selectedSkill === skill;
                const isAnySelected = selectedSkill !== null;

                return (
                  <li
                    key={skill}
                    onClick={() => onSkillSelect(isSelected ? null : skill)}
                    className={`font-display text-sm text-on-surface cursor-pointer flex items-center gap-2 group transition-all duration-300 py-1.5 px-2 rounded-md ${
                      isSelected
                        ? 'bg-primary/15 text-primary font-semibold pl-4 border-l-2 border-primary'
                        : isAnySelected
                        ? 'opacity-40 hover:opacity-100 hover:bg-neutral-50'
                        : 'hover:bg-neutral-50 hover:pl-3'
                    }`}
                  >
                    <span className={`font-mono text-[10px] transition-transform duration-300 ${
                      isSelected ? 'text-primary scale-125' : 'text-primary/40 group-hover:text-primary group-hover:translate-x-1'
                    }`}>
                      —
                    </span>
                    <span className="select-none">{skill}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
