import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useWorkspaceStore } from '../../store/useWorkspaceStore';
import { VENTURES } from '../../data/venturesData';
import { DocumentCategory, DocumentStatus, DocumentSection } from '../../types';
import { ArrowLeft, Plus, Trash2, CheckCircle2, Save, Info } from 'lucide-react';

export const WorkspaceCreateDocPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { documents, addDocument, updateDocument, currentUser } = useWorkspaceStore();

  const isEditing = Boolean(id);
  const existingDoc = isEditing ? documents.find((d) => d.id === id) : null;

  const [ventureSlug, setVentureSlug] = useState('flybook');
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState<DocumentCategory>('Product Documentation');
  const [status, setStatus] = useState<DocumentStatus>('Draft');
  const [version, setVersion] = useState('1.0.0');
  const [readTime, setReadTime] = useState('5 min read');
  const [summary, setSummary] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [sections, setSections] = useState<DocumentSection[]>([
    {
      id: 'sec-1',
      title: '1. Overview',
      content: 'Detail the primary objective and operational boundaries of this specification.'
    }
  ]);

  useEffect(() => {
    if (existingDoc) {
      setVentureSlug(existingDoc.ventureSlug);
      setTitle(existingDoc.title);
      setSlug(existingDoc.slug);
      setCategory(existingDoc.category);
      setStatus(existingDoc.status);
      setVersion(existingDoc.version);
      setReadTime(existingDoc.readTime);
      setSummary(existingDoc.summary);
      setTagsInput(existingDoc.tags.join(', '));
      setSections(existingDoc.sections);
    }
  }, [existingDoc]);

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    if (!isEditing) {
      setSlug(
        newTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, '')
      );
    }
  };

  const addSection = () => {
    const newSec: DocumentSection = {
      id: `sec-${Date.now()}`,
      title: `${sections.length + 1}. New Specification Section`,
      content: ''
    };
    setSections([...sections, newSec]);
  };

  const removeSection = (index: number) => {
    if (sections.length <= 1) return;
    setSections(sections.filter((_, i) => i !== index));
  };

  const updateSection = (index: number, updates: Partial<DocumentSection>) => {
    const updated = sections.map((sec, i) => (i === index ? { ...sec, ...updates } : sec));
    setSections(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !summary) return;

    const matchedVenture = VENTURES.find((v) => v.slug === ventureSlug);
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    if (isEditing && existingDoc) {
      updateDocument(existingDoc.id, {
        ventureSlug,
        ventureName: matchedVenture?.name || 'BLACK SPINE',
        title,
        slug,
        category,
        status,
        version,
        readTime,
        summary,
        tags,
        sections
      });
      navigate(`/workspace/ventures/${ventureSlug}/docs/${slug}`);
    } else {
      addDocument({
        ventureSlug,
        ventureName: matchedVenture?.name || 'BLACK SPINE',
        title,
        slug: slug || `doc-${Date.now()}`,
        category,
        status,
        version,
        author: currentUser.name,
        readTime,
        summary,
        tags,
        sections,
        relatedDocSlugs: []
      });
      navigate(`/workspace/ventures/${ventureSlug}/docs/${slug || ''}`);
    }
  };

  const categories: DocumentCategory[] = [
    'Overview & Vision',
    'Product Documentation',
    'Features & Modules',
    'Technical Architecture',
    'API Documentation',
    'Database Schema',
    'Operations & Policies',
    'Development Roadmap'
  ];

  return (
    <div className="max-w-4xl space-y-8 pb-20">
      {/* Top Breadcrumb */}
      <div>
        <Link
          to="/workspace/documents"
          className="text-xs font-mono text-[#777777] hover:text-[#FFFFFF] flex items-center gap-1.5 transition-colors mb-3"
        >
          <ArrowLeft size={13} />
          <span>BACK TO DOCUMENTS MANAGER</span>
        </Link>
        <h1 className="editorial-title text-3xl font-black uppercase text-[#F5F5F5]">
          {isEditing ? 'Edit Specification' : 'Author New Document'}
        </h1>
        <p className="text-xs text-[#888888] mt-1 font-mono">
          Author: {currentUser.name} ({currentUser.role})
        </p>
      </div>

      {/* Notice Banner */}
      <div className="p-4 bg-[#101010] border border-[#262626] flex items-start gap-3 text-xs text-[#999999] font-mono leading-relaxed">
        <Info size={16} className="text-[#888888] shrink-0 mt-0.5" />
        <span>
          Document management in this phase operates via client-side reactive store. Mutations update the live active knowledge base during the current session and are prepared for future REST API persistence.
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Core Metadata Grid */}
        <div className="p-6 bg-[#0B0B0B] border border-[#202020] space-y-6">
          <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block border-b border-[#1A1A1A] pb-3">
            01 — CLASSIFICATION & METADATA
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#888888] uppercase">
                Target Venture *
              </label>
              <select
                value={ventureSlug}
                onChange={(e) => setVentureSlug(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#121212] border border-[#262626] text-xs font-mono text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF]"
              >
                {VENTURES.map((v) => (
                  <option key={v.id} value={v.slug}>
                    {v.name} ({v.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#888888] uppercase">
                Document Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as DocumentCategory)}
                className="w-full px-3.5 py-2.5 bg-[#121212] border border-[#262626] text-xs font-mono text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF]"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#888888] uppercase">
                Lifecycle Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as DocumentStatus)}
                className="w-full px-3.5 py-2.5 bg-[#121212] border border-[#262626] text-xs font-mono text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF]"
              >
                <option value="Draft">Draft</option>
                <option value="In Review">In Review</option>
                <option value="Published">Published</option>
                <option value="Archived">Archived</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#888888] uppercase">
                Version Release
              </label>
              <input
                type="text"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                placeholder="1.0.0"
                className="w-full px-3.5 py-2.5 bg-[#121212] border border-[#262626] text-xs font-mono text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF]"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-mono text-[#888888] uppercase">
                Read Time Est.
              </label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="5 min read"
                className="w-full px-3.5 py-2.5 bg-[#121212] border border-[#262626] text-xs font-mono text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-[#888888] uppercase">
              Document Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. Multi-Vendor Order Fulfillment State Machine"
              className="w-full px-4 py-3 bg-[#121212] border border-[#262626] text-sm text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF]"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-[#888888] uppercase">
              URL Slug *
            </label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="e.g. order-fulfillment-state-machine"
              className="w-full px-4 py-2 bg-[#121212] border border-[#262626] text-xs font-mono text-[#888888] focus:outline-none focus:border-[#FFFFFF]"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-[#888888] uppercase">
              Executive Abstract / Summary *
            </label>
            <textarea
              required
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="High-level paragraph describing the document scope and intent..."
              className="w-full px-4 py-3 bg-[#121212] border border-[#262626] text-xs text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF] resize-none leading-relaxed"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-[#888888] uppercase">
              Index Tags (Comma-separated)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="e.g. E-Commerce, EPS, Payments, State Machine"
              className="w-full px-4 py-2.5 bg-[#121212] border border-[#262626] text-xs font-mono text-[#CCCCCC] focus:outline-none focus:border-[#FFFFFF]"
            />
          </div>
        </div>

        {/* Section Builder */}
        <div className="p-6 bg-[#0B0B0B] border border-[#202020] space-y-6">
          <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-3">
            <span className="font-mono text-xs tracking-widest text-[#666666] uppercase block">
              02 — DOCUMENT SECTIONS & ARCHITECTURE
            </span>
            <button
              type="button"
              onClick={addSection}
              className="px-3 py-1 bg-[#1A1A1A] hover:bg-[#252525] border border-[#333333] text-xs font-mono text-[#F5F5F5] flex items-center gap-1.5 transition-colors"
            >
              <Plus size={12} />
              <span>ADD SECTION</span>
            </button>
          </div>

          <div className="space-y-6">
            {sections.map((sec, idx) => (
              <div key={sec.id} className="p-4 bg-[#111111] border border-[#242424] space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <input
                    type="text"
                    required
                    value={sec.title}
                    onChange={(e) => updateSection(idx, { title: e.target.value })}
                    placeholder="Section Heading"
                    className="flex-1 bg-transparent border-b border-[#333333] pb-1 text-sm font-bold text-[#F5F5F5] focus:outline-none focus:border-[#FFFFFF]"
                  />
                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSection(idx)}
                      className="p-1 text-[#666666] hover:text-[#EF4444]"
                      title="Remove section"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>

                <textarea
                  required
                  rows={4}
                  value={sec.content}
                  onChange={(e) => updateSection(idx, { content: e.target.value })}
                  placeholder="Section body text, operational descriptions, specifications..."
                  className="w-full px-3 py-2 bg-[#0C0C0C] border border-[#222222] text-xs text-[#CCCCCC] focus:outline-none focus:border-[#FFFFFF] resize-none leading-relaxed"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-4 pt-4 border-t border-[#202020]">
          <Link
            to="/workspace/documents"
            className="px-5 py-3 bg-[#111111] hover:bg-[#1A1A1A] border border-[#2A2A2A] text-xs font-mono text-[#888888] hover:text-[#FFFFFF]"
          >
            CANCEL
          </Link>

          <button
            type="submit"
            className="px-6 py-3 bg-[#FFFFFF] hover:bg-[#EAEAEA] text-[#080808] font-bold text-xs font-mono tracking-wider flex items-center gap-2 transition-colors"
          >
            <Save size={14} />
            <span>{isEditing ? 'COMMIT UPDATES' : 'PUBLISH SPECIFICATION'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
