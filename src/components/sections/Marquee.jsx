import React from 'react';

export const Marquee = () => {
  const text = "about . about . about . about . about . about . about . about . about . about . about . about . ";
  
  return (
    <div className="w-full bg-dark text-light overflow-hidden py-4 border-t border-b border-dark-border relative z-20">
      <div className="flex whitespace-nowrap animate-marquee">
        <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase inline-block">
          {text}
        </h2>
        <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase inline-block">
          {text}
        </h2>
      </div>
    </div>
  );
};
