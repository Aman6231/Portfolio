import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../constants/portfolioData';

export const Hero = () => {
  return (
    <section id="home" className="min-h-screen pt-32 pb-16 px-6 md:px-12 relative overflow-hidden flex items-center">
      {/* Huge Background Text */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none opacity-5 dark:opacity-10">
        <h1 className="text-[15vw] font-black tracking-tighter uppercase leading-none whitespace-nowrap overflow-hidden">
          portfolio
        </h1>
      </div>

      <div className="max-w-[1400px] mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center z-10 relative">
        {/* Left Column: Typography & Info */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-dark dark:text-light tracking-tighter leading-[0.85] lowercase mb-6">
              aman gurung<br/>
              <span className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-primary-500">cyber security</span>
            </h1>
            
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center mt-12 pl-1">
              <p className="max-w-xs text-sm md:text-base text-dark/70 dark:text-light/70 font-medium leading-relaxed border-l-2 border-primary-500 pl-4">
                {portfolioData.hero.description}
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-16 flex flex-col gap-12"
          >
            {/* Social Links (Circular) */}
            <div className="flex items-center gap-3 relative">
              <div className="absolute top-1/2 left-0 w-full h-px bg-dark/10 dark:bg-light/10 -z-10"></div>
              {portfolioData.socials.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a 
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-dark/20 dark:border-light/20 bg-light dark:bg-dark flex items-center justify-center text-dark dark:text-light hover:border-primary-500 hover:text-primary-500 transition-colors bg-clip-padding"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            {/* Stats */}
            <div className="flex gap-12">
              <div>
                <h3 className="text-5xl md:text-6xl font-black text-dark dark:text-light tracking-tighter mb-2">
                  <span className="text-primary-500 text-4xl align-top">+</span>60<span className="text-3xl">%</span>
                </h3>
                <p className="text-xs font-semibold text-dark/60 dark:text-light/60 uppercase tracking-widest max-w-[150px]">
                  Vulnerabilities Reduced
                </p>
              </div>
              <div>
                <h3 className="text-5xl md:text-6xl font-black text-dark dark:text-light tracking-tighter mb-2">
                  <span className="text-primary-500 text-4xl align-top">+</span>3
                </h3>
                <p className="text-xs font-semibold text-dark/60 dark:text-light/60 uppercase tracking-widest max-w-[150px]">
                  Years Experience
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Large Image Block */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative lg:ml-auto w-full max-w-lg lg:max-w-none aspect-[4/5] lg:aspect-square"
        >
          {/* Huge Orange Rounded Rectangle */}
          <div className="absolute inset-0 bg-primary-500 rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl flex items-center justify-center p-8">
            {/* Main Image */}
            <div className="w-full h-full relative rounded-3xl overflow-hidden shadow-inner mix-blend-luminosity hover:mix-blend-normal transition-all duration-700">
              <img 
                src={portfolioData.about.image} 
                alt="Aman Gurung" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Signature / Accent Graphic */}
            <div className="absolute top-12 left-12 w-48 opacity-80 pointer-events-none filter drop-shadow-md">
              <svg viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 50 Q 50 10, 100 50 T 180 50" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <path d="M100 20 L 100 80" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
              </svg>
            </div>
            
            {/* Floating Globe Icon */}
            <div className="absolute top-8 right-8 w-12 h-12 bg-dark rounded-full flex items-center justify-center border-4 border-primary-500 shadow-xl">
              <svg className="w-6 h-6 text-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </div>
          </div>
          
          {/* Floating Small Image / Button */}
          <div className="absolute bottom-12 -left-6 w-20 h-20 bg-dark rounded-full flex items-center justify-center shadow-2xl text-light cursor-pointer hover:bg-primary-600 transition-colors group">
            <svg className="w-8 h-8 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
