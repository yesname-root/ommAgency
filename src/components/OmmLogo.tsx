import React from 'react';

interface OmmLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'white' | 'cherry' | 'current';
  showSubtext?: boolean;
}

export const OmmLogo: React.FC<OmmLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'current',
  showSubtext = false,
}) => {
  const heightMap = {
    sm: 'h-6',
    md: 'h-8',
    lg: 'h-10',
    xl: 'h-14',
  };

  const textColorClass = {
    white: 'text-white',
    cherry: 'text-[#e62235]',
    current: 'text-current',
  }[variant];

  return (
    <div className={`inline-flex items-center gap-2.5 group cursor-pointer ${className}`}>
      {/* High-precision vector representation matching the heavy geometric OMM logo mark */}
      <svg
        viewBox="0 0 320 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightMap[size]} w-auto ${textColorClass} transition-colors duration-300`}
        aria-label="OMM Logo"
      >
        {/* 'O' - Heavy rounded geometric outer curve with clean inner void */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 60 0 
             C 26.86 0 0 26.86 0 60 
             C 0 93.14 26.86 120 60 120 
             C 88.35 120 112.22 100.37 118.52 73.81 
             L 120 73.81 
             L 120 120 
             L 170 120 
             L 170 42.18 
             L 190 85 
             L 210 85 
             L 230 42.18 
             L 230 120 
             L 270 120 
             L 270 42.18 
             L 290 85 
             L 310 85 
             L 320 63.64 
             L 320 0 
             L 275 0 
             L 250 53.82 
             L 225 0 
             L 175 0 
             L 150 53.82 
             L 125 0 
             L 60 0 Z 
             M 60 38 
             C 72.15 38 82 47.85 82 60 
             C 82 72.15 72.15 82 60 82 
             C 47.85 82 38 72.15 38 60 
             C 38 47.85 47.85 38 60 38 Z"
          fill="currentColor"
        />
      </svg>

      {showSubtext && (
        <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-white/50 group-hover:text-white/80 transition-colors">
          STUDIO
        </span>
      )}
    </div>
  );
};
