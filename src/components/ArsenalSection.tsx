import React from 'react';
import { skillsData } from '../data/index';
import { motion } from 'motion/react';

const listContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    }
  }
};

const categoryVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 16
    }
  }
};

export default function ArsenalSection() {
  return (
    <div id="arsenal-block">
      <motion.div
        variants={listContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="border border-primary/10 rounded-xl bg-white dark:bg-[rgba(var(--card-bg-rgb),1)] py-6 px-6 md:px-10 shadow-[0_4px_20px_rgba(43,89,195,0.02)] hover:shadow-[0_20px_45px_rgba(43,89,195,0.06)] hover:border-primary/25 transition-all duration-300"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {skillsData.map((category) => (
            <motion.div
              variants={categoryVariants}
              key={category.category}
              className="space-y-4"
            >
              {/* Category Label — matches project card monospace style */}
              <h5 className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary font-bold border-b border-primary/10 pb-2">
                {category.category}
              </h5>

              {/* Skills — clean list with subtle dash prefix */}
              <ul className="space-y-2.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-display text-sm font-semibold flex items-center gap-2 group py-0.5"
                    style={{ color: '#555' }}
                  >
                    <span className="font-mono text-[10px] text-primary/50 group-hover:text-primary transition-colors duration-200">
                      —
                    </span>
                    <span className="group-hover:text-primary transition-colors duration-200 select-none">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
