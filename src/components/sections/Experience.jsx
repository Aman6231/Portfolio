import React from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '../layout/SectionWrapper';
import { portfolioData } from '../../constants/portfolioData';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export const Experience = () => {
  const { fadeUpVariant } = useScrollAnimation();

  return (
    <SectionWrapper id="experience">
      <motion.div variants={fadeUpVariant} className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-4">
          Experience
          <span className="h-px bg-slate-200 dark:bg-dark-border flex-1 ml-4 hidden md:block"></span>
        </h2>
      </motion.div>

      <div className="relative border-l border-slate-200 dark:border-dark-border ml-3 md:ml-6 space-y-12">
        {portfolioData.experience.map((exp, index) => (
          <motion.div 
            key={exp.id}
            variants={fadeUpVariant}
            className="relative pl-8 md:pl-0"
          >
            {/* Timeline Dot */}
            <div className="md:hidden absolute w-4 h-4 bg-primary-500 rounded-full -left-[9px] top-1.5 border-4 border-white dark:border-dark shadow"></div>
            
            <div className="md:grid md:grid-cols-5 gap-8">
              <div className="md:col-span-1 md:text-right md:pt-1">
                {/* Desktop Timeline Dot */}
                <div className="hidden md:block absolute w-4 h-4 bg-primary-500 rounded-full -left-[8px] top-2 border-4 border-white dark:border-dark shadow z-10"></div>
                <span className="text-sm font-semibold text-primary-500 tracking-wide uppercase">
                  {exp.duration}
                </span>
              </div>
              <div className="md:col-span-4 mt-2 md:mt-0 glass-card p-6 rounded-2xl hover:-translate-y-1 transition-transform duration-300">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-1">
                  {exp.role}
                </h3>
                <h4 className="text-lg font-medium text-slate-600 dark:text-slate-400 mb-4">
                  {exp.company}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
                  {exp.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
