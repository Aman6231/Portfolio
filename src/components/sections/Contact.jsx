import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionWrapper } from '../layout/SectionWrapper';
import { Button } from '../common/Button';
import { portfolioData } from '../../constants/portfolioData';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export const Contact = () => {
  const { fadeUpVariant } = useScrollAnimation();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <SectionWrapper id="contact" className="py-24">
      <motion.div variants={fadeUpVariant} className="text-center mb-16 max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-6">
          Get In Touch
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Although I'm not currently looking for any new opportunities, my inbox is always open. 
          Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto w-full">
        <motion.div variants={fadeUpVariant} className="flex flex-col justify-center space-y-8">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">Email Me At</h3>
            <a href={`mailto:${portfolioData.contact.email}`} className="text-lg text-primary-500 hover:underline">
              {portfolioData.contact.email}
            </a>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">Location</h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              {portfolioData.contact.address}
            </p>
          </div>
        </motion.div>

        <motion.div variants={fadeUpVariant} className="glass-card p-8 rounded-2xl relative">
          {isSubmitted && (
            <div className="absolute inset-0 bg-white/90 dark:bg-dark-card/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-2xl">
              <div className="text-primary-500 text-5xl mb-4">✓</div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">Message Sent!</h3>
              <p className="text-slate-600 dark:text-slate-400">Thanks for reaching out. I'll get back to you soon.</p>
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-900 dark:text-slate-100 transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-900 dark:text-slate-100 transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-900 dark:text-slate-100 transition-colors resize-none"
                placeholder="Hello..."
              ></textarea>
            </div>
            <Button type="submit" variant="primary" className="w-full mt-2">
              Send Message
            </Button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
