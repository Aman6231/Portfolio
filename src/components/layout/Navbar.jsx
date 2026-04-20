import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../utils/cn';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Portfolio', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // Date for the right side of the navbar
  const today = new Date();
  const dateString = today.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = document.querySelectorAll('section');
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 100) {
          current = section.getAttribute('id');
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled ? "bg-light/90 dark:bg-dark/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-8"
      )}
    >
      <div className="px-6 md:px-12 flex items-center justify-between w-full relative">
        {/* Left: Logo */}
        <div className="flex-1">
          <a href="#" className="flex items-center gap-1 group">
            {/* Minimalist Logo circles */}
            <div className="flex items-center">
              <div className="w-5 h-5 rounded-full bg-dark dark:bg-light group-hover:bg-primary-500 transition-colors"></div>
              <div className="w-5 h-5 rounded-full bg-dark dark:bg-light -ml-2 mix-blend-multiply dark:mix-blend-screen group-hover:bg-primary-400 transition-colors"></div>
              <div className="w-4 h-6 bg-dark dark:bg-light ml-1 group-hover:bg-primary-500 transition-colors"></div>
            </div>
          </a>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center justify-center flex-1">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  className={cn(
                    "text-[13px] font-semibold tracking-wide uppercase transition-colors hover:text-primary-500",
                    activeSection === link.name.toLowerCase() 
                      ? "text-primary-500" 
                      : "text-dark dark:text-light"
                  )}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Date / Action */}
        <div className="hidden md:flex flex-1 justify-end items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-dark/70 dark:text-light/70 uppercase tracking-widest">
            <span className="text-primary-500">✦</span>
            Pokhara, Nepal, {dateString}
          </div>
          <button 
            onClick={toggleTheme}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-dark dark:bg-light text-light dark:text-dark hover:scale-110 transition-transform"
            aria-label="Toggle Dark Mode"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4 flex-1 justify-end">
          <button 
            onClick={toggleTheme}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-dark dark:bg-light text-light dark:text-dark"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-dark dark:text-light"
          >
            {isMobileMenuOpen ? <HiX className="w-7 h-7" /> : <HiMenuAlt3 className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-light dark:bg-dark shadow-xl md:hidden border-t border-light-border dark:border-dark-border"
          >
            <ul className="flex flex-col px-6 py-6 gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-xl font-bold uppercase tracking-wide text-dark dark:text-light hover:text-primary-500"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
