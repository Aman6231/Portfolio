import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { cn } from '../../utils/cn';

export const SectionWrapper = ({ id, className, children }) => {
  const { staggerContainer } = useScrollAnimation();

  return (
    <motion.section
      id={id}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={cn("min-h-screen py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto flex flex-col justify-center", className)}
    >
      {children}
    </motion.section>
  );
};
