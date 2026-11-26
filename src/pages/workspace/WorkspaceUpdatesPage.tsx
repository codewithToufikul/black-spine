import React, { useState } from 'react';
import { UPDATES } from '../../data/updatesData';
import { VENTURES } from '../../data/venturesData';
import { EcosystemUpdate } from '../../types';
import { GitCommit, Tag, Calendar, Filter, Sparkles, Plus, CheckCircle, Shield, Layers, Building2 } from 'lucide-react';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';

export const WorkspaceUpdatesPage: React.FC = () => {
  const { currentUser } = useWorkspaceStore();
  const [updates, setUpdates] = useState<EcosystemUpdate[]>(UPDATES);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedVenture, setSelectedVenture] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // New update form state
  const [newTitle, setNewTitle] = useState('');
  const [newVentureSlug, setNewVentureSlug] = useState('flybook');
  const [newCategory, setNewCategory] = useState<EcosystemUpdate['category']>('Release');
  const [newVersion, setNewVersion] = useState('v1.0.0');
  const [newSummary, setNewSummary] = useState('');
  const [newHighlight, setNewHighlight] = useState('');
  const [highlightsList, setHighlightsList] = useState<string[]>([]);

  const categories = ['All', 'Release', 'Milestone', 'Architecture', 'Corporate', 'Security'];

  const filteredUpdates = updates.filter((item) => {
    const matchCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchVenture = selectedVenture === 'all' || item.ventureSlug === selectedVenture;
    return matchCategory && matchVenture;
  });

  const handleAddHighlight = () => {
    if (newHighlight.trim()) {
      setHighlightsList([...highlightsList, newHighlight.trim()]);
      setNewHighlight('');
    }
  };

  const handleCreateUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) return;

    const venture = VENTURES.find((v) => v.slug === newVentureSlug);
    const newEntry: EcosystemUpdate = {
      id: `upd-${Date.now()}`,
      title: newTitle.trim(),
      ventureSlug: newVentureSlug,
      ventureName: venture ? venture.name : 'ECOSYSTEM',
      date: new Date().toISOString().split('T')[0],
      category: newCategory,
      version: newVersion.trim() || undefined,
      summary: newSummary.trim(),
      highlights: highlightsList.length > 0 ? highlightsList : ['Operational milestone logged successfully.']
    };

    setUpdates([newEntry, ...updates]);
    setNewTitle('');
    setNewSummary('');
    setHighlightsList([]);
    setShowAddModal(false);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Release':
        return <Tag className="w-3.5 h-3.5 text-[#F5F5F5]" />;
      case 'Milestone':
        return <Sparkles className="w-3.5 h-3.5 text-[#A0A0A0]" />;
      case 'Architecture':
        return <Layers className="w-3.5 h-3.5 text-[#A0A0A0]" />;
      case 'Corporate':
        return <Building2 className="w-3.5 h-3.5 text-[#A0A0A0]" />;
      case 'Security':
        return <Shield className="w-3.5 h-3.5 text-[#F5F5F5]" />;
      default:
        return <GitCommit className="w-3.5 h-3.5 text-[#666666]" />;
    }
  };

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#202020]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-white inline-block"></span>
            <span className="text-[11px] font-mono tracking-widest uppercase text-[#A0A0A0]">
              CENTRAL CHANGELOG & RELEASES
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-light tracking-tight text-[#F5F5F5]">
            Ecosystem Updates
          </h1>
          <p className="text-xs text-[#A0A0A0] mt-1 max-w-xl">
            Track technical deployments, architectural evolutions, and corporate milestones across all 6 BLACK SPINE ventures.
          </p>
        </div>

        {['Super Admin', 'Organization Admin', 'Venture Manager'].includes(currentUser.role) && (
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-black text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#E5E5E5] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Publish Update
          </button>
        )}
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-[#101010] border border-[#202020]">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-mono text-[#666666] uppercase tracking-wider mr-2 flex items-center gap-1">
            <Filter className="w-3 h-3" /> Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-[11px] font-mono uppercase tracking-wider border transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#1C1C1C] text-white border-white'
                  : 'bg-transparent text-[#888888] border-[#252525] hover:border-[#404040] hover:text-[#CCC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Venture Filter Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-[10px] font-mono text-[#666666] uppercase tracking-wider">
            Venture:
          </label>
          <select
            value={selectedVenture}
            onChange={(e) => setSelectedVenture(e.target.value)}
            className="bg-[#151515] border border-[#252525] text-[#F5F5F5] text-xs font-mono px-3 py-1.5 focus:outline-none focus:border-white"
          >
            <option value="all">ALL VENTURES ({updates.length})</option>
            {VENTURES.map((v) => (
              <option key={v.slug} value={v.slug}>
                {v.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Timeline List */}
      <div className="relative pl-6 md:pl-8 border-l border-[#202020] space-y-8">
        {filteredUpdates.length === 0 ? (
          <div className="p-8 text-center bg-[#101010] border border-[#202020]">
            <p className="text-xs font-mono text-[#888888] uppercase tracking-wider">
              No updates match the selected filters.
            </p>
          </div>
        ) : (
          filteredUpdates.map((item) => (
            <div key={item.id} className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-3.5 h-3.5 bg-[#080808] border border-white flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-white"></span>
              </div>

              {/* Card Container */}
              <div className="p-6 bg-[#101010] border border-[#202020] hover:border-[#353535] transition-colors space-y-4">
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-[#181818] border border-[#292929] text-[10px] font-mono uppercase tracking-wider text-white">
                      {item.ventureName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#A0A0A0]">
                      {getCategoryIcon(item.category)}
                      {item.category}
                    </span>
                    {item.version && (
                      <span className="font-mono text-[10px] text-[#A0A0A0] bg-[#141414] px-1.5 py-0.5 border border-[#252525]">
                        {item.version}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#666666]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                  </div>
                </div>

                {/* Title & Summary */}
                <div>
                  <h3 className="text-base md:text-lg font-light text-[#F5F5F5] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A0A0A0] mt-1.5 leading-relaxed font-sans">
                    {item.summary}
                  </p>
                </div>

                {/* Highlights List */}
                {item.highlights && item.highlights.length > 0 && (
                  <div className="pt-3 border-t border-[#1C1C1C]">
                    <h4 className="text-[10px] font-mono text-[#666666] uppercase tracking-wider mb-2">
                      Key Highlights & Technical Impact:
                    </h4>
                    <ul className="space-y-1.5">
                      {item.highlights.map((h, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#CCCCCC]">
                          <span className="text-[#666666] font-mono mt-0.5">—</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Publish Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#121212] border border-[#2C2C2C] max-w-xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#202020]">
              <h2 className="text-sm font-mono uppercase tracking-wider text-white">
                Publish Ecosystem Release Update
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-[#888888] hover:text-white font-mono text-xs"
              >
                [ESC]
              </button>
            </div>

            <form onSubmit={handleCreateUpdate} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono text-[#888888] uppercase tracking-wider mb-1">
                  Target Venture
                </label>
                <select
                  value={newVentureSlug}
                  onChange={(e) => setNewVentureSlug(e.target.value)}
                  className="w-full bg-[#161616] border border-[#292929] px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-white"
                >
                  {VENTURES.map((v) => (
                    <option key={v.slug} value={v.slug}>
                      {v.name} ({v.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono text-[#888888] uppercase tracking-wider mb-1">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as EcosystemUpdate['category'])}
                    className="w-full bg-[#161616] border border-[#292929] px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-white"
                  >
                    <option value="Release">Release</option>
                    <option value="Milestone">Milestone</option>
                    <option value="Architecture">Architecture</option>
                    <option value="Corporate">Corporate</option>
                    <option value="Security">Security</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-[#888888] uppercase tracking-wider mb-1">
                    Version Tag (e.g. v2.3.0)
                  </label>
                  <input
                    type="text"
                    value={newVersion}
                    onChange={(e) => setNewVersion(e.target.value)}
                    placeholder="v1.0.0"
                    className="w-full bg-[#161616] border border-[#292929] px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#888888] uppercase tracking-wider mb-1">
                  Update Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. EPS Payment Gateway Integration"
                  className="w-full bg-[#161616] border border-[#292929] px-3 py-2 text-xs text-white focus:outline-none focus:border-white font-sans"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#888888] uppercase tracking-wider mb-1">
                  Executive Summary
                </label>
                <textarea
                  required
                  rows={3}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Brief narrative of the release or architectural milestone..."
                  className="w-full bg-[#161616] border border-[#292929] px-3 py-2 text-xs text-white focus:outline-none focus:border-white font-sans leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#888888] uppercase tracking-wider mb-1">
                  Add Technical Highlights
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newHighlight}
                    onChange={(e) => setNewHighlight(e.target.value)}
                    placeholder="e.g. Verified zero-advance policy enforcement"
                    className="flex-1 bg-[#161616] border border-[#292929] px-3 py-2 text-xs text-white focus:outline-none focus:border-white font-sans"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddHighlight();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddHighlight}
                    className="px-3 py-2 bg-[#222222] border border-[#303030] text-xs font-mono text-white hover:bg-[#333333]"
                  >
                    Add
                  </button>
                </div>
                {highlightsList.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {highlightsList.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs text-[#AAA] bg-[#161616] px-2 py-1 border border-[#222]">
                        <span>• {item}</span>
                        <button
                          type="button"
                          onClick={() => setHighlightsList(highlightsList.filter((_, i) => i !== idx))}
                          className="text-[#666] hover:text-white text-[10px] font-mono"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-[#202020]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-[#303030] text-xs font-mono text-[#888] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-white text-black text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#E5E5E5]"
                >
                  Publish Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
