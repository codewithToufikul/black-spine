import React, { useState } from 'react';
import { VentureDocument } from '../../types';
import { Link } from 'react-router-dom';
import { Copy, Check, Clock, User, ShieldCheck, Tag, ArrowRight } from 'lucide-react';

interface DocViewerProps {
  document: VentureDocument;
}

export const DocViewer: React.FC<DocViewerProps> = ({ document }) => {
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  return (
    <article className="max-w-4xl space-y-12 pb-20">
      {/* Document Meta Header */}
      <div className="border-b border-[#202020] pb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="font-mono text-xs px-2.5 py-0.5 bg-[#141414] border border-[#262626] text-[#999999]">
            {document.ventureName}
          </span>
          <span className="text-xs font-mono text-[#666666]">
            / {document.category}
          </span>
          <span className="font-mono text-[10px] px-2 py-0.5 bg-[#161616] border border-[#333333] text-[#F5F5F5]">
            v{document.version}
          </span>
          <span className="font-mono text-[10px] px-2 py-0.5 bg-[#0F0F0F] border border-[#222222] text-[#888888]">
            {document.status.toUpperCase()}
          </span>
        </div>

        <h1 className="editorial-title text-3xl sm:text-5xl font-black text-[#F5F5F5] mb-6">
          {document.title}
        </h1>

        <p className="text-base sm:text-lg text-[#AAAAAA] leading-relaxed mb-6 font-normal">
          {document.summary}
        </p>

        {/* Info Grid */}
        <div className="flex flex-wrap gap-6 pt-4 border-t border-[#161616] font-mono text-xs text-[#666666]">
          <div className="flex items-center gap-2">
            <User size={13} className="text-[#555555]" />
            <span>Author: <strong className="text-[#AAAAAA] font-semibold">{document.author}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={13} className="text-[#555555]" />
            <span>Last Updated: <strong className="text-[#AAAAAA] font-semibold">{document.lastUpdated}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span>Read Time: <strong className="text-[#AAAAAA] font-semibold">{document.readTime}</strong></span>
          </div>
        </div>
      </div>

      {/* Document Sections */}
      <div className="space-y-12">
        {document.sections.map((section) => (
          <section key={section.id} id={section.id} className="space-y-4 scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F5F5] pb-2 border-b border-[#1A1A1A]">
              {section.title}
            </h2>

            <p className="text-sm md:text-base text-[#AAAAAA] leading-relaxed">
              {section.content}
            </p>

            {/* Callout */}
            {section.callout && (
              <div
                className={`p-4 border text-xs md:text-sm leading-relaxed my-4 ${
                  section.callout.type === 'warning'
                    ? 'bg-[#14100E] border-[#422216] text-[#E0A080]'
                    : 'bg-[#101416] border-[#1D323A] text-[#80C0D0]'
                }`}
              >
                <div className="font-mono font-bold text-[10px] uppercase mb-1 tracking-wider">
                  {section.callout.type === 'warning' ? '⚠ MANDATORY COMPLIANCE NOTE' : 'ℹ ARCHITECTURE SPECIFICATION'}
                </div>
                {section.callout.text}
              </div>
            )}

            {/* Code Snippet */}
            {section.codeSnippet && (
              <div className="bg-[#0C0C0C] border border-[#222222] my-4 overflow-hidden">
                <div className="px-4 py-2 border-b border-[#1C1C1C] flex items-center justify-between text-xs font-mono text-[#666666] bg-[#0E0E0E]">
                  <span>{section.codeSnippet.language.toUpperCase()}</span>
                  <button
                    onClick={() => handleCopyCode(section.id, section.codeSnippet!.code)}
                    className="flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors"
                  >
                    {copiedCodeId === section.id ? (
                      <>
                        <Check size={12} className="text-[#22C55E]" />
                        <span className="text-[#22C55E]">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-[#CCCCCC] overflow-x-auto leading-relaxed">
                  <code>{section.codeSnippet.code}</code>
                </pre>
              </div>
            )}

            {/* Table */}
            {section.table && (
              <div className="border border-[#222222] overflow-x-auto my-4">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-[#121212] border-b border-[#222222] text-[#888888] uppercase tracking-wider">
                    <tr>
                      {section.table.headers.map((h, i) => (
                        <th key={i} className="p-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1A1A1A] text-[#BBBBBB]">
                    {section.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#121212]/50 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="p-3">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Tags */}
      {document.tags.length > 0 && (
        <div className="pt-8 border-t border-[#1C1C1C] flex items-center gap-2">
          <Tag size={13} className="text-[#555555]" />
          <span className="text-xs font-mono text-[#666666] mr-2">INDEX TAGS:</span>
          <div className="flex flex-wrap gap-2">
            {document.tags.map((t, i) => (
              <span key={i} className="px-2 py-0.5 bg-[#121212] border border-[#222222] text-[11px] font-mono text-[#888888]">
                #{t}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};
