import React from 'react';
import { cn } from '../lib/utils';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className, showText = true }) => {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative w-10 h-10 flex items-center justify-center">
        {/* Simplified SVG representation of the logo */}
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Main SSD Text-like shapes */}
          <path 
            d="M20,40 Q30,30 40,40 T60,40 T80,40" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="12" 
            className="text-brand-primary"
          />
          {/* Orange Arrow */}
          <path 
            d="M30,70 L70,30 M70,30 L55,30 M70,30 L70,45" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="8" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="text-brand-secondary"
          />
          {/* Small dots representing tech/nodes */}
          <circle cx="20" cy="40" r="4" className="fill-brand-primary" />
          <circle cx="80" cy="40" r="4" className="fill-brand-primary" />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className="font-display font-bold text-xl tracking-tighter text-[var(--foreground)]">
            SSD <span className="text-brand-primary">Consulting</span>
          </span>
          <span className="text-[8px] uppercase tracking-widest text-[var(--muted)] font-bold">
            Sène Solutions Digital
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
