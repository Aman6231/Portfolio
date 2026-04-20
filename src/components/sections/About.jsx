import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../constants/portfolioData';

export const About = () => {
  return (
    <section id="about" className="bg-dark text-light py-32 px-6 md:px-12 relative overflow-hidden flex items-center justify-center min-h-[80vh]">
      
      {/* Decorative Crosshairs */}
      <div className="absolute top-12 left-12 w-12 h-12">
        <div className="absolute top-1/2 left-0 w-full h-px bg-light/30"></div>
        <div className="absolute top-0 left-1/2 w-px h-full bg-light/30"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border border-light/50"></div>
      </div>
      <div className="absolute top-12 right-12 w-12 h-12">
        <div className="absolute top-1/2 left-0 w-full h-px bg-light/30"></div>
        <div className="absolute top-0 left-1/2 w-px h-full bg-light/30"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border border-light/50"></div>
      </div>
      <div className="absolute bottom-12 left-12 w-12 h-12">
        <div className="absolute top-1/2 left-0 w-full h-px bg-light/30"></div>
        <div className="absolute top-0 left-1/2 w-px h-full bg-light/30"></div>
      </div>
      <div className="absolute bottom-12 right-12 w-12 h-12">
        <div className="absolute top-1/2 left-0 w-full h-px bg-light/30"></div>
        <div className="absolute top-0 left-1/2 w-px h-full bg-light/30"></div>
      </div>

      <div className="max-w-4xl mx-auto w-full z-10 text-center flex flex-col items-center">
        
        {/* Central Graphic / Image placeholder */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-64 h-64 md:w-80 md:h-80 mb-16"
        >
          {/* Abstract background white shape */}
          <div className="absolute inset-0 bg-light rounded-full mix-blend-overlay opacity-20 filter blur-xl transform scale-150"></div>
          
          <img 
            src={portfolioData.about.image} 
            alt="About Me" 
            className="w-full h-full object-cover rounded-full filter grayscale contrast-125 relative z-10 border-4 border-dark shadow-2xl"
          />
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-3xl font-medium leading-relaxed md:leading-tight tracking-tight max-w-3xl"
        >
          "{portfolioData.about.bio}"
        </motion.p>
      </div>
    </section>
  );
};
