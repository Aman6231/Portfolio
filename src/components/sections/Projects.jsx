import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { SectionWrapper } from '../layout/SectionWrapper';
import { portfolioData } from '../../constants/portfolioData';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export const Projects = () => {
  const { fadeUpVariant } = useScrollAnimation();

  return (
    <SectionWrapper id="projects">
      <motion.div variants={fadeUpVariant} className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-4">
          Featured Projects
          <span className="h-px bg-slate-200 dark:bg-dark-border flex-1 ml-4 hidden md:block"></span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioData.projects.map((project) => (
          <motion.div
            key={project.id}
            variants={fadeUpVariant}
            className="glass-card rounded-2xl overflow-hidden group flex flex-col h-full"
          >
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-primary-500/20 mix-blend-multiply z-10 group-hover:opacity-0 transition-opacity duration-300"></div>
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 filter grayscale group-hover:grayscale-0"
              />
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary-500 transition-colors">
                  {project.title}
                </h3>
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary-500 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">
                    <FaGithub className="w-5 h-5" />
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary-500 dark:text-slate-400 dark:hover:text-primary-400 transition-colors">
                    <FaExternalLinkAlt className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow text-sm leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech, index) => (
                  <span 
                    key={index} 
                    className="text-xs font-medium px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
