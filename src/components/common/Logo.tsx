import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', showSubtitle = false }) => {
  const sizes = {
    sm: 'text-sm tracking-[0.16em]',
    md: 'text-base tracking-[0.18em]',
    lg: 'text-xl tracking-[0.22em]'
  };

  return (
    <Link to="/" className={`inline-flex flex-col group text-left ${className}`}>
      <div className="flex items-center gap-2.5">
        <div className="w-3.5 h-3.5 border border-[#F5F5F5] bg-[#080808] flex items-center justify-center p-0.5 transition-colors group-hover:bg-[#F5F5F5]">
          <div className="w-1.5 h-1.5 bg-[#F5F5F5] group-hover:bg-[#080808]" />
        </div>
        <span className={`font-black text-[#F5F5F5] font-sans ${sizes[size]}`}>
          BLACK SPINE
        </span>
      </div>
      {showSubtitle && (
        <span className="text-[10px] tracking-[0.25em] text-[#666666] uppercase mt-0.5 pl-6 font-mono">
          Corporate Group
        </span>
      )}
    </Link>
  );
};
