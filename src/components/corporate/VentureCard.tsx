import React from 'react';
import { Link } from 'react-router-dom';
import { Venture } from '../../types';
import { ArrowUpRight, BookOpen } from 'lucide-react';

interface VentureCardProps {
  venture: Venture;
  index: number;
}

export const VentureCard: React.FC<VentureCardProps> = ({ venture, index }) => {
  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <div className="bg-[#0B0B0B] hover:bg-[#111111] border border-[#202020] hover:border-[#383838] p-8 md:p-10 flex flex-col justify-between transition-all group">
      <div>
        <div className="flex items-center justify-between pb-6 border-b border-[#1A1A1A] mb-8">
          <span className="font-mono text-xs tracking-widest text-[#666666] group-hover:text-[#A0A0A0] transition-colors">
            {formattedIndex} / {venture.industry.toUpperCase()}
          </span>
          <span className={`text-[10px] font-mono px-2 py-0.5 border ${
            venture.status === 'Active'
              ? 'border-[#333333] text-[#F5F5F5] bg-[#161616]'
              : 'border-[#2A2A2A] text-[#888888] bg-[#0E0E0E]'
          }`}>
            {venture.status.toUpperCase()}
          </span>
        </div>

        <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[#F5F5F5] mb-3">
          {venture.name}
        </h3>

        <p className="text-sm text-[#888888] leading-relaxed mb-8">
          {venture.description}
        </p>

        <div className="space-y-1.5 mb-8">
          <span className="text-[10px] font-mono tracking-widest text-[#555555] uppercase block">
            Core Capabilities
          </span>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {venture.coreCapabilities.slice(0, 3).map((cap, i) => (
              <span
                key={i}
                className="text-[11px] px-2 py-1 bg-[#141414] border border-[#222222] text-[#AAAAAA]"
              >
                {cap}
              </span>
            ))}
            {venture.coreCapabilities.length > 3 && (
              <span className="text-[11px] px-2 py-1 bg-[#101010] border border-[#1E1E1E] text-[#666666]">
                +{venture.coreCapabilities.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-[#1A1A1A] flex items-center justify-between text-xs font-semibold">
        <Link
          to={`/ventures/${venture.slug}`}
          className="text-[#AAAAAA] hover:text-[#FFFFFF] flex items-center gap-1.5 transition-colors"
        >
          <span>Venture Overview</span>
          <ArrowUpRight size={13} />
        </Link>

        <Link
          to={`/workspace/ventures/${venture.slug}/docs`}
          className="text-[#666666] hover:text-[#FFFFFF] flex items-center gap-1.5 transition-colors font-mono"
        >
          <BookOpen size={13} />
          <span>Docs ({venture.docCount})</span>
        </Link>
      </div>
    </div>
  );
};
