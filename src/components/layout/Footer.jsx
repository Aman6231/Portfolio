import React from 'react';
import { SocialLinks } from '../common/SocialLinks';
import { portfolioData } from '../../constants/portfolioData';

export const Footer = () => {
  return (
    <footer className="w-full py-8 mt-20 border-t border-slate-200 dark:border-dark-border text-center flex flex-col items-center justify-center gap-4">
      <SocialLinks />
      <p className="text-slate-500 dark:text-slate-400 text-sm">
        © {new Date().getFullYear()} {portfolioData.hero.name}. All rights reserved.
      </p>
    </footer>
  );
};
