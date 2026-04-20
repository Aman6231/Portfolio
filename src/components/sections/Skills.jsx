import React from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '../layout/SectionWrapper';
import { portfolioData } from '../../constants/portfolioData';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { cn } from '../../utils/cn';

export const Skills = () => {
  const { fadeUpVariant } = useScrollAnimation();

  return (
    <SectionWrapper id="skills">
      <motion.div variants={fadeUpVariant} className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-4">
          Skills & Technologies
          <span className="h-px bg-slate-200 dark:bg-dark-border flex-1 ml-4 hidden md:block"></span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {portfolioData.skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={index}
              variants={fadeUpVariant}
              whileHover={{ y: -5, scale: 1.05 }}
              className="glass-card rounded-xl p-6 flex flex-col items-center justify-center gap-4 transition-all"
            >
              <Icon className={cn("w-12 h-12", skill.color)} />
              <span className="font-medium text-slate-700 dark:text-slate-300">
                {skill.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};
