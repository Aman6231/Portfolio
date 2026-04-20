import React from 'react';
import { Button } from './Button';
import { portfolioData } from '../../constants/portfolioData';

export const SocialLinks = ({ className }) => {
  return (
    <div className={`flex items-center gap-4 ${className || ''}`}>
      {portfolioData.socials.map((social, index) => {
        const Icon = social.icon;
        return (
          <Button
            key={index}
            variant="icon"
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
          >
            <Icon className="w-6 h-6" />
          </Button>
        );
      })}
    </div>
  );
};
