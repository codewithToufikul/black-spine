import React, { useState, useEffect } from 'react';
import { DocumentSection } from '../../types';
import { AlignLeft, Download, Share2, Check } from 'lucide-react';

interface TableOfContentsProps {
  sections: DocumentSection[];
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ sections }) => {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id || '');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-80px 0% -60% 0%' }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveId(id);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="w-64 hidden xl:block sticky top-24 self-start space-y-8 pl-8 border-l border-[#1C1C1C]">
      <div>
        <div className="flex items-center gap-2 mb-4 text-[#888888] font-mono text-[11px] uppercase tracking-wider">
          <AlignLeft size={13} />
          <span>ON THIS PAGE</span>
        </div>

        <nav className="space-y-2">
          {sections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => scrollTo(sec.id)}
              className={`block w-full text-left text-xs font-mono leading-relaxed transition-colors ${
                activeId === sec.id
                  ? 'text-[#F5F5F5] font-bold pl-2 border-l-2 border-[#FFFFFF]'
                  : 'text-[#777777] hover:text-[#CCCCCC]'
              }`}
            >
              {sec.title}
            </button>
          ))}
        </nav>
      </div>

      <div className="pt-6 border-t border-[#1C1C1C] space-y-3">
        <button
          onClick={handleShare}
          className="w-full flex items-center justify-between px-3 py-2 bg-[#101010] hover:bg-[#181818] border border-[#222222] text-xs font-mono text-[#AAAAAA] hover:text-[#FFFFFF] transition-colors"
        >
          <span>Share Document</span>
          {copiedLink ? <Check size={13} className="text-[#22C55E]" /> : <Share2 size={13} />}
        </button>

        <button
          onClick={() => window.print()}
          className="w-full flex items-center justify-between px-3 py-2 bg-[#101010] hover:bg-[#181818] border border-[#222222] text-xs font-mono text-[#AAAAAA] hover:text-[#FFFFFF] transition-colors"
        >
          <span>Print / Export PDF</span>
          <Download size={13} />
        </button>
      </div>
    </div>
  );
};
