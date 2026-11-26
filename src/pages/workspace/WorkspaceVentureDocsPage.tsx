import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { VENTURES } from '../../data/venturesData';
import { DocumentCategory } from '../../types';
import { ArrowLeft, BookOpen, Plus, FileText, ArrowRight, Search } from 'lucide-react';

export const WorkspaceVentureDocsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { documents } = useWorkspaceStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchFilter, setSearchFilter] = useState('');

  const venture = VENTURES.find((v) => v.slug === slug);
  if (!venture) return <Navigate to="/workspace" replace />;

  const ventureDocs = documents.filter((d) => d.ventureSlug === venture.slug);

  const categories = ['ALL', ...Array.from(new Set(ventureDocs.map((d) => d.category)))];

  const filteredDocs = ventureDocs.filter((doc) => {
    const matchesCat = selectedCategory === 'ALL' || doc.category === selectedCategory;
    const matchesSearch =
      doc.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      doc.summary.toLowerCase().includes(searchFilter.toLowerCase()) ||
      doc.tags.some((t) => t.toLowerCase().includes(searchFilter.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-10">
      {/* Top Header */}
      <div className="border-b border-[#202020] pb-8">
        <Link
          to="/workspace"
          className="text-xs font-mono text-[#777777] hover:text-[#FFFFFF] flex items-center gap-1.5 mb-4 transition-colors"
        >
          <ArrowLeft size={13} />
          <span>BACK TO WORKSPACE OVERVIEW</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs px-2.5 py-0.5 bg-[#141414] border border-[#262626] text-[#999999] uppercase">
                {venture.industry}
              </span>
              <span className="text-xs font-mono text-[#666666]">
                CODE: {venture.code}
              </span>
            </div>
            <h1 className="editorial-title text-3xl sm:text-5xl font-black uppercase text-[#F5F5F5]">
              {venture.name} Documentation.
            </h1>
            <p className="text-sm text-[#888888] mt-2 max-w-2xl">
              {venture.description}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/workspace/documents/new"
              className="px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#EAEAEA] text-[#080808] font-bold text-xs font-mono tracking-wider flex items-center gap-2 transition-colors"
            >
              <Plus size={14} />
              <span>NEW {venture.name} DOC</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Filter Strip: Search and Category Tabs */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-4 border-b border-[#1C1C1C]">
        <div className="flex items-center gap-2 px-3 py-2 bg-[#121212] border border-[#242424] max-w-md w-full">
          <Search size={14} className="text-[#666666]" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder={`Filter ${venture.name} articles...`}
            className="w-full bg-transparent text-xs text-[#F5F5F5] placeholder-[#555555] focus:outline-none font-mono"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 border transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#FFFFFF] text-[#080808] border-[#FFFFFF] font-bold'
                  : 'bg-[#101010] text-[#777777] border-[#222222] hover:text-[#FFFFFF]'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Documents Grid */}
      {filteredDocs.length === 0 ? (
        <div className="py-16 text-center border border-[#1A1A1A] p-8 space-y-3 font-mono">
          <FileText size={28} className="mx-auto text-[#444444]" />
          <p className="text-sm text-[#777777]">NO DOCUMENTS FOUND MATCHING FILTER CRITERIA</p>
          <button
            onClick={() => { setSelectedCategory('ALL'); setSearchFilter(''); }}
            className="text-xs text-[#FFFFFF] underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#242424] border border-[#242424]">
          {filteredDocs.map((doc) => (
            <Link
              key={doc.id}
              to={`/workspace/ventures/${venture.slug}/docs/${doc.slug}`}
              className="bg-[#0B0B0B] hover:bg-[#121212] p-6 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#666666] mb-3">
                  <span className="uppercase">{doc.category}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#888888]">v{doc.version}</span>
                    <span>·</span>
                    <span>{doc.readTime}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[#F5F5F5] group-hover:text-[#FFFFFF] mb-2 leading-snug">
                  {doc.title}
                </h3>

                <p className="text-xs text-[#888888] leading-relaxed line-clamp-2 mb-6">
                  {doc.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#181818] flex items-center justify-between text-xs font-mono text-[#666666]">
                <div className="flex gap-1.5">
                  {doc.tags.slice(0, 2).map((t, i) => (
                    <span key={i} className="text-[10px] text-[#777777]">
                      #{t}
                    </span>
                  ))}
                </div>
                <span className="text-[#AAAAAA] group-hover:text-[#FFFFFF] flex items-center gap-1 group-hover:translate-x-1 transition-all">
                  <span>Read Spec</span>
                  <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
