import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { VENTURES } from '../../data/venturesData';
import { Search, X, FileText, FolderArchive, ArrowRight } from 'lucide-react';

export const GlobalSearchModal: React.FC = () => {
  const navigate = useNavigate();
  const { isSearchModalOpen, setIsSearchModalOpen, documents, resources } = useWorkspaceStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K and Esc)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(!isSearchModalOpen);
      }
      if (e.key === 'Escape' && isSearchModalOpen) {
        setIsSearchModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchModalOpen, setIsSearchModalOpen]);

  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const trimmed = query.trim().toLowerCase();

  // Search Documents
  const matchingDocs = trimmed
    ? documents.filter(
        (d) =>
          d.title.toLowerCase().includes(trimmed) ||
          d.summary.toLowerCase().includes(trimmed) ||
          d.ventureName.toLowerCase().includes(trimmed) ||
          d.tags.some((t) => t.toLowerCase().includes(trimmed))
      ).slice(0, 5)
    : [];

  // Search Ventures
  const matchingVentures = trimmed
    ? VENTURES.filter(
        (v) =>
          v.name.toLowerCase().includes(trimmed) ||
          v.industry.toLowerCase().includes(trimmed) ||
          v.description.toLowerCase().includes(trimmed)
      ).slice(0, 3)
    : [];

  // Search Resources
  const matchingResources = trimmed
    ? resources.filter(
        (r) =>
          r.title.toLowerCase().includes(trimmed) ||
          r.ventureName.toLowerCase().includes(trimmed)
      ).slice(0, 3)
    : [];

  const handleSelect = (url: string) => {
    setIsSearchModalOpen(false);
    navigate(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#000000]/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-2xl bg-[#0D0D0D] border border-[#2E2E2E] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-100">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-[#202020] flex items-center gap-3">
          <Search size={18} className="text-[#888888] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documents, ventures, features, API specs..."
            className="w-full bg-transparent text-sm text-[#F5F5F5] placeholder-[#555555] focus:outline-none font-mono"
          />
          <button
            onClick={() => setIsSearchModalOpen(false)}
            className="p-1 text-[#666666] hover:text-[#FFFFFF]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {!trimmed && (
            <div className="py-8 text-center text-[#555555] font-mono text-xs">
              TYPE A KEYWORD TO SEARCH ACROSS THE ENTIRE BLACK SPINE KNOWLEDGE BASE
            </div>
          )}

          {trimmed && matchingDocs.length === 0 && matchingVentures.length === 0 && matchingResources.length === 0 && (
            <div className="py-12 text-center text-[#666666] font-mono text-xs">
              NO MATCHES FOUND FOR "{query}"
            </div>
          )}

          {/* Ventures Matches */}
          {matchingVentures.length > 0 && (
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#555555] uppercase block mb-2 px-2">
                VENTURE ENTITIES
              </span>
              <div className="space-y-1">
                {matchingVentures.map((v) => (
                  <div
                    key={v.id}
                    onClick={() => handleSelect(`/workspace/ventures/${v.slug}/docs`)}
                    className="p-3 bg-[#111111] hover:bg-[#1C1C1C] border border-[#202020] cursor-pointer flex items-center justify-between transition-colors"
                  >
                    <div>
                      <span className="text-sm font-bold text-[#F5F5F5] block">{v.name}</span>
                      <span className="text-xs text-[#888888]">{v.industry}</span>
                    </div>
                    <ArrowRight size={14} className="text-[#666666]" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Document Matches */}
          {matchingDocs.length > 0 && (
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#555555] uppercase block mb-2 px-2">
                DOCUMENTATION ARTICLES
              </span>
              <div className="space-y-1">
                {matchingDocs.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => handleSelect(`/workspace/ventures/${doc.ventureSlug}/docs/${doc.slug}`)}
                    className="p-3 bg-[#111111] hover:bg-[#1C1C1C] border border-[#202020] cursor-pointer flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <FileText size={16} className="text-[#888888] mt-0.5 shrink-0" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-[#888888]">{doc.ventureName}</span>
                          <span className="text-[10px] font-mono text-[#555555]">· {doc.category}</span>
                        </div>
                        <h4 className="text-sm font-semibold text-[#F5F5F5] mt-0.5">{doc.title}</h4>
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-[#666666] shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resource Matches */}
          {matchingResources.length > 0 && (
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#555555] uppercase block mb-2 px-2">
                TECHNICAL RESOURCES & SPECIFICATIONS
              </span>
              <div className="space-y-1">
                {matchingResources.map((res) => (
                  <div
                    key={res.id}
                    onClick={() => handleSelect(`/workspace/resources`)}
                    className="p-3 bg-[#111111] hover:bg-[#1C1C1C] border border-[#202020] cursor-pointer flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <FolderArchive size={16} className="text-[#888888] shrink-0" />
                      <div>
                        <span className="text-xs font-semibold text-[#F5F5F5] block">{res.title}</span>
                        <span className="text-[10px] font-mono text-[#666666]">{res.ventureName} · {res.fileFormat}</span>
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-[#666666]" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Keybind Info */}
        <div className="p-3 bg-[#080808] border-t border-[#1C1C1C] flex items-center justify-between text-[11px] font-mono text-[#555555]">
          <span>Navigate with mouse or click</span>
          <div className="flex gap-4">
            <span>ESC: CLOSE</span>
          </div>
        </div>
      </div>
    </div>
  );
};
